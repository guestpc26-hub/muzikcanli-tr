import json
import os
import sqlite3
from datetime import datetime
from threading import Lock

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "ag_izleyici.db")
CONFIG_PATH = os.path.join(BASE_DIR, "config.json")

_db_lock = Lock()

DEFAULT_CONFIG = {
    "recipient_email": "guestpc26@gmail.com",
    "smtp_host": "smtp.gmail.com",
    "smtp_port": 587,
    "smtp_user": "guestpc26@gmail.com",
    "smtp_password": "",
    "scan_interval_sec": 20,
    "send_report_on_start": False,
    "notify_sound": True,
    "main_modem_ip": "192.168.0.1",
    "main_modem_name": "TURKSAT-KABLONET-1ICW-5G (Ana Modem)",
    "router_ip": "192.168.0.14",
    "router_name": "Yılmaz ailesi salon_5G (Salon Router)",
}


def now_dt() -> datetime:
    return datetime.now()


def now_str() -> str:
    return now_dt().strftime("%Y-%m-%d %H:%M:%S")


def parse_dt(ts: str) -> datetime:
    try:
        return datetime.strptime(ts, "%Y-%m-%d %H:%M:%S")
    except Exception:
        return now_dt()


def load_config() -> dict:
    if not os.path.exists(CONFIG_PATH):
        save_config(DEFAULT_CONFIG)
        return dict(DEFAULT_CONFIG)
    try:
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        merged = dict(DEFAULT_CONFIG)
        merged.update(data)
        return merged
    except Exception:
        return dict(DEFAULT_CONFIG)


def save_config(cfg: dict) -> dict:
    merged = dict(DEFAULT_CONFIG)
    merged.update(cfg)
    with open(CONFIG_PATH, "w", encoding="utf-8") as f:
        json.dump(merged, f, ensure_ascii=False, indent=2)
    return merged


def _get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with _db_lock:
        conn = _get_conn()
        try:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS devices (
                    mac TEXT PRIMARY KEY,
                    ip TEXT NOT NULL,
                    hostname TEXT DEFAULT '',
                    detailed_name TEXT DEFAULT '',
                    bluetooth_name TEXT DEFAULT '',
                    vendor TEXT DEFAULT 'Bilinmiyor',
                    custom_name TEXT DEFAULT '',
                    ap_source TEXT DEFAULT '',
                    first_seen TEXT NOT NULL,
                    last_seen TEXT NOT NULL,
                    is_online INTEGER NOT NULL DEFAULT 1,
                    seen_count INTEGER NOT NULL DEFAULT 1,
                    is_this_pc INTEGER NOT NULL DEFAULT 0,
                    bytes_rx INTEGER NOT NULL DEFAULT 0,
                    bytes_tx INTEGER NOT NULL DEFAULT 0,
                    last_raw_rx INTEGER NOT NULL DEFAULT 0,
                    last_raw_tx INTEGER NOT NULL DEFAULT 0,
                    total_online_sec INTEGER NOT NULL DEFAULT 0,
                    access_status TEXT NOT NULL DEFAULT 'unknown',
                    blocked_at TEXT DEFAULT ''
                );

                CREATE TABLE IF NOT EXISTS sessions (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    mac TEXT NOT NULL,
                    ip TEXT NOT NULL,
                    start_time TEXT NOT NULL,
                    end_time TEXT,
                    duration_sec INTEGER NOT NULL DEFAULT 0
                );

                CREATE TABLE IF NOT EXISTS events (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    timestamp TEXT NOT NULL,
                    event_type TEXT NOT NULL,
                    mac TEXT DEFAULT '',
                    ip TEXT DEFAULT '',
                    message TEXT NOT NULL
                );
                """
            )
            # Safe migration for existing databases
            existing_cols = {r["name"] for r in conn.execute("PRAGMA table_info(devices)").fetchall()}
            migrations = [
                ("detailed_name", "TEXT DEFAULT ''"),
                ("bluetooth_name", "TEXT DEFAULT ''"),
                ("ap_source", "TEXT DEFAULT ''"),
                ("bytes_rx", "INTEGER NOT NULL DEFAULT 0"),
                ("bytes_tx", "INTEGER NOT NULL DEFAULT 0"),
                ("last_raw_rx", "INTEGER NOT NULL DEFAULT 0"),
                ("last_raw_tx", "INTEGER NOT NULL DEFAULT 0"),
                ("total_online_sec", "INTEGER NOT NULL DEFAULT 0"),
                ("access_status", "TEXT NOT NULL DEFAULT 'unknown'"),
                ("blocked_at", "TEXT DEFAULT ''"),
            ]
            for col, col_def in migrations:
                if col not in existing_cols:
                    conn.execute(f"ALTER TABLE devices ADD COLUMN {col} {col_def}")
            conn.commit()
        finally:
            conn.close()


def has_any_devices() -> bool:
    with _db_lock:
        conn = _get_conn()
        try:
            row = conn.execute("SELECT COUNT(*) AS cnt FROM devices").fetchone()
            return row["cnt"] > 0
        finally:
            conn.close()


def upsert_scan_results(scanned_devices: list[dict], is_baseline: bool = False) -> list[dict]:
    """
    Updates devices, tracks open/closed connection sessions (start_time -> end_time),
    updates cumulative byte counters (GB usage), and returns newly discovered devices.
    """
    now = now_dt()
    ts = now.strftime("%Y-%m-%d %H:%M:%S")
    new_devices = []
    seen_macs = set()

    with _db_lock:
        conn = _get_conn()
        try:
            existing_rows = conn.execute("SELECT * FROM devices").fetchall()
            existing = {r["mac"]: dict(r) for r in existing_rows}

            for dev in scanned_devices:
                mac = dev["mac"].upper()
                seen_macs.add(mac)
                ip = dev["ip"]
                hostname = dev.get("hostname") or ""
                detailed_name = dev.get("detailed_name") or ""
                bluetooth_name = dev.get("bluetooth_name") or ""
                vendor = dev.get("vendor") or "Bilinmiyor"
                ap_source = dev.get("ap_source") or ""
                is_this_pc = 1 if dev.get("is_this_pc") else 0
                raw_rx = int(dev.get("raw_rx") or 0)
                raw_tx = int(dev.get("raw_tx") or 0)

                if mac in existing:
                    prev = existing[mac]
                    final_hostname = hostname or prev.get("hostname") or ""
                    final_detailed = detailed_name or prev.get("detailed_name") or ""
                    final_bt = prev.get("bluetooth_name") or bluetooth_name
                    final_vendor = vendor if vendor != "Bilinmiyor" else (prev.get("vendor") or "Bilinmiyor")
                    final_ap = ap_source or prev.get("ap_source") or ""

                    # Accumulate bytes safely (handles counter reset on reboot)
                    bytes_rx = int(prev.get("bytes_rx") or 0)
                    bytes_tx = int(prev.get("bytes_tx") or 0)
                    last_raw_rx = int(prev.get("last_raw_rx") or 0)
                    last_raw_tx = int(prev.get("last_raw_tx") or 0)
                    if raw_rx > 0 or raw_tx > 0:
                        if last_raw_rx == 0 and last_raw_tx == 0 and bytes_rx == 0 and bytes_tx == 0:
                            bytes_rx = raw_rx
                            bytes_tx = raw_tx
                        else:
                            delta_rx = raw_rx - last_raw_rx if raw_rx >= last_raw_rx else raw_rx
                            delta_tx = raw_tx - last_raw_tx if raw_tx >= last_raw_tx else raw_tx
                            bytes_rx += max(0, delta_rx)
                            bytes_tx += max(0, delta_tx)
                        last_raw_rx = raw_rx
                        last_raw_tx = raw_tx

                    # Session management
                    open_sess = conn.execute(
                        "SELECT id, start_time, duration_sec FROM sessions WHERE mac = ? AND end_time IS NULL ORDER BY id DESC LIMIT 1",
                        (mac,),
                    ).fetchone()
                    total_online_sec = int(prev.get("total_online_sec") or 0)

                    if not prev.get("is_online") or open_sess is None:
                        # Start a new session
                        conn.execute(
                            "INSERT INTO sessions (mac, ip, start_time, end_time, duration_sec) VALUES (?, ?, ?, NULL, 0)",
                            (mac, ip, ts),
                        )
                    else:
                        # Update ongoing session duration
                        sess_dur = max(0, int((now - parse_dt(open_sess["start_time"])).total_seconds()))
                        delta_sec = max(0, sess_dur - int(open_sess["duration_sec"] or 0))
                        total_online_sec += delta_sec
                        conn.execute(
                            "UPDATE sessions SET ip = ?, duration_sec = ? WHERE id = ?",
                            (ip, sess_dur, open_sess["id"]),
                        )

                    conn.execute(
                        """
                        UPDATE devices
                        SET ip = ?, hostname = ?, detailed_name = ?, bluetooth_name = ?,
                            vendor = ?, ap_source = ?, last_seen = ?,
                            is_online = 1, seen_count = seen_count + 1, is_this_pc = ?,
                            bytes_rx = ?, bytes_tx = ?, last_raw_rx = ?, last_raw_tx = ?,
                            total_online_sec = ?
                        WHERE mac = ?
                        """,
                        (
                            ip,
                            final_hostname,
                            final_detailed,
                            final_bt,
                            final_vendor,
                            final_ap,
                            ts,
                            is_this_pc,
                            bytes_rx,
                            bytes_tx,
                            last_raw_rx,
                            last_raw_tx,
                            total_online_sec,
                            mac,
                        ),
                    )
                else:
                    conn.execute(
                        """
                        INSERT INTO devices (
                            mac, ip, hostname, detailed_name, bluetooth_name, vendor,
                            custom_name, ap_source, first_seen, last_seen,
                            is_online, seen_count, is_this_pc,
                            bytes_rx, bytes_tx, last_raw_rx, last_raw_tx, total_online_sec
                        )
                        VALUES (?, ?, ?, ?, ?, ?, '', ?, ?, ?, 1, 1, ?, ?, ?, ?, ?, 0)
                        """,
                        (
                            mac,
                            ip,
                            hostname,
                            detailed_name,
                            bluetooth_name,
                            vendor,
                            ap_source,
                            ts,
                            ts,
                            is_this_pc,
                            raw_rx,
                            raw_tx,
                            raw_rx,
                            raw_tx,
                        ),
                    )
                    conn.execute(
                        "INSERT INTO sessions (mac, ip, start_time, end_time, duration_sec) VALUES (?, ?, ?, NULL, 0)",
                        (mac, ip, ts),
                    )
                    dev_record = {
                        "mac": mac,
                        "ip": ip,
                        "hostname": hostname,
                        "detailed_name": detailed_name,
                        "bluetooth_name": bluetooth_name,
                        "vendor": vendor,
                        "custom_name": "",
                        "ap_source": ap_source,
                        "first_seen": ts,
                        "last_seen": ts,
                        "is_online": 1,
                        "seen_count": 1,
                        "is_this_pc": is_this_pc,
                    }
                    if not is_baseline and not is_this_pc:
                        new_devices.append(dev_record)
                        label = detailed_name or hostname or vendor
                        conn.execute(
                            """
                            INSERT INTO events (timestamp, event_type, mac, ip, message)
                            VALUES (?, 'new_device', ?, ?, ?)
                            """,
                            (
                                ts,
                                mac,
                                ip,
                                f"Yeni cihaz ağa bağlandı: {ip} ({mac}) - {label}",
                            ),
                        )

            # Close sessions for devices that went offline
            for mac, prev in existing.items():
                if mac not in seen_macs and prev.get("is_online"):
                    open_sess = conn.execute(
                        "SELECT id, start_time, duration_sec FROM sessions WHERE mac = ? AND end_time IS NULL ORDER BY id DESC LIMIT 1",
                        (mac,),
                    ).fetchone()
                    total_online_sec = int(prev.get("total_online_sec") or 0)
                    if open_sess:
                        sess_dur = max(0, int((now - parse_dt(open_sess["start_time"])).total_seconds()))
                        delta_sec = max(0, sess_dur - int(open_sess["duration_sec"] or 0))
                        total_online_sec += delta_sec
                        conn.execute(
                            "UPDATE sessions SET end_time = ?, duration_sec = ? WHERE id = ?",
                            (ts, sess_dur, open_sess["id"]),
                        )
                    conn.execute(
                        "UPDATE devices SET is_online = 0, total_online_sec = ? WHERE mac = ?",
                        (total_online_sec, mac),
                    )

            conn.commit()
        finally:
            conn.close()

    return new_devices


def log_event(event_type: str, message: str, mac: str = "", ip: str = "") -> None:
    with _db_lock:
        conn = _get_conn()
        try:
            conn.execute(
                "INSERT INTO events (timestamp, event_type, mac, ip, message) VALUES (?, ?, ?, ?, ?)",
                (now_str(), event_type, mac, ip, message),
            )
            conn.commit()
        finally:
            conn.close()


def get_all_devices() -> list[dict]:
    with _db_lock:
        conn = _get_conn()
        try:
            rows = conn.execute(
                """
                SELECT * FROM devices
                ORDER BY is_online DESC, is_this_pc DESC, last_seen DESC
                """
            ).fetchall()
            devices = []
            for r in rows:
                d = dict(r)
                last_sess = conn.execute(
                    "SELECT start_time, end_time, duration_sec FROM sessions WHERE mac = ? ORDER BY id DESC LIMIT 1",
                    (d["mac"],),
                ).fetchone()
                sess_cnt = conn.execute(
                    "SELECT COUNT(*) AS cnt FROM sessions WHERE mac = ?",
                    (d["mac"],),
                ).fetchone()["cnt"]
                if last_sess:
                    d["last_session_start"] = last_sess["start_time"]
                    d["last_session_end"] = last_sess["end_time"]
                    d["last_session_sec"] = last_sess["duration_sec"]
                else:
                    d["last_session_start"] = d["first_seen"]
                    d["last_session_end"] = None if d["is_online"] else d["last_seen"]
                    d["last_session_sec"] = d.get("total_online_sec", 0)
                d["session_count"] = sess_cnt
                devices.append(d)
            return devices
        finally:
            conn.close()


def get_device_sessions(mac: str, limit: int = 30) -> list[dict]:
    with _db_lock:
        conn = _get_conn()
        try:
            rows = conn.execute(
                "SELECT id, mac, ip, start_time, end_time, duration_sec FROM sessions WHERE mac = ? ORDER BY id DESC LIMIT ?",
                (mac.upper(), limit),
            ).fetchall()
            return [dict(r) for r in rows]
        finally:
            conn.close()


def get_recent_events(limit: int = 60) -> list[dict]:
    with _db_lock:
        conn = _get_conn()
        try:
            rows = conn.execute(
                "SELECT * FROM events ORDER BY id DESC LIMIT ?",
                (limit,),
            ).fetchall()
            return [dict(r) for r in rows]
        finally:
            conn.close()


def update_device_info(mac: str, custom_name: str = None, bluetooth_name: str = None, ap_source: str = None) -> bool:
    with _db_lock:
        conn = _get_conn()
        try:
            row = conn.execute("SELECT custom_name, bluetooth_name, ap_source FROM devices WHERE mac = ?", (mac.upper(),)).fetchone()
            if not row:
                return False
            new_custom = custom_name.strip() if custom_name is not None else row["custom_name"]
            new_bt = bluetooth_name.strip() if bluetooth_name is not None else row["bluetooth_name"]
            new_ap = ap_source.strip() if ap_source is not None else row["ap_source"]
            conn.execute(
                "UPDATE devices SET custom_name = ?, bluetooth_name = ?, ap_source = ? WHERE mac = ?",
                (new_custom, new_bt, new_ap, mac.upper()),
            )
            conn.commit()
            return True
        finally:
            conn.close()


def update_device_access_status(mac: str, status: str) -> bool:
    """Sets access_status to 'allowed', 'blocked', or 'unknown'."""
    if status not in ("allowed", "blocked", "unknown"):
        return False
    blocked_at = now_str() if status == "blocked" else ""
    with _db_lock:
        conn = _get_conn()
        try:
            cur = conn.execute(
                "UPDATE devices SET access_status = ?, blocked_at = ? WHERE mac = ?",
                (status, blocked_at, mac.upper()),
            )
            conn.commit()
            return cur.rowcount > 0
        finally:
            conn.close()


def delete_device(mac: str) -> bool:
    with _db_lock:
        conn = _get_conn()
        try:
            conn.execute("DELETE FROM sessions WHERE mac = ?", (mac.upper(),))
            cur = conn.execute("DELETE FROM devices WHERE mac = ?", (mac.upper(),))
            conn.commit()
            return cur.rowcount > 0
        finally:
            conn.close()
