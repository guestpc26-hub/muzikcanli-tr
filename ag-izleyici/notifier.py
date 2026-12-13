import subprocess
import threading

CREATE_NO_WINDOW = 0x08000000


def _ps_escape(text: str) -> str:
    return (text or "").replace("'", "''").replace("\r", " ").replace("\n", " ")


def show_new_device_notification(device: dict, play_sound: bool = True) -> None:
    """
    Displays a Windows exclamation-mark (!) warning notification on the laptop screen
    (both a native Windows Warning tray balloon AND a topmost non-focus-stealing '!' corner popup).
    Runs asynchronously so it never blocks the scanner.
    """
    ip = _ps_escape(device.get("ip", "Bilinmiyor"))
    mac = _ps_escape(device.get("mac", "Bilinmiyor"))
    hostname = _ps_escape(device.get("hostname") or device.get("custom_name") or "Bilinmiyor")
    vendor = _ps_escape(device.get("vendor") or "Bilinmiyor")
    seen_time = _ps_escape(device.get("first_seen") or "")

    title = "! YENİ CİHAZ AĞA BAĞLANDI"
    body = f"IP: {ip} | MAC: {mac}\nCihaz: {hostname} ({vendor})"
    sound_cmd = "[System.Media.SystemSounds]::Exclamation.Play()" if play_sound else ""

    ps_script = f"""
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

{sound_cmd}

# 1. Native Windows Warning (!) Tray Balloon Notification
$notify = New-Object System.Windows.Forms.NotifyIcon
$notify.Icon = [System.Drawing.SystemIcons]::Warning
$notify.Visible = $true
$notify.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::Warning
$notify.BalloonTipTitle = '{title}'
$notify.BalloonTipText = '{body}'
$notify.ShowBalloonTip(9000)

# 2. Top-Right Floating Exclamation (!) Alert Card (always visible even under Focus Assist)
$form = New-Object System.Windows.Forms.Form
$form.FormBorderStyle = 'None'
$form.StartPosition = 'Manual'
$form.TopMost = $true
$form.ShowInTaskbar = $false
$form.Width = 390
$form.Height = 128
$form.BackColor = [System.Drawing.Color]::FromArgb(24, 24, 32)

$screen = [System.Windows.Forms.Screen]::PrimaryScreen.WorkingArea
$form.Location = New-Object System.Drawing.Point(($screen.Right - $form.Width - 20), ($screen.Top + 20))

# Amber accent border panel
$accent = New-Object System.Windows.Forms.Panel
$accent.Dock = 'Left'
$accent.Width = 8
$accent.BackColor = [System.Drawing.Color]::FromArgb(245, 158, 11)
$form.Controls.Add($accent)

# Giant Exclamation (!) Badge
$badge = New-Object System.Windows.Forms.Label
$badge.Text = '!'
$badge.Font = New-Object System.Drawing.Font('Segoe UI', 34, [System.Drawing.FontStyle]::Bold)
$badge.ForeColor = [System.Drawing.Color]::FromArgb(24, 24, 32)
$badge.BackColor = [System.Drawing.Color]::FromArgb(245, 158, 11)
$badge.TextAlign = 'MiddleCenter'
$badge.Width = 58
$badge.Height = 58
$badge.Location = New-Object System.Drawing.Point(22, 34)
$form.Controls.Add($badge)

# Title
$lblTitle = New-Object System.Windows.Forms.Label
$lblTitle.Text = 'YENİ CİHAZ AĞA BAĞLANDI!'
$lblTitle.Font = New-Object System.Drawing.Font('Segoe UI', 11, [System.Drawing.FontStyle]::Bold)
$lblTitle.ForeColor = [System.Drawing.Color]::FromArgb(251, 191, 36)
$lblTitle.AutoSize = $true
$lblTitle.Location = New-Object System.Drawing.Point(94, 16)
$form.Controls.Add($lblTitle)

# Details
$lblInfo = New-Object System.Windows.Forms.Label
$lblInfo.Text = "IP: {ip}`nMAC: {mac}`nÜretici: {vendor}"
$lblInfo.Font = New-Object System.Drawing.Font('Segoe UI', 9.5)
$lblInfo.ForeColor = [System.Drawing.Color]::FromArgb(229, 231, 235)
$lblInfo.AutoSize = $true
$lblInfo.Location = New-Object System.Drawing.Point(94, 42)
$form.Controls.Add($lblInfo)

# Close button (X)
$btnClose = New-Object System.Windows.Forms.Label
$btnClose.Text = 'X'
$btnClose.Font = New-Object System.Drawing.Font('Segoe UI', 9, [System.Drawing.FontStyle]::Bold)
$btnClose.ForeColor = [System.Drawing.Color]::FromArgb(156, 163, 175)
$btnClose.AutoSize = $true
$btnClose.Cursor = [System.Windows.Forms.Cursors]::Hand
$btnClose.Location = New-Object System.Drawing.Point(366, 10)
$btnClose.Add_Click({{ $form.Close() }})
$form.Controls.Add($btnClose)

# Click anywhere on card to dismiss
$form.Add_Click({{ $form.Close() }})
$lblInfo.Add_Click({{ $form.Close() }})
$lblTitle.Add_Click({{ $form.Close() }})

# Auto-close after 10 seconds
$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 10000
$timer.Add_Tick({{
    $timer.Stop()
    $form.Close()
}})
$timer.Start()

[void]$form.ShowDialog()
$notify.Visible = $false
$notify.Dispose()
"""

    def _run():
        try:
            subprocess.run(
                ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", ps_script],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                creationflags=CREATE_NO_WINDOW,
                timeout=18,
            )
        except Exception:
            pass

    threading.Thread(target=_run, daemon=True).start()
