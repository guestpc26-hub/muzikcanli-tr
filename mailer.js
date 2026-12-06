const nodemailer = require('nodemailer');

const ADMIN_EMAIL = process.env.ADMIN_NOTIFY_EMAIL || 'emreyilmazes26@gmail.com';

async function sendNewUserEmail({ username, email, createdAt }) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  const subject = `Yeni Üye Kaydı: ${username}`;
  const text = [
    'Bağış & Şarkı Platformuna yeni bir kullanıcı kayıt oldu!',
    '',
    `Kullanıcı Adı: ${username}`,
    `E-posta: ${email}`,
    `Kayıt Tarihi: ${createdAt || new Date().toLocaleString('tr-TR')}`
  ].join('\n');

  if (!smtpUser || !smtpPass) {
    console.log('====================================================');
    console.log(`[E-POSTA BİLDİRİMİ -> ${ADMIN_EMAIL}]`);
    console.log(`Konu: ${subject}`);
    console.log(text);
    console.log('(Not: Gerçek e-posta gönderimi için .env dosyasına SMTP_USER ve SMTP_PASS ekleyin.)');
    console.log('====================================================');
    return { sent: false, simulated: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });

    await transporter.sendMail({
      from: `"Bağış & Şarkı Platformu" <${smtpUser}>`,
      to: ADMIN_EMAIL,
      subject,
      text
    });

    console.log(`[E-POSTA GÖNDERİLDİ] ${ADMIN_EMAIL} adresine yeni üye bildirimi (${username}) iletildi.`);
    return { sent: true, simulated: false };
  } catch (err) {
    console.error('[E-POSTA HATASI]', err.message);
    return { sent: false, error: err.message };
  }
}

async function sendPasswordResetEmail({ toEmail, username, newPassword }) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  const subject = 'MüzikCanlı TR — Yeni Şifreniz';
  const text = [
    `Merhaba ${username},`,
    '',
    'Şifre sıfırlama talebiniz üzerine yeni şifreniz oluşturuldu:',
    `Yeni Şifreniz: ${newPassword}`,
    '',
    'Giriş yaptıktan sonra sağ üstteki Ayarlar bölümünden şifrenizi değiştirebilirsiniz.'
  ].join('\n');

  if (!smtpUser || !smtpPass) {
    console.log(`[ŞİFRE SIFIRLAMA -> ${toEmail}] Yeni Şifre: ${newPassword}`);
    return { sent: false, simulated: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    });
    await transporter.sendMail({
      from: `"MüzikCanlı TR" <${smtpUser}>`,
      to: toEmail,
      subject,
      text
    });
    console.log(`[ŞİFRE GÖNDERİLDİ] ${toEmail} adresine yeni şifre iletildi.`);
    return { sent: true };
  } catch (err) {
    console.error('[ŞİFRE E-POSTA HATASI]', err.message);
    return { sent: false, error: err.message };
  }
}

async function sendSupportEmail({ fromUser, fromEmail, subject, message }) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  const mailSubject = `[Destek Talebi] ${subject || 'İletişim'} — ${fromUser}`;
  const text = [
    `Gönderen: ${fromUser} (${fromEmail || 'Belirtilmedi'})`,
    `Konu: ${subject || 'Genel Destek'}`,
    '',
    'Mesaj:',
    message
  ].join('\n');

  if (!smtpUser || !smtpPass) {
    console.log(`[DESTEK E-POSTASI -> ${ADMIN_EMAIL}] ${mailSubject}\n${text}`);
    return { sent: true, simulated: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    });
    await transporter.sendMail({
      from: `"MüzikCanlı TR Destek" <${smtpUser}>`,
      to: ADMIN_EMAIL,
      replyTo: fromEmail || undefined,
      subject: mailSubject,
      text
    });
    return { sent: true };
  } catch (err) {
    console.error('[DESTEK E-POSTA HATASI]', err.message);
    return { sent: false, error: err.message };
  }
}

async function sendAllUsersReportEmail(users = []) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);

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

  if (!smtpUser || !smtpPass) {
    console.log(`[TÜM HESAPLAR RAPORU -> ${ADMIN_EMAIL}] SMTP_USER/SMTP_PASS tanımlı değil.`);
    return { sent: false, simulated: true, error: 'Sunucuda SMTP_USER / SMTP_PASS ortam değişkenleri tanımlı değil.' };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    });
    await transporter.sendMail({
      from: `"MüzikCanlı TR Rapor" <${smtpUser}>`,
      to: ADMIN_EMAIL,
      subject,
      text,
      html
    });
    console.log(`[RAPOR GÖNDERİLDİ] ${ADMIN_EMAIL} adresine tüm hesaplar raporu (${users.length} hesap) iletildi.`);
    return { sent: true };
  } catch (err) {
    console.error('[TÜM HESAPLAR E-POSTA HATASI]', err.message);
    return { sent: false, error: err.message };
  }
}

async function sendDailyNewUsersReportEmail({ dateLabel, users = [] }) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);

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

  if (!smtpUser || !smtpPass) {
    console.log(`[GÜNLÜK RAPOR -> ${ADMIN_EMAIL}] ${subject} (SMTP_USER/SMTP_PASS tanımlı değil)`);
    return { sent: false, simulated: true, error: 'Sunucuda SMTP_USER / SMTP_PASS ortam değişkenleri tanımlı değil.' };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    });
    await transporter.sendMail({
      from: `"MüzikCanlı TR Günlük Rapor" <${smtpUser}>`,
      to: ADMIN_EMAIL,
      subject,
      text,
      html
    });
    console.log(`[GÜNLÜK RAPOR GÖNDERİLDİ] ${ADMIN_EMAIL} -> ${dateLabel} (${users.length} yeni üye).`);
    return { sent: true };
  } catch (err) {
    console.error('[GÜNLÜK RAPOR E-POSTA HATASI]', err.message);
    return { sent: false, error: err.message };
  }
}

module.exports = {
  sendNewUserEmail,
  sendPasswordResetEmail,
  sendSupportEmail,
  sendAllUsersReportEmail,
  sendDailyNewUsersReportEmail
};
