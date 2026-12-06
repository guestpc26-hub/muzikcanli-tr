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

module.exports = { sendNewUserEmail, sendPasswordResetEmail, sendSupportEmail };
