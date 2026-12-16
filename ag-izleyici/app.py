import errno
import json
import logging
import os
import sys
import threading
import time
import urllib.error
import urllib.request
import webbrowser
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from logging.handlers import RotatingFileHandler
from urllib.parse import parse_qs, urlparse

from database import (
    delete_device,
    get_all_devices,
    get_device_sessions,
    get_recent_events,
    has_any_devices,
    init_db,
    load_config,
    log_event,
    now_str,
    save_config,
    update_device_access_status,
    update_device_info,
    upsert_scan_results,
)
from mailer import send_device_list_report, send_new_device_alert_twice
from notifier import show_new_device_notification
from scanner import get_local_ip, scan_network

HOST = "0.0.0.0"
PORT = 5050
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATIC_DIR = os.path.join(BASE_DIR, "static")
LOG_PATH = os.path.join(BASE_DIR, "ag_izleyici.log")
DEFAULT_CLOUD_SYNC_URL = "https://muzikcanli-tr.onrender.com"
CLOUD_SYNC_INTERVAL_SEC = 6


def _setup_logger() -> logging.Logger:
    log = logging.getLogger("ag_izleyici")
    if log.handlers:
        return log
    log.setLevel(logging.INFO)
    fmt = logging.Formatter("%(asctime)s [%(levelname)s] %(message)s", "%Y-%m-%d %H:%M:%S")
    file_handler = RotatingFileHandler(
        LOG_PATH, maxBytes=512 * 1024, backupCount=1, encoding="utf-8"
    )
    file_handler.setFormatter(fmt)
    log.addHandler(file_handler)
    if sys.stdout is not None:
        stream_handler = logging.StreamHandler(sys.stdout)
        stream_handler.setFormatter(fmt)
        log.addHandler(stream_handler)
    return log


logger = _setup_logger()

state_lock = threading.Lock()
cloud_push_lock = threading.Lock()
scanner_state = {
    "scanning": False,
    "subnet": "",
    "last_scan": "",
    "scan_count": 0,
    "last_error": "",
    "latest_new_alert": None,
    "wifi_topology": {"connected_ssid": "", "aps": []},
    "bluetooth_devices": [],
    "cloud_sync_ok": False,
    "last_cloud_sync": "",
    "cloud_sync_error": "",
}


def run_single_scan(force_baseline_if_empty: bool = True) -> dict:
    with state_lock:
        if scanner_state["scanning"]:
            return {"skipped": True}
        scanner_state["scanning"] = True
        scanner_state["last_error"] = ""

    try:
        cfg = load_config()
        is_baseline = force_baseline_if_empty and (not has_any_devices())
        subnet, found, wifi_topo, bt_devices = scan_network(cfg)
        new_devices = upsert_scan_results(found, is_baseline=is_baseline)

        if is_baseline:
            log_event(
                "info",
                f"İlk tarama tamamlandı: {len(found)} mevcut cihaz kaydedildi ({subnet}). Bundan sonraki yeni cihazlar için uyarı verilecek.",
            )
            if cfg.get("send_report_on_start") and cfg.get("smtp_password"):
                threading.Thread(
                    target=send_device_list_report,
                    args=(get_all_devices(), cfg),
                    daemon=True,
                ).start()
        elif new_devices:
            for dev in new_devices:
                with state_lock:
                    scanner_state["latest_new_alert"] = dev
                show_new_device_notification(dev, play_sound=bool(cfg.get("notify_sound", True)))
                threading.Thread(
                    target=send_new_device_alert_twice,
                    args=(dev, cfg),
                    daemon=True,
                ).start()

        with state_lock:
            scanner_state["subnet"] = subnet
            scanner_state["last_scan"] = now_str()
            scanner_state["scan_count"] += 1
            scanner_state["wifi_topology"] = wifi_topo
            scanner_state["bluetooth_devices"] = bt_devices

        return {"ok": True, "found": len(found), "new_count": len(new_devices), "subnet": subnet}
    except Exception as exc:
        with state_lock:
            scanner_state["last_error"] = str(exc)
        log_event("error", f"Tarama hatası: {exc}")
        return {"ok": False, "error": str(exc)}
    finally:
        with state_lock:
            scanner_state["scanning"] = False
        threading.Thread(target=push_snapshot_to_cloud, daemon=True).start()


def background_scanner_loop() -> None:
    while True:
        run_single_scan()
        cfg = load_config()
        interval = max(10, int(cfg.get("scan_interval_sec") or 20))
        time.sleep(interval)


def get_safe_config() -> dict:
    cfg = load_config()
    safe = dict(cfg)
    safe["has_password"] = bool((cfg.get("smtp_password") or "").strip())
    safe["smtp_password"] = ""
    safe["cloud_sync_url"] = get_cloud_sync_url(cfg)
    return safe


def get_cloud_sync_url(cfg: dict = None) -> str:
    if cfg is None:
        cfg = load_config()
    raw = (
        cfg.get("cloud_sync_url")
        or os.environ.get("CLOUD_SYNC_URL")
        or DEFAULT_CLOUD_SYNC_URL
    )
    return str(raw).strip().rstrip("/")


def build_status_payload() -> dict:
    devices = get_all_devices()
    online = [d for d in devices if d.get("is_online")]
    blocked = [d for d in devices if d.get("access_status") == "blocked"]
    events = get_recent_events(60)
    with state_lock:
        st = dict(scanner_state)
    return {
        "scanner": st,
        "local_url": f"http://{get_local_ip()}:{PORT}",
        "counts": {
            "online": len(online),
            "total": len(devices),
            "offline": len(devices) - len(online),
            "blocked": len(blocked),
        },
        "online_devices": online,
        "all_devices": devices,
        "blocked_devices": blocked,
        "events": events,
        "config": get_safe_config(),
    }


def apply_settings_update(body: dict) -> dict:
    current = load_config()
    for key in (
        "recipient_email",
        "smtp_host",
        "smtp_user",
        "main_modem_ip",
        "main_modem_name",
        "router_ip",
        "router_name",
        "cloud_sync_url",
    ):
        if key in body:
            current[key] = str(body[key]).strip()
    if "smtp_port" in body:
        try:
            current["smtp_port"] = int(body["smtp_port"])
        except (ValueError, TypeError):
            pass
    if "scan_interval_sec" in body:
        try:
            current["scan_interval_sec"] = max(10, int(body["scan_interval_sec"]))
        except (ValueError, TypeError):
            pass
    if "send_report_on_start" in body:
        current["send_report_on_start"] = bool(body["send_report_on_start"])
    if "notify_sound" in body:
        current["notify_sound"] = bool(body["notify_sound"])
    if body.get("smtp_password"):
        current["smtp_password"] = str(body["smtp_password"]).strip().replace(" ", "")
    save_config(current)
    log_event("info", "Ayarlar güncellendi.")
    return get_safe_config()


def execute_remote_command(cmd: dict) -> bool:
    if not isinstance(cmd, dict):
        return False
    action = str(cmd.get("action") or "").strip()
    payload = cmd.get("payload") if isinstance(cmd.get("payload"), dict) else {}

    try:
        if action == "scan":
            run_single_scan()
            return True

        if action == "access":
            mac = str(payload.get("mac") or "").strip()
            status = str(payload.get("status") or "unknown").strip()
            ok = update_device_access_status(mac, status)
            if ok:
                if status == "blocked":
                    log_event(
                        "new_device",
                        f"Cihaz engellendi olarak işaretlendi ({mac}). Router/modem MAC filtresinden erişimini kesebilirsiniz.",
                        mac,
                    )
                elif status == "allowed":
                    log_event("info", f"Cihaza izin verildi (güvenilir olarak işaretlendi): {mac}", mac)
            return ok

        if action == "update":
            mac = str(payload.get("mac") or "").strip()
            return update_device_info(
                mac,
                payload.get("custom_name"),
                payload.get("bluetooth_name"),
                payload.get("ap_source"),
            )

        if action == "delete":
            mac = str(payload.get("mac") or "").strip()
            ok = delete_device(mac)
            if ok:
                log_event("info", f"Cihaz kaydı silindi ({mac}). Tekrar bağlanırsa yeni cihaz sayılacak.", mac)
            return ok

        if action == "send-report":
            cfg = load_config()
            ok, _ = send_device_list_report(get_all_devices(), cfg)
            return ok

        if action == "test-notification":
            cfg = load_config()
            sample = {
                "ip": "192.168.0.250",
                "mac": "AA:BB:CC:DD:EE:FF",
                "hostname": "Test-Cihaz",
                "vendor": "Test Ünlem Bildirimi",
                "first_seen": now_str(),
            }
            show_new_device_notification(sample, play_sound=bool(cfg.get("notify_sound", True)))
            return True

        if action == "test-new-device":
            cfg = load_config()
            sample = {
                "ip": "192.168.0.250",
                "mac": "AA:BB:CC:DD:EE:FF",
                "hostname": "Test-Yeni-Cihaz",
                "vendor": "Simülasyon Cihazı",
                "first_seen": now_str(),
            }
            show_new_device_notification(sample, play_sound=bool(cfg.get("notify_sound", True)))
            ok, _ = send_new_device_alert_twice(sample, cfg)
            return ok

        if action == "dismiss-alert":
            with state_lock:
                scanner_state["latest_new_alert"] = None
            return True

        if action == "settings":
            apply_settings_update(payload)
            return True
    except Exception as exc:
        log_event("error", f"Bulut komutu ({action}) uygulanırken hata: {exc}")
        return False
    return False


def push_snapshot_to_cloud(cloud_url: str = "", process_commands: bool = True) -> bool:
    target_base = (cloud_url or get_cloud_sync_url()).strip().rstrip("/")
    if not target_base:
        return False

    endpoint = f"{target_base}/api/netwatch/push"
    commands = []

    with state_lock:
        was_ok = bool(scanner_state.get("cloud_sync_ok"))
    timeout = 30 if not was_ok else 15

    with cloud_push_lock:
        try:
            body = json.dumps({"snapshot": build_status_payload()}, ensure_ascii=False).encode("utf-8")
            req = urllib.request.Request(
                endpoint,
                data=body,
                headers={
                    "Content-Type": "application/json; charset=utf-8",
                    "Accept": "application/json",
                    "User-Agent": "AgIzleyiciAgent/1.0",
                },
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                raw = resp.read().decode("utf-8", errors="ignore")
                data = json.loads(raw) if raw else {}
                if isinstance(data, dict) and isinstance(data.get("commands"), list):
                    commands = data["commands"]
            with state_lock:
                scanner_state["cloud_sync_ok"] = True
                scanner_state["last_cloud_sync"] = now_str()
                scanner_state["cloud_sync_error"] = ""
        except Exception as exc:
            with state_lock:
                scanner_state["cloud_sync_ok"] = False
                scanner_state["cloud_sync_error"] = str(exc)
            logger.warning("Bulut senkron hatası (%s): %s", endpoint, exc)
            return False

    if process_commands and commands:
        for cmd in commands:
            execute_remote_command(cmd)
        push_snapshot_to_cloud(target_base, process_commands=False)

    return True


def background_cloud_sync_loop() -> None:
    time.sleep(1)
    while True:
        try:
            push_snapshot_to_cloud()
        except Exception as exc:
            logger.warning("Bulut senkron döngü hatası: %s", exc)
        time.sleep(CLOUD_SYNC_INTERVAL_SEC)


class DashboardHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass

    def end_headers(self) -> None:
        req_headers = self.headers.get("Access-Control-Request-Headers")
        allow_headers = req_headers.strip() if req_headers else "Content-Type, Authorization, X-Requested-With"
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", allow_headers)
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Access-Control-Max-Age", "86400")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        self.send_response(HTTPStatus.NO_CONTENT)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def _send_json(self, payload: dict, status: int = HTTPStatus.OK) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8", errors="ignore")
        try:
            return json.loads(raw)
        except Exception:
            return {}

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path in ("/", "/index.html"):
            index_path = os.path.join(STATIC_DIR, "index.html")
            if not os.path.exists(index_path):
                self.send_error(HTTPStatus.NOT_FOUND, "index.html bulunamadı")
                return
            with open(index_path, "rb") as f:
                data = f.read()
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        if parsed.path == "/manifest.json":
            manifest_path = os.path.join(STATIC_DIR, "manifest.json")
            if not os.path.exists(manifest_path):
                self.send_error(HTTPStatus.NOT_FOUND)
                return
            with open(manifest_path, "rb") as f:
                data = f.read()
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "application/manifest+json; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        if parsed.path == "/api/status":
            self._send_json(build_status_payload())
            return

        if parsed.path == "/api/sessions":
            qs = parse_qs(parsed.query)
            mac = (qs.get("mac") or [""])[0]
            sessions = get_device_sessions(mac, limit=40) if mac else []
            self._send_json({"ok": True, "mac": mac, "sessions": sessions})
            return

        self.send_error(HTTPStatus.NOT_FOUND)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        body = self._read_json()

        if parsed.path == "/api/scan":
            threading.Thread(target=run_single_scan, daemon=True).start()
            self._send_json({"ok": True, "message": "Tarama başlatıldı."})
            return

        if parsed.path in ("/api/device/rename", "/api/device/update"):
            mac = body.get("mac", "")
            custom_name = body.get("custom_name")
            bluetooth_name = body.get("bluetooth_name")
            ap_source = body.get("ap_source")
            ok = update_device_info(mac, custom_name, bluetooth_name, ap_source)
            self._send_json({"ok": ok})
            return

        if parsed.path == "/api/device/access":
            mac = body.get("mac", "")
            status = body.get("status", "unknown")
            ok = update_device_access_status(mac, status)
            if ok:
                if status == "blocked":
                    log_event("new_device", f"Cihaz engellendi olarak işaretlendi ({mac}). Router/modem MAC filtresinden erişimini kesebilirsiniz.", mac)
                elif status == "allowed":
                    log_event("info", f"Cihaza izin verildi (güvenilir olarak işaretlendi): {mac}", mac)
            self._send_json({"ok": ok, "status": status})
            return

        if parsed.path == "/api/device/delete":
            mac = body.get("mac", "")
            ok = delete_device(mac)
            if ok:
                log_event("info", f"Cihaz kaydı silindi ({mac}). Tekrar bağlanırsa yeni cihaz sayılacak.", mac)
            self._send_json({"ok": ok})
            return

        if parsed.path == "/api/settings":
            safe_cfg = apply_settings_update(body)
            self._send_json({"ok": True, "config": safe_cfg})
            return

        if parsed.path == "/api/send-report":
            cfg = load_config()
            ok, msg = send_device_list_report(get_all_devices(), cfg)
            self._send_json({"ok": ok, "message": msg})
            return

        if parsed.path == "/api/test-notification":
            cfg = load_config()
            sample = {
                "ip": "192.168.0.250",
                "mac": "AA:BB:CC:DD:EE:FF",
                "hostname": "Test-Cihaz",
                "vendor": "Test Ünlem Bildirimi",
                "first_seen": now_str(),
            }
            show_new_device_notification(sample, play_sound=bool(cfg.get("notify_sound", True)))
            self._send_json({"ok": True, "message": "Ünlem (!) bildirimi laptop ekranına gönderildi."})
            return

        if parsed.path == "/api/test-new-device":
            cfg = load_config()
            sample = {
                "ip": "192.168.0.250",
                "mac": "AA:BB:CC:DD:EE:FF",
                "hostname": "Test-Yeni-Cihaz",
                "vendor": "Simülasyon Cihazı",
                "first_seen": now_str(),
            }
            show_new_device_notification(sample, play_sound=bool(cfg.get("notify_sound", True)))
            ok, msg = send_new_device_alert_twice(sample, cfg)
            self._send_json({"ok": ok, "message": f"Bildirim gösterildi. E-posta sonucu: {msg}"})
            return

        if parsed.path == "/api/dismiss-alert":
            with state_lock:
                scanner_state["latest_new_alert"] = None
            self._send_json({"ok": True})
            return

        self.send_error(HTTPStatus.NOT_FOUND)


def main() -> None:
    init_db()
    load_config()

    local_url = f"http://127.0.0.1:{PORT}"
    try:
        server = ThreadingHTTPServer((HOST, PORT), DashboardHandler)
    except OSError as exc:
        if exc.errno in (errno.EADDRINUSE, 10048) or getattr(exc, "winerror", None) == 10048:
            msg = f"Ağ İzleyici zaten çalışıyor ({local_url})."
            logger.info(msg)
            if sys.stdout is not None:
                print(msg)
            if os.environ.get("NO_BROWSER") != "1":
                webbrowser.open(local_url)
            return
        raise

    scanner_thread = threading.Thread(target=background_scanner_loop, daemon=True)
    scanner_thread.start()

    cloud_sync_thread = threading.Thread(target=background_cloud_sync_loop, daemon=True)
    cloud_sync_thread.start()

    lan_url = f"http://{get_local_ip()}:{PORT}"
    cloud_url = get_cloud_sync_url()
    logger.info("Ağ İzleyici başlatıldı: %s | LAN: %s | Bulut: %s/ag-izleyici/", local_url, lan_url, cloud_url)
    if sys.stdout is not None:
        print("==================================================")
        print(f"  Ağ İzleyici Başlatıldı: {local_url}")
        print(f"  Telefon / Mobil Erişim: {lan_url}")
        print(f"  Bulut Senkronizasyonu:  {cloud_url}/ag-izleyici/")
        print("  Durdurmak için CTRL+C tuşlarına basın.")
        print("==================================================")

    if os.environ.get("NO_BROWSER") != "1":
        threading.Timer(1.2, lambda: webbrowser.open(local_url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        logger.info("Ağ İzleyici kullanıcı tarafından kapatılıyor...")
        if sys.stdout is not None:
            print("\nAğ İzleyici kapatılıyor...")
        server.server_close()


if __name__ == "__main__":
    main()
