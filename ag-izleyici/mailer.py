import smtplib
import time
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

from database import log_event, now_str


def _fmt_bytes(n: int) -> str:
    if not n or n <= 0:
        return "Modem panelinden"
    gb = n / (1024 ** 3)
    if gb >= 1:
        return f"{gb:.2f} GB"
    mb = n / (1024 ** 2)
    return f"{mb:.1f} MB"


def _fmt_duration(sec: int) -> str:
    sec = int(sec or 0)
    if sec < 60:
        return f"{sec} sn"
    mins = sec // 60
    hours = mins // 60
    rem_mins = mins % 60
    if hours > 0:
        return f"{hours} sa {rem_mins} dk"
    return f"{mins} dk"


def _send_email(config: dict, subject: str, html_body: str, text_body: str) -> tuple[bool, str]:
    recipient = (config.get("recipient_email") or "").strip()
    smtp_host = (config.get("smtp_host") or "smtp.gmail.com").strip()
    smtp_port = int(config.get("smtp_port") or 587)
    smtp_user = (config.get("smtp_user") or "").strip()
    smtp_password = (config.get("smtp_password") or "").strip().replace(" ", "")

    if not recipient:
        return False, "Alıcı e-posta adresi ayarlanmamış."
    if not smtp_user or not smtp_password:
        return False, "SMTP kullanıcı adı veya Gmail Uygulama Şifresi ayarlanmamış (Ayarlar sekmesinden girin)."

    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = f"Ağ İzleyici <{smtp_user}>"
    msg["To"] = recipient

    msg.attach(MIMEText(text_body, "plain", "utf-8"))
    msg.attach(MIMEText(html_body, "html", "utf-8"))

    try:
        if smtp_port == 465:
            with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=15) as server:
                server.login(smtp_user, smtp_password)
                server.sendmail(smtp_user, [recipient], msg.as_string())
        else:
            with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
                server.ehlo()
                server.starttls()
                server.ehlo()
                server.login(smtp_user, smtp_password)
                server.sendmail(smtp_user, [recipient], msg.as_string())
        return True, "E-posta gönderildi."
    except smtplib.SMTPAuthenticationError:
        return False, "SMTP kimlik doğrulama hatası! Gmail için normal şifre yerine 'Uygulama Şifresi' kullanmalısınız."
    except Exception as exc:
        return False, f"E-posta gönderim hatası: {exc}"


def send_new_device_alert_twice(device: dict, config: dict) -> tuple[bool, str]:
    ip = device.get("ip", "Bilinmiyor")
    mac = device.get("mac", "Bilinmiyor")
    detailed = device.get("detailed_name") or device.get("hostname") or "Bilinmiyor"
    bt_name = device.get("bluetooth_name") or "-"
    vendor = device.get("vendor") or "Bilinmiyor"
    ap_source = device.get("ap_source") or "Ortak Ağ (Ana Modem / Router)"
    detected_at = device.get("first_seen") or now_str()

    results = []
    for attempt in (1, 2):
        prefix = f"[UYARI {attempt}/2]"
        extra_note = " (Tekrar Bildirim)" if attempt == 2 else ""
        subject = f"! {prefix} Ağa Yeni Cihaz Bağlandı: {ip} ({mac}){extra_note}"

        text_body = (
            f"AĞ GÜVENLİK UYARISI {prefix}\n"
            f"Ağınıza daha önce kayıtlı olmayan YENİ bir cihaz bağlandı.\n\n"
            f"IP Adresi    : {ip}\n"
            f"MAC Adresi   : {mac}\n"
            f"Detaylı Ad   : {detailed}\n"
            f"Bluetooth Adı: {bt_name}\n"
            f"Üretici      : {vendor}\n"
            f"Ağ / Cihaz   : {ap_source}\n"
            f"Tespit Zamanı: {detected_at}\n"
        )

        html_body = f"""
        <div style="font-family:Segoe UI,Arial,sans-serif;max-width:580px;margin:0 auto;background:#181820;color:#f3f4f6;border-radius:12px;overflow:hidden;border:2px solid #f59e0b;">
          <div style="background:#f59e0b;color:#181820;padding:16px 20px;font-weight:bold;font-size:18px;">
            ! {prefix} Ağa Yeni Cihaz Bağlandı{extra_note}
          </div>
          <div style="padding:20px;">
            <p style="margin-top:0;color:#d1d5db;">Ağınıza daha önce görülmemiş yeni bir cihaz bağlandı:</p>
            <table style="width:100%;border-collapse:collapse;background:#23232f;border-radius:8px;overflow:hidden;">
              <tr><td style="padding:10px 14px;color:#9ca3af;width:140px;">IP Adresi</td><td style="padding:10px 14px;font-weight:bold;color:#fbbf24;">{ip}</td></tr>
              <tr><td style="padding:10px 14px;color:#9ca3af;">MAC Adresi</td><td style="padding:10px 14px;font-family:monospace;">{mac}</td></tr>
              <tr><td style="padding:10px 14px;color:#9ca3af;">Detaylı Cihaz Adı</td><td style="padding:10px 14px;">{detailed}</td></tr>
              <tr><td style="padding:10px 14px;color:#9ca3af;">Bluetooth Adı</td><td style="padding:10px 14px;">{bt_name}</td></tr>
              <tr><td style="padding:10px 14px;color:#9ca3af;">Üretici / Marka</td><td style="padding:10px 14px;">{vendor}</td></tr>
              <tr><td style="padding:10px 14px;color:#9ca3af;">Bağlı Ağ</td><td style="padding:10px 14px;">{ap_source}</td></tr>
              <tr><td style="padding:10px 14px;color:#9ca3af;">Tespit Zamanı</td><td style="padding:10px 14px;">{detected_at}</td></tr>
            </table>
            <p style="font-size:12px;color:#9ca3af;margin-top:16px;margin-bottom:0;">
              Bu uyarı yeni cihaz tespiti nedeniyle otomatik olarak 2 kez üst üste gönderilmektedir ({attempt}/2).
            </p>
          </div>
        </div>
        """

        ok, msg = _send_email(config, subject, html_body, text_body)
        results.append((ok, msg))
        if ok:
            log_event("email_sent", f"Yeni cihaz uyarısı ({attempt}/2) e-posta ile gönderildi: {ip} ({mac})", mac, ip)
        else:
            log_event("email_error", f"Yeni cihaz e-postası ({attempt}/2) gönderilemedi: {msg}", mac, ip)
            if "ayarlanmamış" in msg or "kimlik doğrulama" in msg:
                return False, msg

        if attempt == 1:
            time.sleep(4)

    return all(r[0] for r in results), results[-1][1]


def send_device_list_report(devices: list[dict], config: dict) -> tuple[bool, str]:
    online = [d for d in devices if d.get("is_online")]
    offline = [d for d in devices if not d.get("is_online")]
    ts = now_str()

    subject = f"Ağ Cihaz Raporu — {len(online)} Aktif / {len(devices)} Toplam Cihaz ({ts})"

    def build_rows_html(items: list[dict]) -> str:
        if not items:
            return '<tr><td colspan="6" style="padding:12px;text-align:center;color:#9ca3af;">Kayıt yok</td></tr>'
        rows = []
        for d in items:
            name = d.get("custom_name") or d.get("detailed_name") or d.get("hostname") or "-"
            if d.get("is_this_pc"):
                name = f"{name} (Bu Bilgisayar)"
            bt = f"<br><small style='color:#60a5fa;'>BT: {d.get('bluetooth_name')}</small>" if d.get("bluetooth_name") else ""
            status_badge = (
                '<span style="color:#34d399;font-weight:bold;">Aktif</span>'
                if d.get("is_online")
                else '<span style="color:#9ca3af;">Çevrimdışı</span>'
            )
            sess_start = (d.get("last_session_start") or d.get("first_seen") or "")[11:16]
            sess_end = "Devam ediyor" if not d.get("last_session_end") else d["last_session_end"][11:16]
            total_dur = _fmt_duration(d.get("total_online_sec") or d.get("last_session_sec") or 0)
            total_bytes = int(d.get("bytes_rx") or 0) + int(d.get("bytes_tx") or 0)
            usage = _fmt_bytes(total_bytes)
            rows.append(
                f"<tr style='border-bottom:1px solid #2d2d3d;'>"
                f"<td style='padding:8px 10px;'>{status_badge}</td>"
                f"<td style='padding:8px 10px;'><strong>{d.get('ip','')}</strong><br><small style='font-family:monospace;color:#9ca3af;'>{d.get('mac','')}</small></td>"
                f"<td style='padding:8px 10px;'>{name}{bt}<br><small style='color:#9ca3af;'>{d.get('vendor','')}</small></td>"
                f"<td style='padding:8px 10px;font-size:12px;'>{d.get('ap_source') or 'Ortak Ağ'}</td>"
                f"<td style='padding:8px 10px;font-size:12px;'>{sess_start} – {sess_end}<br><small style='color:#9ca3af;'>Toplam: {total_dur}</small></td>"
                f"<td style='padding:8px 10px;font-size:12px;'>{usage}</td>"
                f"</tr>"
            )
        return "".join(rows)

    html_body = f"""
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:860px;margin:0 auto;background:#181820;color:#f3f4f6;border-radius:12px;overflow:hidden;border:1px solid #2d2d3d;">
      <div style="background:#2563eb;color:#ffffff;padding:16px 20px;font-size:18px;font-weight:bold;">
        Ağ İzleyici — Ana Modem &amp; Router Cihaz Raporu
      </div>
      <div style="padding:20px;">
        <p style="margin-top:0;color:#d1d5db;">Rapor Zamanı: <strong>{ts}</strong> | Aktif: <strong style="color:#34d399;">{len(online)}</strong> | Toplam Kayıtlı: <strong>{len(devices)}</strong></p>

        <h3 style="color:#34d399;margin-bottom:8px;">Şu An Ağa Bağlı Cihazlar ({len(online)})</h3>
        <table style="width:100%;border-collapse:collapse;background:#23232f;border-radius:8px;overflow:hidden;font-size:13px;">
          <thead>
            <tr style="background:#1f2937;text-align:left;color:#9ca3af;">
              <th style="padding:8px 10px;">Durum</th>
              <th style="padding:8px 10px;">IP / MAC</th>
              <th style="padding:8px 10px;">Detaylı Ad / BT / Marka</th>
              <th style="padding:8px 10px;">Ağ</th>
              <th style="padding:8px 10px;">Saat Aralığı</th>
              <th style="padding:8px 10px;">Kullanım</th>
            </tr>
          </thead>
          <tbody>{build_rows_html(online)}</tbody>
        </table>

        <h3 style="color:#93c5fd;margin-top:22px;margin-bottom:8px;">Çevrimdışı Kayıtlı Cihazlar ({len(offline)})</h3>
        <table style="width:100%;border-collapse:collapse;background:#23232f;border-radius:8px;overflow:hidden;font-size:13px;">
          <thead>
            <tr style="background:#1f2937;text-align:left;color:#9ca3af;">
              <th style="padding:8px 10px;">Durum</th>
              <th style="padding:8px 10px;">IP / MAC</th>
              <th style="padding:8px 10px;">Detaylı Ad / BT / Marka</th>
              <th style="padding:8px 10px;">Ağ</th>
              <th style="padding:8px 10px;">Saat Aralığı</th>
              <th style="padding:8px 10px;">Kullanım</th>
            </tr>
          </thead>
          <tbody>{build_rows_html(offline)}</tbody>
        </table>
      </div>
    </div>
    """

    lines = [
        f"Ağ Cihaz Raporu ({ts})",
        f"Aktif: {len(online)} | Toplam Kayıtlı: {len(devices)}",
        "",
    ]
    for d in devices:
        st = "AKTIF" if d.get("is_online") else "CEVRIMDISI"
        name = d.get("custom_name") or d.get("detailed_name") or d.get("hostname") or "-"
        total_bytes = int(d.get("bytes_rx") or 0) + int(d.get("bytes_tx") or 0)
        lines.append(f"[{st}] {d['ip']} | {d['mac']} | {name} | BT: {d.get('bluetooth_name') or '-'} | Veri: {_fmt_bytes(total_bytes)}")

    ok, msg = _send_email(config, subject, html_body, "\n".join(lines))
    if ok:
        log_event("report_sent", f"Cihaz listesi raporu gönderildi ({len(online)} aktif, {len(devices)} toplam).")
    else:
        log_event("email_error", f"Cihaz raporu gönderilemedi: {msg}")
    return ok, msg
