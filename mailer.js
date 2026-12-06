const nodemailer = require('nodemailer');

const ADMIN_EMAIL = process.env.ADMIN_NOTIFY_EMAIL || 'emreyilmazes26@gmail.com';

async function sendMailSmart({ fromName = 'MüzikCanlı TR', to, replyTo, subject, text, html }) {
  // 1. Eğer HTTPS tabanlı Resend API anahtarı varsa (Render Free'de SMTP engeline takılmaz)
  if (process.env.RESEND_API_KEY) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || `${fromName} <onboarding@resend.dev>`,
          to: [to],
          reply_to: replyTo || undefined,
          subject,
          text,
          html: html || undefined
        })
      });
      if (r.ok) return { sent: true, provider: 'resend' };
      const errTxt = await r.text();
      console.error('[RESEND HATASI]', errTxt);
    } catch (err) {
      console.error('[RESEND HATASI]', err.message);
    }
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';

  if (!smtpUser || !smtpPass) {
    return { sent: false, simulated: true, error: 'SMTP_USER veya SMTP_PASS tanımlı değil.' };
  }

  // 2. IPv4 zorlamalı (family: 4) önce 587 (STARTTLS), sonra 465 (SMTPS) dene
  const attempts = [
    { port: 587, secure: false, requireTLS: true },
    { port: 465, secure: true, requireTLS: false }
  ];

  let lastErr = null;
  for (const cfg of attempts) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: cfg.port,
        secure: cfg.secure,
        requireTLS: cfg.requireTLS,
        family: 4,
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
        auth: { user: smtpUser, pass: smtpPass }
      });

      await transporter.sendMail({
        from: `"${fromName}" <${smtpUser}>`,
        to,
        replyTo: replyTo || undefined,
        subject,
        text,
        html: html || undefined
      });
      return { sent: true, port: cfg.port };
    } catch (err) {
      lastErr = err;
      console.error(`[SMTP PORT ${cfg.port} HATASI]`, err.message);
    }
  }

  return { sent: false, error: lastErr?.message || 'E-posta gönderilemedi.' };
}

async function sendNewUserEmail({ username, email, createdAt }) {
  const subject = `Yeni Üye Kaydı: ${username}`;
  const text = [
    'MüzikCanlı TR platformuna yeni bir kullanıcı kayıt oldu!',
    '',
    `Kullanıcı Adı: ${username}`,
    `E-posta: ${email}`,
    `Kayıt Tarihi: ${createdAt || new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' })}`
  ].join('\n');

  const res = await sendMailSmart({
    fromName: 'MüzikCanlı TR',
    to: ADMIN_EMAIL,
    subject,
    text
  });
  if (res.sent) {
    console.log(`[E-POSTA GÖNDERİLDİ] ${ADMIN_EMAIL} adresine yeni üye bildirimi (${username}) iletildi (port ${res.port || res.provider}).`);
  } else {
    console.error('[E-POSTA HATASI]', res.error);
  }
  return res;
}

async function sendPasswordResetEmail({ toEmail, username, newPassword }) {
  const subject = 'MüzikCanlı TR — Yeni Şifreniz';
  const text = [
    `Merhaba ${username},`,
    '',
    'Şifre sıfırlama talebiniz üzerine yeni şifreniz oluşturuldu:',
    `Yeni Şifreniz: ${newPassword}`,
    '',
    'Giriş yaptıktan sonra sağ üstteki Ayarlar bölümünden şifrenizi değiştirebilirsiniz.'
  ].join('\n');

  const res = await sendMailSmart({
    fromName: 'MüzikCanlı TR',
    to: toEmail,
    subject,
    text
  });
  if (res.sent) {
    console.log(`[ŞİFRE GÖNDERİLDİ] ${toEmail} adresine yeni şifre iletildi.`);
  } else {
    console.error('[ŞİFRE E-POSTA HATASI]', res.error);
  }
  return res;
}

async function sendSupportEmail({ fromUser, fromEmail, subject, message }) {
  const mailSubject = `[Destek Talebi] ${subject || 'İletişim'} — ${fromUser}`;
  const text = [
    `Gönderen: ${fromUser} (${fromEmail || 'Belirtilmedi'})`,
    `Konu: ${subject || 'Genel Destek'}`,
    '',
    'Mesaj:',
    message
  ].join('\n');

  const res = await sendMailSmart({
    fromName: 'MüzikCanlı TR Destek',
    to: ADMIN_EMAIL,
    replyTo: fromEmail || undefined,
    subject: mailSubject,
    text
  });
  if (!res.sent) console.error('[DESTEK E-POSTA HATASI]', res.error);
  return res;
}

async function sendAllUsersReportEmail(users = []) {
  const nowTr = new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' });
  const subject = `📋 MüzikCanlı TR — Veritabanı Tüm Hesaplar Raporu (${users.length} Hesap)`;

  const rowsText = users.length
    ? users
        .map(
          (u) =>
            `#${u.id} | @${u.username} (${u.display_name || '-'}) | ${u.email} | Rol: ${u.role} | İl: ${u.city || '-'} | IBAN: ${u.iban || '-'} | Kayıt: ${u.created_at || '-'} | Şifre: Şifreli (bcrypt)`
        )
        .join('\n')
    : 'Kayıtlı hesap bulunamadı.';

  const text = [
    `MüzikCanlı TR — Tüm Veritabanı Hesapları (${nowTr})`,
    `Toplam Kayıtlı Hesap: ${users.length}`,
    '(Güvenlik gereği kullanıcı şifreleri tek yönlü bcrypt ile şifrelidir; düz metin olarak saklanmaz. Şifre sıfırlamak için Yönetici → Veritabanı panelini kullanabilirsiniz.)',
    '',
    rowsText
  ].join('\n');

  const rowsHtml = users
    .map(
      (u) => `
      <tr>
        <td style="padding:6px 8px;border:1px solid #333;">#${u.id}</td>
        <td style="padding:6px 8px;border:1px solid #333;"><strong>@${u.username}</strong></td>
        <td style="padding:6px 8px;border:1px solid #333;">${u.display_name || '-'}</td>
        <td style="padding:6px 8px;border:1px solid #333;">${u.email || '-'}</td>
        <td style="padding:6px 8px;border:1px solid #333;">${u.role || '-'}</td>
        <td style="padding:6px 8px;border:1px solid #333;">${u.iban || '-'}</td>
        <td style="padding:6px 8px;border:1px solid #333;">${u.created_at || '-'}</td>
        <td style="padding:6px 8px;border:1px solid #333;">🔒 Şifreli (bcrypt)</td>
      </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;background:#111;color:#fff;padding:18px;border-radius:10px;">
      <h2 style="margin:0 0 8px;color:#ff4e45;">📋 MüzikCanlı TR — Veritabanı Tüm Hesaplar (${users.length})</h2>
      <p style="color:#bbb;font-size:13px;">Rapor Zamanı: ${nowTr}<br/>Not: Güvenlik nedeniyle kullanıcı şifreleri bcrypt ile tek yönlü şifrelenir; herhangi bir hesabın şifresini Yönetici → 👑 Veritabanı ekranından anında değiştirebilirsiniz.</p>
      <table style="border-collapse:collapse;width:100%;font-size:13px;background:#1b1b1b;color:#fff;">
        <thead>
          <tr style="background:#272727;">
            <th style="padding:6px 8px;border:1px solid #333;">ID</th>
            <th style="padding:6px 8px;border:1px solid #333;">Kullanıcı Adı</th>
            <th style="padding:6px 8px;border:1px solid #333;">Görünen Ad</th>
            <th style="padding:6px 8px;border:1px solid #333;">E-posta</th>
            <th style="padding:6px 8px;border:1px solid #333;">Rol</th>
            <th style="padding:6px 8px;border:1px solid #333;">IBAN</th>
            <th style="padding:6px 8px;border:1px solid #333;">Kayıt Tarihi</th>
            <th style="padding:6px 8px;border:1px solid #333;">Şifre</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>`;

  const res = await sendMailSmart({
    fromName: 'MüzikCanlı TR Rapor',
    to: ADMIN_EMAIL,
    subject,
    text,
    html
  });
  if (res.sent) {
    console.log(`[RAPOR GÖNDERİLDİ] ${ADMIN_EMAIL} adresine tüm hesaplar raporu (${users.length} hesap) iletildi.`);
  } else {
    console.error('[TÜM HESAPLAR E-POSTA HATASI]', res.error);
  }
  return res;
}

async function sendDailyNewUsersReportEmail({ dateLabel, users = [] }) {
  const subject = `📅 MüzikCanlı TR Günlük Yeni Kayıt Raporu (${dateLabel}) — ${users.length} Yeni Üye`;
  const rowsText = users.length
    ? users.map((u) => `#${u.id} | @${u.username} (${u.display_name || '-'}) | ${u.email} | Kayıt: ${u.created_at}`).join('\n')
    : 'Bu tarihte yeni üye kaydı yapılmadı.';

  const text = [
    `MüzikCanlı TR — Günlük Yeni Kayıt Raporu (${dateLabel})`,
    `Yeni Kayıt Sayısı: ${users.length}`,
    '',
    rowsText
  ].join('\n');

  const rowsHtml = users.length
    ? users
        .map(
          (u) => `
          <tr>
            <td style="padding:6px 8px;border:1px solid #333;">#${u.id}</td>
            <td style="padding:6px 8px;border:1px solid #333;"><strong>@${u.username}</strong></td>
            <td style="padding:6px 8px;border:1px solid #333;">${u.display_name || '-'}</td>
            <td style="padding:6px 8px;border:1px solid #333;">${u.email || '-'}</td>
            <td style="padding:6px 8px;border:1px solid #333;">${u.created_at || '-'}</td>
          </tr>`
        )
        .join('')
    : '<tr><td colspan="5" style="padding:10px;text-align:center;color:#aaa;">Bu tarihte yeni üye kaydı yapılmadı.</td></tr>';

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;background:#111;color:#fff;padding:18px;border-radius:10px;">
      <h2 style="margin:0 0 8px;color:#3ea6ff;">📅 Günlük Yeni Kayıt Raporu — ${dateLabel}</h2>
      <p style="color:#bbb;font-size:13px;">Günlük yeni üye sayısı: <strong>${users.length}</strong> (Her gece 00:00 TR saatinde otomatik gönderilir.)</p>
      <table style="border-collapse:collapse;width:100%;font-size:13px;background:#1b1b1b;color:#fff;">
        <thead>
          <tr style="background:#272727;">
            <th style="padding:6px 8px;border:1px solid #333;">ID</th>
            <th style="padding:6px 8px;border:1px solid #333;">Kullanıcı Adı</th>
            <th style="padding:6px 8px;border:1px solid #333;">Görünen Ad</th>
            <th style="padding:6px 8px;border:1px solid #333;">E-posta</th>
            <th style="padding:6px 8px;border:1px solid #333;">Kayıt Saati</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>`;

  const res = await sendMailSmart({
    fromName: 'MüzikCanlı TR Günlük Rapor',
    to: ADMIN_EMAIL,
    subject,
    text,
    html
  });
  if (res.sent) {
    console.log(`[GÜNLÜK RAPOR GÖNDERİLDİ] ${ADMIN_EMAIL} -> ${dateLabel} (${users.length} yeni üye).`);
  } else {
    console.error('[GÜNLÜK RAPOR E-POSTA HATASI]', res.error);
  }
  return res;
}

module.exports = {
  sendNewUserEmail,
  sendPasswordResetEmail,
  sendSupportEmail,
  sendAllUsersReportEmail,
  sendDailyNewUsersReportEmail
};
