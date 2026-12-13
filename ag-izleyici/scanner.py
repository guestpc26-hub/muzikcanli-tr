import concurrent.futures
import ipaddress
import re
import socket
import subprocess
import urllib.request
import uuid
import xml.etree.ElementTree as ET

CREATE_NO_WINDOW = 0x08000000

OUI_PREFIXES = {
    "24:EB:16": "Intel",
    "00:1A:2B": "Ayecom",
    "24:CF:24": "Xiaomi / TP-Link Router",
    "98:F2:17": "Netmaster / Kablonet",
    "BC:FC:E7": "Realtek / ASUS",
    "60:BD:2C": "Huawei / Superonline",
    "F4:F5:D8": "Google",
    "3C:28:6D": "Google",
    "00:50:56": "VMware",
    "00:15:5D": "Microsoft Hyper-V",
    "B8:27:EB": "Raspberry Pi",
    "DC:A6:32": "Raspberry Pi",
    "E4:5F:01": "Raspberry Pi",
    "D8:3A:DD": "Raspberry Pi",
    "28:CD:C1": "Raspberry Pi",
    "AC:BC:32": "Apple",
    "F0:18:98": "Apple",
    "3C:06:30": "Apple",
    "A4:83:E7": "Apple",
    "DC:A9:04": "Apple",
    "28:CF:E9": "Apple",
    "D0:25:98": "Apple",
    "8C:85:90": "Apple",
    "14:7D:DA": "Apple",
    "CC:20:E8": "Apple",
    "50:DE:06": "Apple",
    "00:1B:63": "Apple",
    "C0:EE:FB": "OnePlus",
    "94:65:2D": "OnePlus",
    "38:80:DF": "Samsung",
    "CC:07:AB": "Samsung",
    "5C:3C:27": "Samsung",
    "88:32:9B": "Samsung",
    "E4:12:1D": "Samsung",
    "D0:22:BE": "Samsung",
    "A0:CC:2B": "Samsung",
    "BC:72:B1": "Samsung",
    "FC:A1:3E": "Samsung",
    "10:2A:B3": "Xiaomi",
    "64:CC:2E": "Xiaomi",
    "28:6C:07": "Xiaomi",
    "78:11:DC": "Xiaomi",
    "50:EC:50": "Xiaomi",
    "34:CE:00": "Xiaomi",
    "7C:1D:D9": "Huawei",
    "48:46:FB": "Huawei",
    "E0:19:1D": "Huawei",
    "20:F3:A3": "Huawei",
    "50:C7:BF": "TP-Link",
    "EC:08:6B": "TP-Link",
    "C0:25:E9": "TP-Link",
    "B0:BE:76": "TP-Link",
    "98:DA:C4": "TP-Link",
    "54:AF:97": "TP-Link",
    "04:D9:F5": "ASUS",
    "2C:56:DC": "ASUS",
    "38:D5:47": "ASUS",
    "F0:2F:74": "ASUS",
    "24:4B:FE": "ASUS",
    "A8:5E:45": "ASUS",
    "18:31:BF": "ASUS",
    "30:AE:A4": "Espressif (IoT)",
    "24:6F:28": "Espressif (IoT)",
    "A4:CF:12": "Espressif (IoT)",
    "C8:C9:A3": "Espressif (IoT)",
    "70:88:6B": "LG Electronics",
    "AC:0D:1B": "LG Electronics",
    "00:E0:4C": "Realtek",
    "4C:CC:6A": "MSI / Micro-Star",
    "D8:BB:C1": "MSI / Micro-Star",
    "C8:5B:76": "Lenovo",
    "98:FA:9B": "Lenovo",
    "F8:B1:56": "Dell",
    "D4:BE:D9": "Dell",
    "74:40:BB": "HP",
    "3C:D9:2B": "HP",
    "94:57:A5": "HP",
    "44:07:0B": "Google",
    "00:17:88": "Philips Hue",
    "04:CF:8C": "Xiaomi",
    "84:C5:A6": "OPPO",
    "E8:5A:8B": "Xiaomi",
    "9C:2E:A1": "Xiaomi",
    "D4:61:9D": "Apple",
    "F0:D7:AA": "Motorola / Lenovo",
}


def normalize_mac(mac: str) -> str:
    cleaned = mac.strip().replace("-", ":").upper()
    parts = cleaned.split(":")
    if len(parts) == 6:
        return ":".join(p.zfill(2) for p in parts)
    return cleaned


def lookup_vendor(mac: str) -> str:
    mac_norm = normalize_mac(mac)
    prefix = mac_norm[:8]
    if prefix in OUI_PREFIXES:
        return OUI_PREFIXES[prefix]
    try:
        first_byte = int(mac_norm[:2], 16)
        if first_byte & 0x02:
            return "Gizli/Rastgele MAC (Telefon/Tablet)"
    except ValueError:
        pass
    return "Bilinmiyor"


def get_local_ip() -> str:
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("1.1.1.1", 80))
        return s.getsockname()[0]
    except Exception:
        return socket.gethostbyname(socket.gethostname())
    finally:
        s.close()


def get_local_mac_for_ip(local_ip: str) -> str:
    try:
        out = subprocess.check_output(
            ["ipconfig", "/all"],
            creationflags=CREATE_NO_WINDOW,
            text=True,
            errors="ignore",
        )
        blocks = re.split(r"\r?\n(?=\S)", out)
        for block in blocks:
            if local_ip in block:
                m = re.search(r"([0-9A-Fa-f]{2}(?:-[0-9A-Fa-f]{2}){5})", block)
                if m:
                    return normalize_mac(m.group(1))
    except Exception:
        pass
    node = uuid.getnode()
    return ":".join(f"{(node >> ele) & 0xFF:02X}" for ele in range(40, -1, -8))


def get_local_wifi_bytes() -> tuple[int, int]:
    """Returns (received_bytes, sent_bytes) for the active Wi-Fi adapter."""
    try:
        ps = (
            "$s = Get-NetAdapterStatistics -Name 'Wi-Fi' -ErrorAction SilentlyContinue; "
            "if (-not $s) { $s = Get-NetAdapterStatistics | Sort-Object ReceivedBytes -Descending | Select-Object -First 1 }; "
            "if ($s) { Write-Output ($s.ReceivedBytes.ToString() + ',' + $s.SentBytes.ToString()) }"
        )
        out = subprocess.check_output(
            ["powershell", "-NoProfile", "-Command", ps],
            creationflags=CREATE_NO_WINDOW,
            text=True,
            errors="ignore",
            timeout=5,
        ).strip()
        if "," in out:
            rx_s, tx_s = out.split(",", 1)
            return int(rx_s), int(tx_s)
    except Exception:
        pass
    return 0, 0


def scan_bluetooth_devices() -> list[dict]:
    """Scans paired/detected top-level Bluetooth devices on this Windows laptop."""
    ps = r"""
$devs = Get-PnpDevice -Class Bluetooth -ErrorAction SilentlyContinue | Where-Object {
    $_.InstanceId -match '^(BTHENUM|BTHLE)\\DEV_([0-9A-F]{12})'
}
$seen = @{}
foreach ($d in $devs) {
    if ($d.InstanceId -match 'DEV_([0-9A-F]{12})') {
        $mac = $matches[1]
        if (-not $seen.ContainsKey($mac)) {
            $seen[$mac] = $true
            $fmtMac = ($mac -replace '(.{2})(?!$)', '$1:')
            Write-Output ($fmtMac + '|' + $d.Status + '|' + $d.FriendlyName)
        }
    }
}
"""
    results = []
    try:
        out = subprocess.check_output(
            ["powershell", "-NoProfile", "-Command", ps],
            creationflags=CREATE_NO_WINDOW,
            text=True,
            errors="ignore",
            timeout=6,
        )
        for line in out.splitlines():
            parts = line.strip().split("|", 2)
            if len(parts) == 3 and parts[2].strip():
                results.append(
                    {
                        "bt_mac": parts[0].strip().upper(),
                        "status": parts[1].strip(),
                        "name": parts[2].strip(),
                    }
                )
    except Exception:
        pass
    return results


def _ping_latency_ms(ip: str) -> int | None:
    try:
        out = subprocess.check_output(
            ["ping", "-n", "1", "-w", "800", ip],
            creationflags=CREATE_NO_WINDOW,
            text=True,
            errors="ignore",
            timeout=2,
        )
        m = re.search(r"time[=<](\d+)ms|süre[=<](\d+)ms", out, re.IGNORECASE)
        if m:
            val = m.group(1) or m.group(2)
            return int(val)
        if "TTL=" in out.upper():
            return 1
    except Exception:
        pass
    return None


def get_wifi_topology_status(config: dict) -> dict:
    """
    Returns live status of the currently connected Wi-Fi plus both configured Wi-Fi APs:
    - Ana Modem (e.g., TURKSAT-KABLONET-1ICW-5G / 192.168.0.1)
    - Salon Router (e.g., Yılmaz ailesi salon_5G / 192.168.0.14)
    """
    connected_ssid = ""
    connected_bssid = ""
    connected_signal = ""
    connected_channel = ""
    connected_band = ""
    connected_rate = ""

    try:
        out = subprocess.check_output(
            ["netsh", "wlan", "show", "interfaces"],
            creationflags=CREATE_NO_WINDOW,
            text=True,
            errors="ignore",
            timeout=4,
        )
        for line in out.splitlines():
            if ":" not in line:
                continue
            k, v = [p.strip() for p in line.split(":", 1)]
            kl = k.lower()
            if kl == "ssid":
                connected_ssid = v
            elif kl in ("ap bssid", "bssid"):
                connected_bssid = v.upper()
            elif kl == "signal":
                connected_signal = v
            elif kl == "channel":
                connected_channel = v
            elif kl == "band":
                connected_band = v
            elif "receive rate" in kl:
                connected_rate = f"{v} Mbps"
    except Exception:
        pass

    # Check visible SSIDs for signal of both APs
    visible_signals = {}
    try:
        out = subprocess.check_output(
            ["netsh", "wlan", "show", "networks", "mode=bssid"],
            creationflags=CREATE_NO_WINDOW,
            text=True,
            errors="ignore",
            timeout=4,
        )
        cur_ssid = ""
        for line in out.splitlines():
            m_ssid = re.match(r"^\s*SSID\s+\d+\s*:\s*(.*)$", line)
            if m_ssid:
                cur_ssid = m_ssid.group(1).strip()
                continue
            m_sig = re.match(r"^\s*Signal\s*:\s*(\d+%)", line)
            if m_sig and cur_ssid:
                visible_signals[cur_ssid] = m_sig.group(1)
    except Exception:
        pass

    modem_ip = config.get("main_modem_ip", "192.168.0.1")
    router_ip = config.get("router_ip", "192.168.0.14")
    modem_name = config.get("main_modem_name", "TURKSAT-KABLONET-1ICW-5G (Ana Modem)")
    router_name = config.get("router_name", "Yılmaz ailesi salon_5G (Salon Router)")

    modem_ping = _ping_latency_ms(modem_ip)
    router_ping = _ping_latency_ms(router_ip)

    modem_sig = ""
    router_sig = ""
    for ssid, sig in visible_signals.items():
        if "KABLONET" in ssid.upper() or ssid in modem_name:
            modem_sig = sig
        if "SALON" in ssid.upper() or ssid in router_name:
            router_sig = sig

    return {
        "connected_ssid": connected_ssid,
        "connected_bssid": connected_bssid,
        "connected_signal": connected_signal,
        "connected_channel": connected_channel,
        "connected_band": connected_band,
        "connected_rate": connected_rate,
        "aps": [
            {
                "role": "Ana Modem",
                "name": modem_name,
                "ip": modem_ip,
                "online": modem_ping is not None,
                "latency_ms": modem_ping,
                "signal": modem_sig or (connected_signal if "KABLONET" in connected_ssid.upper() else "Uzak / Kapsama Dışı"),
                "is_connected_here": "KABLONET" in connected_ssid.upper(),
            },
            {
                "role": "Salon Router",
                "name": router_name,
                "ip": router_ip,
                "online": router_ping is not None,
                "latency_ms": router_ping,
                "signal": router_sig or (connected_signal if "SALON" in connected_ssid.upper() else ""),
                "is_connected_here": "SALON" in connected_ssid.upper(),
            },
        ],
    }


def _ping_one(ip: str) -> None:
    try:
        subprocess.run(
            ["ping", "-n", "1", "-w", "220", ip],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            creationflags=CREATE_NO_WINDOW,
            timeout=2,
        )
    except Exception:
        pass


def _resolve_hostname(ip: str) -> str:
    try:
        host, _, _ = socket.gethostbyaddr(ip)
        return host
    except Exception:
        return ""


def _resolve_netbios_name(ip: str) -> str:
    try:
        out = subprocess.check_output(
            ["nbtstat", "-A", ip],
            creationflags=CREATE_NO_WINDOW,
            text=True,
            errors="ignore",
            timeout=2,
        )
        for line in out.splitlines():
            m = re.match(r"^\s*([A-Za-z0-9_\-\.]+)\s+<00>\s+UNIQUE", line)
            if m:
                return m.group(1).strip()
    except Exception:
        pass
    return ""


def _discover_ssdp_names() -> dict[str, str]:
    """Discovers UPnP/SSDP friendly device names (Smart TVs, routers, Chromecast, etc.) mapped by IP."""
    ip_to_name = {}
    locations = {}
    msg = (
        "M-SEARCH * HTTP/1.1\r\n"
        "HOST: 239.255.255.250:1900\r\n"
        "MAN: \"ssdp:discover\"\r\n"
        "MX: 1\r\n"
        "ST: ssdp:all\r\n\r\n"
    ).encode("utf-8")

    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
    try:
        sock.settimeout(1.4)
        sock.sendto(msg, ("239.255.255.250", 1900))
        while True:
            try:
                data, addr = sock.recvfrom(4096)
            except socket.timeout:
                break
            ip = addr[0]
            text = data.decode("utf-8", errors="ignore")
            m_loc = re.search(r"LOCATION:\s*(\S+)", text, re.IGNORECASE)
            if m_loc and ip not in locations:
                locations[ip] = m_loc.group(1).strip()
    except Exception:
        pass
    finally:
        sock.close()

    def fetch_name(item):
        ip, url = item
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "AgIzleyici/1.0"})
            with urllib.request.urlopen(req, timeout=1.8) as resp:
                xml_bytes = resp.read(32768)
            root = ET.fromstring(xml_bytes)
            friendly = ""
            model = ""
            for elem in root.iter():
                tag = elem.tag.split("}")[-1]
                if tag == "friendlyName" and elem.text and not friendly:
                    friendly = elem.text.strip()
                elif tag == "modelName" and elem.text and not model:
                    model = elem.text.strip()
            label = friendly or model
            if friendly and model and model.lower() not in friendly.lower():
                label = f"{friendly} ({model})"
            if label:
                return ip, label
        except Exception:
            pass
        return ip, ""

    if locations:
        with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
            for ip, name in pool.map(fetch_name, locations.items()):
                if name:
                    ip_to_name[ip] = name
    return ip_to_name


def _parse_arp_for_interface(local_ip: str) -> list[tuple[str, str]]:
    results = []
    try:
        out = subprocess.check_output(
            ["arp", "-a"],
            creationflags=CREATE_NO_WINDOW,
            text=True,
            errors="ignore",
        )
    except Exception:
        return results

    in_section = False
    for line in out.splitlines():
        line_stripped = line.strip()
        if line_stripped.startswith("Interface:") or line_stripped.startswith("Arabirim:"):
            in_section = local_ip in line_stripped
            continue
        if not in_section:
            continue

        m = re.match(r"^(\d{1,3}(?:\.\d{1,3}){3})\s+([0-9a-fA-F]{2}(?:-[0-9a-fA-F]{2}){5})\s+(\S+)", line_stripped)
        if not m:
            continue
        ip, mac_raw = m.group(1), m.group(2)
        mac = normalize_mac(mac_raw)

        if mac == "FF:FF:FF:FF:FF:FF" or mac.startswith("01:00:5E") or mac.startswith("33:33"):
            continue
        if ip.endswith(".255") or ip.startswith("224.") or ip.startswith("239."):
            continue

        results.append((ip, mac))
    return results


def scan_network(config: dict = None) -> tuple[str, list[dict], dict, list[dict]]:
    """
    Scans the active /24 subnet (covering both Main Modem and Salon Router in bridge/AP mode),
    resolves detailed names (DNS + NetBIOS + SSDP/UPnP), collects local Wi-Fi byte counters,
    checks both Wi-Fi APs, and scans paired Bluetooth devices.
    Returns (subnet_cidr, devices, wifi_topology, bluetooth_devices).
    """
    cfg = config or {}
    local_ip = get_local_ip()
    network = ipaddress.IPv4Network(f"{local_ip}/24", strict=False)
    subnet_str = str(network)

    # 1. Parallel ping sweep + SSDP + Bluetooth + Wi-Fi topology
    hosts = [str(ip) for ip in network.hosts() if str(ip) != local_ip]
    with concurrent.futures.ThreadPoolExecutor(max_workers=64) as pool:
        ssdp_fut = pool.submit(_discover_ssdp_names)
        bt_fut = pool.submit(scan_bluetooth_devices)
        topo_fut = pool.submit(get_wifi_topology_status, cfg)
        bytes_fut = pool.submit(get_local_wifi_bytes)
        list(pool.map(_ping_one, hosts))

        ssdp_names = ssdp_fut.result()
        bt_devices = bt_fut.result()
        wifi_topo = topo_fut.result()
        raw_rx, raw_tx = bytes_fut.result()

    # 2. Read ARP entries
    arp_entries = _parse_arp_for_interface(local_ip)
    local_mac = get_local_mac_for_ip(local_ip)

    modem_ip = cfg.get("main_modem_ip", "192.168.0.1")
    router_ip = cfg.get("router_ip", "192.168.0.14")
    connected_ssid = wifi_topo.get("connected_ssid") or "Wi-Fi"

    # Map Bluetooth names by MAC prefix (sometimes Wi-Fi & BT MAC differ by 1-2 in last byte)
    bt_by_prefix = {b["bt_mac"][:14]: b["name"] for b in bt_devices}

    devices = [
        {
            "ip": local_ip,
            "mac": local_mac,
            "hostname": socket.gethostname(),
            "detailed_name": f"{socket.gethostname()} (Windows Laptop)",
            "bluetooth_name": "",
            "vendor": lookup_vendor(local_mac),
            "ap_source": f"{connected_ssid}",
            "is_this_pc": True,
            "raw_rx": raw_rx,
            "raw_tx": raw_tx,
        }
    ]

    seen_macs = {local_mac}
    filtered_entries = []
    for ip, mac in arp_entries:
        if mac in seen_macs:
            continue
        seen_macs.add(mac)
        filtered_entries.append((ip, mac))

    # 3. Resolve hostnames & NetBIOS names in parallel
    hostnames = {}
    netbios_names = {}
    if filtered_entries:
        with concurrent.futures.ThreadPoolExecutor(max_workers=24) as pool:
            f_dns = {pool.submit(_resolve_hostname, ip): ip for ip, _ in filtered_entries}
            f_nb = {pool.submit(_resolve_netbios_name, ip): ip for ip, _ in filtered_entries}
            try:
                for fut in concurrent.futures.as_completed(f_dns, timeout=4):
                    ip = f_dns[fut]
                    try:
                        hostnames[ip] = fut.result()
                    except Exception:
                        hostnames[ip] = ""
            except concurrent.futures.TimeoutError:
                pass
            try:
                for fut in concurrent.futures.as_completed(f_nb, timeout=4):
                    ip = f_nb[fut]
                    try:
                        netbios_names[ip] = fut.result()
                    except Exception:
                        netbios_names[ip] = ""
            except concurrent.futures.TimeoutError:
                pass

    for ip, mac in filtered_entries:
        dns_name = hostnames.get(ip, "")
        nb_name = netbios_names.get(ip, "")
        upnp_name = ssdp_names.get(ip, "")

        detailed_parts = []
        for candidate in (upnp_name, nb_name, dns_name):
            if candidate and candidate not in detailed_parts:
                detailed_parts.append(candidate)
        detailed_name = " / ".join(detailed_parts)

        ap_source = "Ortak Ağ (Ana Modem / Router)"
        if ip == modem_ip:
            ap_source = "Ana Modem (Kendisi)"
            if not detailed_name:
                detailed_name = cfg.get("main_modem_name", "TURKSAT-KABLONET-1ICW-5G (Ana Modem)")
        elif ip == router_ip:
            ap_source = "Salon Router (Kendisi)"
            if not detailed_name:
                detailed_name = cfg.get("router_name", "Yılmaz ailesi salon_5G (Salon Router)")

        bt_match = bt_by_prefix.get(mac[:14], "")

        devices.append(
            {
                "ip": ip,
                "mac": mac,
                "hostname": dns_name or nb_name,
                "detailed_name": detailed_name,
                "bluetooth_name": bt_match,
                "vendor": lookup_vendor(mac),
                "ap_source": ap_source,
                "is_this_pc": False,
                "raw_rx": 0,
                "raw_tx": 0,
            }
        )

    return subnet_str, devices, wifi_topo, bt_devices
