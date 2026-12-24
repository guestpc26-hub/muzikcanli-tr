const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const http = require('http');
const crypto = require('crypto');
const dns = require('dns').promises;
const bcrypt = require('bcryptjs');
const multer = require('multer');
const yts = require('yt-search');
const { Server } = require('socket.io');
const { db, getSettings, setSetting } = require('./db');
const { sendNewUserEmail, sendPasswordResetEmail, sendSupportEmail } = require('./mailer');
const { attachOmsiMultiplayer } = require('./otobus-mp');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
attachOmsiMultiplayer(io, '/omsi-mp');

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  }
}));

// Eğer frontend dosyaları ana dizine yüklendiyse de sorunsuz sun (güvenli liste)
const ROOT_STATIC_ALLOW = new Set(['/', '/index.html', '/intro.html', '/app.js', '/style.css', '/provinces.js']);
app.use((req, res, next) => {
  if (req.method === 'GET' && ROOT_STATIC_ALLOW.has(req.path)) {
    const fname = req.path === '/' ? 'index.html' : req.path.slice(1);
    const full = path.join(__dirname, fname);
    if (fs.existsSync(full)) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
      return res.sendFile(full);
    }
  }
  next();
});

// Sunucu Medya Depolama (Kitaplık: Görsel, Video, Ses, PDF, Word, Excel, PowerPoint)
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
app.use('/uploads', express.static(uploadsDir));

const uploadStorage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadsDir),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    cb(null, `${Date.now()}_${crypto.randomBytes(6).toString('hex')}${ext}`);
  }
});
const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 200 * 1024 * 1024 } // 200 MB
});

// Kalıcı SQLite oturum deposu (sunucu yeniden başlasa bile oturum ve sohbet kopmaz!)
const sessions = {
  get(token) {
    if (!token) return null;
    const row = db.prepare('SELECT user_id FROM sessions WHERE token = ?').get(token);
    return row ? row.user_id : null;
  },
  set(token, userId) {
    db.prepare('INSERT OR REPLACE INTO sessions (token, user_id) VALUES (?, ?)').run(token, userId);
  },
  delete(token) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  }
};
const lastMessageTime = new Map(); // userId -> ms
const streamPlayback = new Map(); // streamId -> { isPlaying, positionSec, updatedAt }
const streamPolls = new Map(); // streamId -> { question, options: [{text, votes}], voters: Set }
const streamEmptySince = new Map(); // streamId -> ms (0 izleyici ve yayıncı yokken başlayan sayaç)
const passwordResetHistory = new Map(); // userId -> [timestampMs, ...] (saatte maks 2)
const rtcRejectCooldown = new Map(); // `${streamId}:${userId}` -> timestampMs (3 dk bekleme)
const topDonorLock = new Map(); // streamId -> { until: ms, donorId } (en fazla bağış atınca diğerleri 15 sn yazamaz)
const streamSoundConfig = new Map(); // streamId -> { memberMsg, guestMsg, smallDon, midDon, bigDon }

const AUTO_PROFANITY_LIST = [
  // Türkçe
  'amk', 'aq', 'amq', 'amına', 'amina', 'orospu', 'orspu', 'oç', 'oc', 'piç', 'pic',
  'sik', 'siktir', 'sikerim', 'sikeyim', 'yarrak', 'yarak', 'göt', 'got', 'ibne',
  'pezevenk', 'kahpe', 'şerefsiz', 'serefsiz', 'aptal', 'salak', 'gerizekalı', 'gerizekali',
  'puşt', 'pust', 'yavşak', 'yavsak', 'dangalak', 'hıyar', 'bok', 'hassiktir', 'sg',
  'ananı', 'anani', 'bacını', 'bacini', 'amcık', 'amcik', 'taşşak', 'tassak', 'döl', 'fahişe', 'fahise',
  // İngilizce
  'fuck', 'fucking', 'fucker', 'shit', 'bitch', 'asshole', 'bastard', 'dick', 'pussy',
  'whore', 'slut', 'cunt', 'motherfucker', 'nigger', 'faggot', 'retard', 'idiot', 'moron',
  // Almanca / Fransızca / İspanyolca / Rusça
  'scheisse', 'scheiße', 'arschloch', 'hurensohn', 'fotze', 'wichser',
  'putain', 'merde', 'salope', 'connard', 'encule',
  'puta', 'mierda', 'cabron', 'pendejo', 'gilipollas',
  'blyat', 'suka', 'cyka', 'nahui', 'pizdec', 'ebat', 'хуй', 'блять', 'сука'
];

const FALLBACK_SONGS = [
  { artist: 'Tarkan', title: 'Şımarık', videoId: 'FkKShvCWDts', duration: '3:55', artwork: 'https://i.ytimg.com/vi/FkKShvCWDts/hqdefault.jpg' },
  { artist: 'Tarkan', title: 'Kuzu Kuzu', videoId: '1A3p-0y5a5E', duration: '3:54', artwork: 'https://i.ytimg.com/vi/1A3p-0y5a5E/hqdefault.jpg' },
  { artist: 'Duman', title: 'Senden Daha Güzel', videoId: 'f2S28M02W4w', duration: '4:05', artwork: 'https://i.ytimg.com/vi/f2S28M02W4w/hqdefault.jpg' },
  { artist: 'Barış Manço', title: 'Dağlar Dağlar', videoId: 's5C5fV0X2sE', duration: '3:42', artwork: 'https://i.ytimg.com/vi/s5C5fV0X2sE/hqdefault.jpg' },
  { artist: 'Mor ve Ötesi', title: 'Bir Derdim Var', videoId: '7575k595V7w', duration: '3:36', artwork: 'https://i.ytimg.com/vi/7575k595V7w/hqdefault.jpg' },
  { artist: 'Sezen Aksu', title: 'Gülümse', videoId: 'zY5b5n5n5n5', duration: '4:30', artwork: '' }
];

function sanitizeUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    username: u.username,
    display_name: u.display_name || u.username,
    email: u.email,
    role: u.role,
    youtube_account: u.youtube_account || '',
    spotify_account: u.spotify_account || '',
    avatar_url: u.avatar_url || '',
    portal_prefs: u.portal_prefs || '',
    about_me: u.about_me || '',
    full_name: u.full_name || '',
    gender: u.gender || '',
    city: u.city || '',
    can_hide_messages: Boolean(u.can_hide_messages),
    can_timeout: Boolean(u.can_timeout),
    can_manage_polls: Boolean(u.can_manage_polls),
    can_manage_filters: Boolean(u.can_manage_filters),
    in_stream: Boolean(u.in_stream),
    muted_until: Number(u.muted_until || 0),
    stream_banned: Boolean(u.stream_banned),
    perm_banned: Boolean(u.perm_banned),
    created_at: u.created_at
  };
}

function getUserById(id) {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
}

function getAllUsersSanitized() {
  return db.prepare('SELECT * FROM users ORDER BY id ASC').all().map(sanitizeUser);
}

function getAuthUser(req) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = sessions.get(token);
  if (!userId) return null;
  return getUserById(userId);
}

function getStreamViewerCount(streamId) {
  const room = io.sockets.adapter.rooms.get(`stream:${streamId}`);
  return room ? room.size : 0;
}

function getActiveStreams() {
  const rows = db.prepare(`
    SELECT s.*, u.username as streamer_username, COALESCE(u.display_name, u.username) as streamer_display_name,
           u.youtube_account, u.spotify_account
    FROM streams s
    JOIN users u ON u.id = s.streamer_id
    WHERE s.is_active = 1
    ORDER BY s.id DESC
  `).all();

  return rows
    .map((s) => {
      const playing = db.prepare(
        "SELECT artist, title, artwork FROM song_queue WHERE stream_id = ? AND status = 'playing' ORDER BY id ASC LIMIT 1"
      ).get(s.id);
      return {
        ...s,
        viewer_count: getStreamViewerCount(s.id),
        now_playing: playing || null
      };
    })
    .sort((a, b) => b.viewer_count - a.viewer_count || b.id - a.id);
}

function getStreamById(streamId) {
  const s = db.prepare(`
    SELECT s.*, u.username as streamer_username, COALESCE(u.display_name, u.username) as streamer_display_name,
           u.youtube_account, u.spotify_account, u.avatar_url as streamer_avatar_url, u.about_me as streamer_about_me
    FROM streams s
    JOIN users u ON u.id = s.streamer_id
    WHERE s.id = ?
  `).get(streamId);
  if (!s) return null;
  return { ...s, viewer_count: getStreamViewerCount(s.id) };
}

function getQueueState(streamId) {
  const playing = db.prepare(
    "SELECT * FROM song_queue WHERE stream_id = ? AND status = 'playing' ORDER BY id ASC LIMIT 1"
  ).get(streamId) || null;
  const approved = db.prepare(
    "SELECT * FROM song_queue WHERE stream_id = ? AND status = 'approved' ORDER BY id ASC"
  ).all(streamId);
  const pending = db.prepare(
    "SELECT * FROM song_queue WHERE stream_id = ? AND status = 'pending' ORDER BY id ASC"
  ).all(streamId);
  const played = db.prepare(
    "SELECT * FROM song_queue WHERE stream_id = ? AND status = 'played' ORDER BY id DESC LIMIT 15"
  ).all(streamId);
  const rawPlayback = streamPlayback.get(streamId) || { isPlaying: true, positionSec: 0, volume: 80, updatedAt: Date.now() };
  const elapsed = rawPlayback.isPlaying ? Math.floor((Date.now() - (rawPlayback.updatedAt || Date.now())) / 1000) : 0;
  const playback = {
    ...rawPlayback,
    positionSec: Math.max(0, Number(rawPlayback.positionSec || 0) + elapsed)
  };
  return { playing, approved, pending, played, playback };
}

function getTopDonors(streamId) {
  return db.prepare(`
    SELECT username, COALESCE(display_name, username) as display_name, SUM(donation_amount) as total
    FROM messages
    WHERE stream_id = ? AND is_donation = 1 AND deleted = 0
    GROUP BY user_id
    ORDER BY total DESC
    LIMIT 5
  `).all(streamId);
}

function getPollPublic(streamId) {
  const p = streamPolls.get(streamId);
  if (!p) return null;
  return { question: p.question, options: p.options };
}

function getStreamStats(streamId) {
  const don = db.prepare('SELECT COALESCE(SUM(donation_amount), 0) as total_don FROM messages WHERE stream_id = ? AND is_donation = 1 AND deleted = 0').get(streamId);
  const msg = db.prepare('SELECT COUNT(*) as total_msg FROM messages WHERE stream_id = ? AND deleted = 0').get(streamId);
  const songs = db.prepare("SELECT COUNT(*) as total_songs FROM song_queue WHERE stream_id = ? AND status IN ('playing','played')").get(streamId);
  return {
    totalDonations: Number(don?.total_don || 0),
    totalMessages: Number(msg?.total_msg || 0),
    totalSongs: Number(songs?.total_songs || 0)
  };
}

function getStreamSettings(streamId) {
  const s = db.prepare('SELECT auto_profanity_filter, manual_blocked_words, slow_mode_seconds FROM streams WHERE id = ?').get(streamId);
  if (!s) return getSettings();
  return {
    autoProfanityFilter: s.auto_profanity_filter !== 0,
    manualBlockedWords: JSON.parse(s.manual_blocked_words || '[]'),
    slowModeSeconds: Number(s.slow_mode_seconds || 0)
  };
}

function isStreamMod(userId, streamId) {
  const row = db.prepare('SELECT 1 FROM stream_moderators WHERE stream_id = ? AND user_id = ?').get(streamId, userId);
  return Boolean(row);
}

function getStreamModIds(streamId) {
  return db.prepare('SELECT user_id FROM stream_moderators WHERE stream_id = ?').all(streamId).map((r) => r.user_id);
}

function isStreamOwner(userId, streamId) {
  const u = db.prepare('SELECT role FROM users WHERE id = ?').get(userId);
  if (u && u.role === 'streamer') return true; // Varsayılan ana hesap (yayinci) her yayında tam yetkilidir
  const s = db.prepare('SELECT streamer_id FROM streams WHERE id = ?').get(streamId);
  return Boolean(s && s.streamer_id === userId);
}

function normalizeForFilter(text) {
  return String(text || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/[0]/g, 'o')
    .replace(/[1!]/g, 'i')
    .replace(/[3]/g, 'e')
    .replace(/[4@]/g, 'a')
    .replace(/[5$]/g, 's')
    .replace(/[7]/g, 't')
    .replace(/(.)\1{2,}/g, '$1$1');
}

function containsBlockedContent(text, settings) {
  const lower = normalizeForFilter(text);
  const compact = lower.replace(/[^a-zçğıöşüа-яё]/g, '');
  const words = [];
  if (settings.autoProfanityFilter) words.push(...AUTO_PROFANITY_LIST);
  if (Array.isArray(settings.manualBlockedWords)) words.push(...settings.manualBlockedWords);

  for (const w of words) {
    const clean = normalizeForFilter(w).trim();
    if (!clean) continue;
    // Kısa kelimeler (2-3 harf) kelime sınırı ile kontrol edilir ki normal kelimeler yanlışlıkla engellenmesin
    if (clean.length <= 3) {
      const re = new RegExp(`(^|[^a-zçğıöşüа-яё])${clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-zçğıöşüа-яё]|$)`, 'i');
      if (re.test(lower)) return clean;
    } else {
      if (lower.includes(clean) || compact.includes(clean)) return clean;
    }
  }
  return null;
}

// ==================== REST API ====================

// ==================== AĞ İZLEYİCİ CLOUD RELAY ====================
const NETWATCH_SNAPSHOT_KEY = 'netwatch_snapshot_v1';
const ALLOWED_NETWATCH_ACTIONS = new Set([
  'scan',
  'access',
  'update',
  'delete',
  'send-report',
  'test-notification',
  'test-new-device',
  'dismiss-alert',
  'settings'
]);

let netwatchSnapshot = null;
let netwatchLastPushAt = null;
let netwatchLastPushMs = 0;
const netwatchCommands = [];

// Sunucu yeniden başlasa bile son bilinen Ağ İzleyici verisini SQLite settings tablosundan yükle
(function loadPersistedNetwatchSnapshot() {
  try {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(NETWATCH_SNAPSHOT_KEY);
    if (row && row.value) {
      const parsed = JSON.parse(row.value);
      if (parsed && parsed.snapshot && typeof parsed.snapshot === 'object') {
        netwatchSnapshot = parsed.snapshot;
        netwatchLastPushAt = parsed.last_push_at || null;
        netwatchLastPushMs = Number(parsed.last_push_ms || 0) || (netwatchLastPushAt ? Date.parse(netwatchLastPushAt) || 0 : 0);
      } else if (parsed && typeof parsed === 'object' && parsed.scanner) {
        netwatchSnapshot = parsed;
      }
    }
  } catch (err) {
    console.error('[NetWatch] Kayıtlı snapshot yüklenemedi:', err.message);
  }
})();

app.post('/api/netwatch/push', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const body = req.body || {};
    const snapshot = (body.snapshot && typeof body.snapshot === 'object')
      ? body.snapshot
      : (body.scanner && typeof body.scanner === 'object' ? body : null);

    if (!snapshot) {
      return res.status(400).json({ ok: false, error: 'Geçersiz snapshot verisi.' });
    }

    netwatchLastPushMs = Date.now();
    netwatchLastPushAt = new Date(netwatchLastPushMs).toISOString();
    netwatchSnapshot = snapshot;

    try {
      setSetting(
        NETWATCH_SNAPSHOT_KEY,
        JSON.stringify({
          snapshot: netwatchSnapshot,
          last_push_at: netwatchLastPushAt,
          last_push_ms: netwatchLastPushMs
        })
      );
    } catch (dbErr) {
      console.error('[NetWatch] Snapshot SQLite kayıt hatası:', dbErr.message);
    }

    const commands = netwatchCommands.splice(0, netwatchCommands.length);
    return res.json({ ok: true, commands });
  } catch (err) {
    console.error('[NetWatch] Push error:', err);
    return res.status(500).json({ ok: false, error: 'Snapshot kaydedilemedi.' });
  }
});

app.get('/api/netwatch/snapshot', (req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  const hasSnapshot = Boolean(netwatchSnapshot);
  const agentLive = Boolean(hasSnapshot && netwatchLastPushMs && (Date.now() - netwatchLastPushMs < 90000));
  return res.json({
    ok: true,
    has_snapshot: hasSnapshot,
    last_push_at: netwatchLastPushAt,
    agent_live: agentLive,
    snapshot: hasSnapshot ? netwatchSnapshot : null
  });
});

app.post('/api/netwatch/command', (req, res) => {
  try {
    const { action, payload } = req.body || {};
    const cleanAction = String(action || '').trim();
    if (!cleanAction || !ALLOWED_NETWATCH_ACTIONS.has(cleanAction)) {
      return res.status(400).json({ ok: false, error: 'Geçersiz komut.' });
    }

    const cmd = {
      id: crypto.randomBytes(6).toString('hex'),
      action: cleanAction,
      payload: payload && typeof payload === 'object' ? payload : {},
      createdAt: new Date().toISOString()
    };
    netwatchCommands.push(cmd);
    if (netwatchCommands.length > 30) {
      netwatchCommands.splice(0, netwatchCommands.length - 30);
    }

    return res.json({
      ok: true,
      queued: true,
      message: 'Komut kuyruğa alındı (yerel ajan birkaç saniye içinde uygulayacak).'
    });
  } catch (err) {
    console.error('[NetWatch] Command error:', err);
    return res.status(500).json({ ok: false, error: 'Komut kuyruğa alınamadı.' });
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { username, displayName, email, password } = req.body || {};
    const rawUser = String(username || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPass = String(password || '');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({ error: 'Lütfen geçerli bir e-posta adresi girin.' });
    }
    if (cleanPass.length < 4) {
      return res.status(400).json({ error: 'Şifre en az 4 karakter olmalıdır.' });
    }
    if (rawUser.length > 24) {
      return res.status(400).json({ error: 'Kullanıcı adı en fazla 24 karakter olmalıdır.' });
    }

    const reservedAdminNames = ['yonetici', 'yönetici', 'admin', 'kurucu', 'moderator', 'moderatör', 'yayinci', 'yayıncı', 'sistem', 'bot'];
    const filterOpts = { autoProfanityFilter: true, manualBlockedWords: [] };

    let cleanUser = rawUser;
    let isAutoUsername = false;
    if (cleanUser.length < 3) {
      isAutoUsername = true;
      let base = cleanEmail
        .split('@')[0]
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, '_')
        .replace(/_+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 18);
      if (base.length < 3) {
        base = (`uye_${base || crypto.randomBytes(2).toString('hex')}`).slice(0, 18);
      }
      if (reservedAdminNames.some((r) => base.toLocaleLowerCase('tr-TR').includes(r))) {
        base = `uye_${crypto.randomBytes(3).toString('hex')}`;
      }
      let candidate = base;
      while (db.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?)').get(candidate)) {
        const suffix = crypto.randomBytes(2).toString('hex');
        candidate = `${base.slice(0, 19)}_${suffix}`;
      }
      cleanUser = candidate;
    }

    const cleanDisplay = String(displayName || '').trim() || cleanUser;

    // Küfür / hakaret ve yasaklı yönetici isimleriyle kayıt engeli
    const lowUser = cleanUser.toLocaleLowerCase('tr-TR');
    const lowDisp = cleanDisplay.toLocaleLowerCase('tr-TR');
    if (!isAutoUsername && reservedAdminNames.some((r) => lowUser.includes(r) || lowDisp.includes(r))) {
      return res.status(400).json({ error: 'Bu kullanıcı adı veya görünen ad yöneticiye özeldir, kullanılamaz.' });
    }
    if (
      containsBlockedContent(cleanUser, filterOpts) ||
      containsBlockedContent(cleanDisplay, filterOpts) ||
      containsBlockedContent(cleanEmail.split('@')[0], filterOpts)
    ) {
      return res.status(400).json({ error: 'Kullanıcı adı, görünen ad veya e-posta küfür/uygunsuz ifade içeremez.' });
    }

    const exists = db.prepare(
      'SELECT id, username, email FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?)'
    ).get(cleanUser, cleanEmail);
    if (exists) {
      if (exists.email && exists.email.toLowerCase() === cleanEmail.toLowerCase()) {
        return res.status(409).json({ error: 'Bu e-posta adresi zaten kayıtlı. Giriş Yap sekmesinden oturum açabilirsiniz.' });
      }
      return res.status(409).json({ error: 'Bu kullanıcı adı zaten kayıtlı. Lütfen başka bir kullanıcı adı seçin.' });
    }

    const hash = bcrypt.hashSync(cleanPass, 10);
    const result = db.prepare(
      "INSERT INTO users (username, display_name, email, password_hash, role) VALUES (?, ?, ?, ?, 'viewer')"
    ).run(cleanUser, cleanDisplay, cleanEmail, hash);

    const newUser = getUserById(result.lastInsertRowid);

    sendNewUserEmail({
      username: newUser.username,
      email: newUser.email,
      createdAt: newUser.created_at
    }).catch(() => {});

    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, newUser.id);
    io.emit('users:update', getAllUsersSanitized());

    return res.json({ token, user: sanitizeUser(newUser) });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Kayıt sırasında bir hata oluştu.' });
  }
});

app.post('/api/login', (req, res) => {
  try {
    const { identifier, email, username, password } = req.body || {};
    const cleanId = String(identifier || email || username || '').trim();
    const cleanPass = String(password || '');

    if (!cleanId || !cleanPass) {
      return res.status(400).json({ error: 'Lütfen e-posta/kullanıcı adı ve şifre girin.' });
    }

    const user = db.prepare(
      'SELECT * FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?)'
    ).get(cleanId, cleanId);

    if (!user) return res.status(401).json({ error: 'Üye kaydı bulunamadı. Lütfen önce üye olun.' });
    if (!bcrypt.compareSync(cleanPass, user.password_hash)) {
      return res.status(401).json({ error: 'Şifre hatalı.' });
    }
    if (user.perm_banned) return res.status(403).json({ error: 'Bu hesap kalıcı olarak engellenmiştir.' });

    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, user.id);
    return res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ error: 'Giriş sırasında bir hata oluştu.' });
  }
});

app.post('/api/forgot-password', async (req, res) => {
  try {
    const cleanInput = String(req.body?.email || '').trim().toLowerCase();
    if (!cleanInput) {
      return res.status(400).json({ error: 'Lütfen kayıtlı e-posta adresinizi veya kullanıcı adınızı girin.' });
    }
    const user = db.prepare('SELECT * FROM users WHERE LOWER(email) = ? OR LOWER(username) = ?').get(cleanInput, cleanInput);
    if (!user || user.role === 'guest') {
      return res.status(404).json({ error: 'Bu e-posta veya kullanıcı adına kayıtlı bir üye bulunamadı.' });
    }

    // Saatte en fazla 2 kez şifre sıfırlama limiti
    const now = Date.now();
    const oneHourAgo = now - 60 * 60 * 1000;
    const recent = (passwordResetHistory.get(user.id) || []).filter((t) => t > oneHourAgo);
    if (recent.length >= 2) {
      const waitMin = Math.ceil((recent[0] + 60 * 60 * 1000 - now) / 60000);
      return res.status(429).json({ error: `Saatte en fazla 2 kez şifre sıfırlayabilirsiniz. Lütfen ${waitMin} dakika sonra tekrar deneyin.` });
    }

    const newPassword = crypto.randomBytes(4).toString('hex'); // 8 haneli yeni şifre
    const hash = bcrypt.hashSync(newPassword, 10);
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, user.id);

    const mailRes = await sendPasswordResetEmail({
      toEmail: user.email,
      username: user.username,
      newPassword
    });
    if (!mailRes.sent) {
      return res.status(500).json({ error: 'E-posta gönderilemedi, lütfen daha sonra tekrar deneyin.' });
    }
    recent.push(now);
    passwordResetHistory.set(user.id, recent);
    return res.json({ ok: true, message: 'Yeni şifreniz e-posta adresinize gönderildi.' });
  } catch (err) {
    return res.status(500).json({ error: 'Şifre sıfırlama sırasında bir hata oluştu.' });
  }
});

app.post('/api/guest', (req, res) => {
  try {
    const num = Math.floor(1000 + Math.random() * 9000);
    const guestName = `Misafir_${num}`;
    const guestEmail = `misafir_${num}_${Date.now()}@guest.local`;
    const hash = bcrypt.hashSync(crypto.randomBytes(12).toString('hex'), 6);
    const result = db.prepare(
      "INSERT INTO users (username, display_name, email, password_hash, role) VALUES (?, ?, ?, ?, 'guest')"
    ).run(guestName, guestName, guestEmail, hash);

    const guestUser = getUserById(result.lastInsertRowid);
    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, guestUser.id);
    return res.json({ token, user: sanitizeUser(guestUser) });
  } catch (err) {
    return res.status(500).json({ error: 'Misafir girişi başlatılamadı.' });
  }
});

app.get('/api/auth/config', (req, res) => {
  return res.json({
    googleClientId: (process.env.GOOGLE_CLIENT_ID || '').trim()
  });
});

app.post('/api/auth/google', async (req, res) => {
  try {
    const expectedClientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
    if (!expectedClientId) {
      return res.status(503).json({
        error: 'Google ile giriş sunucuda henüz yapılandırılmadı (GOOGLE_CLIENT_ID eksik).'
      });
    }

    const credential = req.body?.credential;
    if (!credential || typeof credential !== 'string' || !credential.trim()) {
      return res.status(400).json({ error: 'Google kimlik doğrulama jetonu (credential) eksik.' });
    }

    const tokenRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential.trim())}`
    );
    if (!tokenRes.ok) {
      return res.status(401).json({ error: 'Google kimlik doğrulaması geçersiz veya süresi dolmuş.' });
    }

    const payload = await tokenRes.json();
    const emailVerified = payload.email_verified === 'true' || payload.email_verified === true;
    if (payload.aud !== expectedClientId || !payload.email || !emailVerified) {
      return res.status(401).json({ error: 'Google hesap doğrulaması başarısız oldu.' });
    }

    const googleSub = String(payload.sub || '').trim();
    const googleEmail = String(payload.email).trim().toLowerCase();
    const googleName = String(payload.name || '').trim();
    const googlePicture = String(payload.picture || '').trim();

    let user = googleSub
      ? db.prepare('SELECT * FROM users WHERE google_id = ? OR LOWER(email) = LOWER(?)').get(googleSub, googleEmail)
      : db.prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?)').get(googleEmail);

    if (user) {
      if (user.perm_banned) {
        return res.status(403).json({ error: 'Bu hesap kalıcı olarak engellenmiştir.' });
      }
      const nextGoogleId = user.google_id || googleSub;
      const nextAvatar = user.avatar_url || googlePicture;
      if (nextGoogleId !== (user.google_id || '') || nextAvatar !== (user.avatar_url || '')) {
        db.prepare('UPDATE users SET google_id = ?, avatar_url = ? WHERE id = ?').run(
          nextGoogleId,
          nextAvatar,
          user.id
        );
        user = getUserById(user.id);
      }
    } else {
      let base = (googleName || googleEmail.split('@')[0] || 'kullanici')
        .toLowerCase()
        .replace(/[^a-z0-9_.-]/g, '')
        .slice(0, 18);
      if (base.length < 3) base = `uye_${base || 'user'}`;

      let username = base;
      while (db.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?)').get(username)) {
        const suffix = crypto.randomBytes(2).toString('hex');
        username = `${base.slice(0, 19)}_${suffix}`;
      }

      const displayName = googleName || username;
      const unusableHash = bcrypt.hashSync(crypto.randomBytes(24).toString('hex'), 10);
      const result = db.prepare(
        "INSERT INTO users (username, display_name, email, password_hash, role, avatar_url, google_id) VALUES (?, ?, ?, ?, 'listener', ?, ?)"
      ).run(username, displayName, googleEmail, unusableHash, googlePicture, googleSub);

      user = getUserById(result.lastInsertRowid);
      io.emit('users:update', getAllUsersSanitized());
    }

    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, user.id);
    return res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    console.error('Google auth error:', err);
    return res.status(500).json({ error: 'Google ile giriş sırasında bir hata oluştu.' });
  }
});

app.get('/api/me', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  if (user.perm_banned) return res.status(403).json({ error: 'Kalıcı olarak engellendiniz.' });
  return res.json({ user: sanitizeUser(user) });
});

app.get('/api/me/portal-prefs', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  if (user.perm_banned) return res.status(403).json({ error: 'Kalıcı olarak engellendiniz.' });
  const raw = user.portal_prefs || '';
  let prefs = null;
  if (raw) {
    try { prefs = JSON.parse(raw); } catch (_) { prefs = null; }
  }
  return res.json({ portal_prefs: raw, prefs });
});

app.put('/api/me/portal-prefs', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  if (user.perm_banned) return res.status(403).json({ error: 'Kalıcı olarak engellendiniz.' });

  const body = req.body;
  let raw = '';
  if (body === null || body === undefined) {
    raw = '';
  } else if (typeof body === 'string') {
    raw = body.trim();
  } else if (typeof body === 'object') {
    const val = Object.prototype.hasOwnProperty.call(body, 'portal_prefs')
      ? body.portal_prefs
      : (Object.prototype.hasOwnProperty.call(body, 'prefs') ? body.prefs : body);
    if (val === null || val === undefined || val === '') {
      raw = '';
    } else if (typeof val === 'string') {
      raw = val.trim();
    } else {
      raw = JSON.stringify(val);
    }
  }

  if (raw.length > 32768) {
    return res.status(400).json({ error: 'Portal ayarları çok büyük.' });
  }
  if (raw) {
    try {
      JSON.parse(raw);
    } catch (_) {
      return res.status(400).json({ error: 'Geçersiz JSON formatı.' });
    }
  }

  db.prepare('UPDATE users SET portal_prefs = ? WHERE id = ?').run(raw, user.id);
  let prefs = null;
  if (raw) {
    try { prefs = JSON.parse(raw); } catch (_) { prefs = null; }
  }
  return res.json({ ok: true, portal_prefs: raw, prefs });
});

// Kullanıcı Ayarları (Görünen Ad, Kullanıcı Adı, Şifre)
app.post('/api/user/settings', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });

  const { displayName, username, aboutMe, fullName, gender, city, currentPassword, newPassword } = req.body || {};
  const cleanDisplay = String(displayName || user.display_name || user.username).trim();
  const cleanUsername = String(username || user.username).trim();
  const cleanAbout = aboutMe !== undefined ? String(aboutMe).trim().slice(0, 300) : (user.about_me || '');
  const cleanFullName = fullName !== undefined ? String(fullName).trim().slice(0, 80) : (user.full_name || '');
  const cleanGender = gender !== undefined ? String(gender).trim().slice(0, 24) : (user.gender || '');
  const cleanCity = city !== undefined ? String(city).trim().slice(0, 40) : (user.city || '');

  if (cleanUsername.length < 3 || cleanUsername.length > 24) {
    return res.status(400).json({ error: 'Kullanıcı adı 3 ile 24 karakter arasında olmalıdır.' });
  }
  if (user.role !== 'streamer') {
    const filterOpts = { autoProfanityFilter: true, manualBlockedWords: [] };
    if (
      containsBlockedContent(cleanUsername, filterOpts) ||
      containsBlockedContent(cleanDisplay, filterOpts) ||
      containsBlockedContent(cleanFullName, filterOpts)
    ) {
      return res.status(400).json({ error: 'Profil bilgilerinde küfür/uygunsuz ifade kullanılamaz.' });
    }
  }
  if (cleanUsername !== user.username) {
    const exists = db.prepare('SELECT id FROM users WHERE username = ? AND id != ?').get(cleanUsername, user.id);
    if (exists) return res.status(409).json({ error: 'Bu kullanıcı adı zaten kullanılıyor.' });
  }

  let newHash = user.password_hash;
  if (newPassword) {
    if (!currentPassword || !bcrypt.compareSync(String(currentPassword), user.password_hash)) {
      return res.status(400).json({ error: 'Mevcut şifreniz hatalı.' });
    }
    if (String(newPassword).length < 4) {
      return res.status(400).json({ error: 'Yeni şifre en az 4 karakter olmalıdır.' });
    }
    newHash = bcrypt.hashSync(String(newPassword), 10);
  }

  db.prepare('UPDATE users SET display_name = ?, username = ?, about_me = ?, full_name = ?, gender = ?, city = ?, password_hash = ? WHERE id = ?').run(
    cleanDisplay, cleanUsername, cleanAbout, cleanFullName, cleanGender, cleanCity, newHash, user.id
  );
  const updated = sanitizeUser(getUserById(user.id));
  io.emit('users:update', getAllUsersSanitized());
  return res.json({ user: updated });
});

// Profil Fotoğrafı Yükleme (Her Kullanıcı Kendi Resmini Ekleyebilir)
app.post('/api/user/avatar', upload.single('avatar'), (req, res) => {
  const user = getAuthUser(req);
  if (!user || user.role === 'guest') return res.status(401).json({ error: 'Üye girişi gereklidir.' });
  if (!req.file) return res.status(400).json({ error: 'Fotoğraf seçilmedi.' });

  const url = `/uploads/${req.file.filename}`;
  db.prepare('UPDATE users SET avatar_url = ? WHERE id = ?').run(url, user.id);
  const updated = sanitizeUser(getUserById(user.id));
  io.emit('users:update', getAllUsersSanitized());
  return res.json({ user: updated, avatar_url: url });
});

// Yayıncı Hesap Bağlantıları (YouTube & Spotify)
app.post('/api/user/connections', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });

  const youtube = String(req.body?.youtube_account || '').trim();
  const spotify = String(req.body?.spotify_account || '').trim();
  db.prepare('UPDATE users SET youtube_account = ?, spotify_account = ? WHERE id = ?').run(
    youtube, spotify, user.id
  );
  const updated = sanitizeUser(getUserById(user.id));
  io.emit('streams:list', getActiveStreams());
  return res.json({ user: updated });
});

// ==================== ARKADAŞLIK & AKTİF KULLANICILAR API ====================
function getFriendIds(userId) {
  const rows = db.prepare(`
    SELECT requester_id, addressee_id FROM friendships
    WHERE status = 'accepted' AND (requester_id = ? OR addressee_id = ?)
  `).all(userId, userId);
  return rows.map((r) => (r.requester_id === userId ? r.addressee_id : r.requester_id));
}

function getOnlineUserIds() {
  const set = new Set();
  for (const [, s] of io.sockets.sockets) {
    if (s.userId) set.add(s.userId);
  }
  return [...set];
}

app.get('/api/friends', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });

  const friendIds = getFriendIds(user.id);
  const friends = friendIds.length
    ? db.prepare(`SELECT * FROM users WHERE id IN (${friendIds.map(() => '?').join(',')})`).all(...friendIds).map(sanitizeUser)
    : [];

  const incoming = db.prepare(`
    SELECT f.id as request_id, u.*
    FROM friendships f
    JOIN users u ON u.id = f.requester_id
    WHERE f.addressee_id = ? AND f.status = 'pending'
    ORDER BY f.id DESC
  `).all(user.id).map((r) => ({ request_id: r.request_id, user: sanitizeUser(r) }));

  const onlineIds = getOnlineUserIds().filter((id) => id !== user.id);
  const onlineUsers = onlineIds.length
    ? db.prepare(`SELECT * FROM users WHERE id IN (${onlineIds.map(() => '?').join(',')}) AND role != 'bot'`).all(...onlineIds).map(sanitizeUser)
    : [];

  return res.json({ friends, incoming, onlineUsers });
});

app.get('/api/users/search', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const q = String(req.query.q || '').trim().toLowerCase();
  if (!q) return res.json({ users: [] });
  const rows = db.prepare(`
    SELECT * FROM users
    WHERE id != ? AND role != 'bot' AND role != 'guest'
      AND (LOWER(username) LIKE ? OR LOWER(COALESCE(display_name,'')) LIKE ? OR LOWER(COALESCE(full_name,'')) LIKE ?)
    LIMIT 15
  `).all(user.id, `%${q}%`, `%${q}%`, `%${q}%`).map(sanitizeUser);
  return res.json({ users: rows });
});

app.get('/api/users/:id/mutual', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const targetId = Number(req.params.id);
  const myFriends = new Set(getFriendIds(user.id));
  const theirFriends = getFriendIds(targetId);
  const mutualIds = theirFriends.filter((id) => myFriends.has(id));
  const mutuals = mutualIds.length
    ? db.prepare(`SELECT * FROM users WHERE id IN (${mutualIds.map(() => '?').join(',')})`).all(...mutualIds).map(sanitizeUser)
    : [];
  return res.json({ mutuals });
});

app.post('/api/friends/request', (req, res) => {
  const user = getAuthUser(req);
  if (!user || user.role === 'guest') return res.status(401).json({ error: 'Üye girişi gereklidir.' });
  const targetId = Number(req.body?.targetUserId);
  if (!targetId || targetId === user.id) return res.status(400).json({ error: 'Geçersiz kullanıcı.' });

  const exists = db.prepare(`
    SELECT * FROM friendships
    WHERE (requester_id = ? AND addressee_id = ?) OR (requester_id = ? AND addressee_id = ?)
  `).get(user.id, targetId, targetId, user.id);

  if (exists) {
    if (exists.status === 'accepted') return res.status(400).json({ error: 'Zaten arkadaşsınız.' });
    return res.status(400).json({ error: 'Zaten bekleyen bir arkadaşlık isteği var.' });
  }

  db.prepare("INSERT INTO friendships (requester_id, addressee_id, status) VALUES (?, ?, 'pending')").run(user.id, targetId);
  emitToUser(targetId, 'system:toast', { text: `👥 ${user.display_name || user.username} size arkadaşlık isteği gönderdi!` });
  return res.json({ ok: true });
});

app.post('/api/friends/respond', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const { requestId, accept } = req.body || {};
  const row = db.prepare('SELECT * FROM friendships WHERE id = ? AND addressee_id = ?').get(Number(requestId), user.id);
  if (!row) return res.status(404).json({ error: 'İstek bulunamadı.' });

  if (accept) {
    db.prepare("UPDATE friendships SET status = 'accepted' WHERE id = ?").run(row.id);
    emitToUser(row.requester_id, 'system:toast', { text: `✅ ${user.display_name || user.username} arkadaşlık isteğinizi kabul etti!` });
  } else {
    db.prepare('DELETE FROM friendships WHERE id = ?').run(row.id);
  }
  return res.json({ ok: true });
});

app.delete('/api/friends/:targetUserId', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const targetId = Number(req.params.targetUserId);
  db.prepare(`
    DELETE FROM friendships
    WHERE (requester_id = ? AND addressee_id = ?) OR (requester_id = ? AND addressee_id = ?)
  `).run(user.id, targetId, targetId, user.id);
  return res.json({ ok: true });
});

// ==================== TAKİP ETME, ÖZEL MESAJ (DM) & YAYIN KAYITLARI ====================
app.post('/api/follow/toggle', (req, res) => {
  const user = getAuthUser(req);
  if (!user || user.role === 'guest') return res.status(401).json({ error: 'Takip etmek için üye girişi yapmalısınız.' });
  const targetId = Number(req.body?.targetUserId);
  if (!targetId || targetId === user.id) return res.status(400).json({ error: 'Geçersiz kullanıcı.' });

  const exists = db.prepare('SELECT 1 FROM follows WHERE follower_id = ? AND following_id = ?').get(user.id, targetId);
  if (exists) {
    db.prepare('DELETE FROM follows WHERE follower_id = ? AND following_id = ?').run(user.id, targetId);
  } else {
    db.prepare('INSERT INTO follows (follower_id, following_id) VALUES (?, ?)').run(user.id, targetId);
    emitToUser(targetId, 'system:toast', { text: `⭐ @${user.username} sizi takip etmeye başladı!` });
  }
  const count = db.prepare('SELECT COUNT(*) as c FROM follows WHERE following_id = ?').get(targetId)?.c || 0;
  return res.json({ ok: true, following: !exists, count });
});

app.get('/api/dm/:friendId', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const fId = Number(req.params.friendId);
  const rows = db.prepare(`
    SELECT dm.*, u.username as sender_username
    FROM direct_messages dm
    JOIN users u ON u.id = dm.sender_id
    WHERE (dm.sender_id = ? AND dm.receiver_id = ?) OR (dm.sender_id = ? AND dm.receiver_id = ?)
    ORDER BY dm.id ASC LIMIT 100
  `).all(user.id, fId, fId, user.id);
  return res.json({ messages: rows });
});

app.get('/api/recordings', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const rows = db.prepare('SELECT * FROM stream_recordings WHERE user_id = ? ORDER BY id DESC LIMIT 3').all(user.id);
  return res.json({ recordings: rows });
});

app.post('/api/recordings', upload.single('recording'), (req, res) => {
  const user = getAuthUser(req);
  if (!user || user.role === 'guest') return res.status(401).json({ error: 'Üye girişi gereklidir.' });
  if (!req.file) return res.status(400).json({ error: 'Kayıt dosyası alınamadı.' });

  const title = String(req.body?.title || 'Yayın Kaydı').trim().slice(0, 80);
  const url = `/uploads/${req.file.filename}`;
  db.prepare('INSERT INTO stream_recordings (user_id, title, stored_name, url) VALUES (?, ?, ?, ?)').run(
    user.id, title, req.file.filename, url
  );

  // Sadece son 3 yayını sakla, eskileri sil
  const allRecs = db.prepare('SELECT * FROM stream_recordings WHERE user_id = ? ORDER BY id DESC').all(user.id);
  for (const old of allRecs.slice(3)) {
    try { fs.unlinkSync(path.join(uploadsDir, old.stored_name)); } catch (_) {}
    db.prepare('DELETE FROM stream_recordings WHERE id = ?').run(old.id);
  }
  return res.json({ ok: true, recordings: allRecs.slice(0, 3) });
});

// ==================== DESTEK API (Yapay Zeka & E-posta) ====================
app.post('/api/support/ai', async (req, res) => {
  const user = getAuthUser(req);
  const question = String(req.body?.question || '').trim();
  if (!question) return res.status(400).json({ error: 'Lütfen bir soru yazın.' });
  const reply = await generateBotReply({
    username: user?.username || 'Ziyaretçi',
    content: question,
    isDonation: false,
    amount: 0
  });
  return res.json({ reply });
});

app.post('/api/support/email', async (req, res) => {
  const user = getAuthUser(req);
  const subject = String(req.body?.subject || '').trim().slice(0, 100);
  const message = String(req.body?.message || '').trim().slice(0, 1500);
  const email = String(req.body?.email || user?.email || '').trim();
  if (!message) return res.status(400).json({ error: 'Lütfen mesajınızı yazın.' });
  const r = await sendSupportEmail({
    fromUser: user?.username || 'Ziyaretçi',
    fromEmail: email,
    subject,
    message
  });
  if (!r.sent) return res.status(500).json({ error: 'E-posta gönderilemedi.' });
  return res.json({ ok: true });
});

// Aktif Yayınlar Listesi
app.get('/api/streams', (req, res) => {
  return res.json({ streams: getActiveStreams() });
});

// Yeni Yayın Aç
app.post('/api/streams', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  if (user.role === 'guest') return res.status(403).json({ error: 'Misafir kullanıcılar yayın açamaz. Yayın açmak için üye olun.' });
  if (user.perm_banned) return res.status(403).json({ error: 'Kalıcı olarak engellendiniz.' });

  const title = String(req.body?.title || '').trim() || `${user.display_name || user.username} Canlı Müzik Yayını`;
  const description = String(req.body?.description || '').trim() || 'Bağış yap, istediğin şarkının tam versiyonunu çaldır!';
  const themeType = String(req.body?.themeType || 'classic');
  const themeValue = String(req.body?.themeValue || 'dark');
  const quality = String(req.body?.quality || 'default');
  const delaySeconds = Math.max(3, Math.min(10, Math.floor(Number(req.body?.delaySeconds) || 3)));

  // Kullanıcının önceki açık yayını varsa kapat
  db.prepare('UPDATE streams SET is_active = 0 WHERE streamer_id = ?').run(user.id);

  const info = db.prepare(`
    INSERT INTO streams (streamer_id, title, description, theme_type, theme_value, quality, delay_seconds, slow_mode_seconds, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, 3, 1)
  `).run(user.id, title, description, themeType, themeValue, quality, delaySeconds);

  const streamId = Number(info.lastInsertRowid);
  streamPlayback.set(streamId, { isPlaying: true, positionSec: 0, updatedAt: Date.now() });

  const stream = getStreamById(streamId);
  io.emit('streams:list', getActiveStreams());

  // Yayın açıldığında tüm arkadaşlara ve takipçilere anında bildirim gönder
  const friendIds = getFriendIds(user.id);
  const followerIds = db.prepare('SELECT follower_id FROM follows WHERE following_id = ?').all(user.id).map((r) => r.follower_id);
  const notifyIds = new Set([...friendIds, ...followerIds]);
  for (const uid of notifyIds) {
    emitToUser(uid, 'stream:live_notify', {
      streamId,
      title: stream.title,
      streamerName: user.username
    });
  }

  return res.json({ stream });
});

// Yayını Sonlandır (Yayın sahibi VEYA varsayılan ana yönetici hesabı kapatabilir — 3 saniye geri sayım)
app.post('/api/streams/:id/end', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const streamId = Number(req.params.id);
  if (streamId === BOT_STREAM_ID) return res.status(403).json({ error: 'Bot tanıtım kanalı kapatılamaz.' });
  if (!isStreamOwner(user.id, streamId) && user.role !== 'streamer') return res.status(403).json({ error: 'Yetkisiz.' });

  io.to(`stream:${streamId}`).emit('stream:ending_countdown', { streamId, seconds: 3 });
  setTimeout(() => {
    db.prepare('UPDATE streams SET is_active = 0 WHERE id = ?').run(streamId);
    io.to(`stream:${streamId}`).emit('stream:ended', { streamId });
    io.emit('streams:list', getActiveStreams());
  }, 3000);

  return res.json({ ok: true, countdown: 3 });
});

// Kitaplık (Sunucu Depolama) API
app.get('/api/library', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const streamId = Number(req.query.streamId || 0);
  const items = user.role === 'streamer'
    ? db.prepare("SELECT * FROM library_items WHERE COALESCE(status,'approved') = 'approved' ORDER BY id DESC").all()
    : db.prepare("SELECT * FROM library_items WHERE user_id = ? AND COALESCE(status,'approved') = 'approved' ORDER BY id DESC").all(user.id);
  const pending = streamId
    ? db.prepare("SELECT * FROM library_items WHERE stream_id = ? AND status = 'pending' ORDER BY id DESC").all(streamId)
    : [];
  return res.json({ items, pending });
});

app.post('/api/library/submit', upload.single('file'), (req, res) => {
  const user = getAuthUser(req);
  if (!user || user.role === 'guest') return res.status(401).json({ error: 'Dosya göndermek için üye girişi gereklidir.' });
  if (!req.file) return res.status(400).json({ error: 'Dosya seçilmedi.' });
  const streamId = Number(req.body?.streamId || 0);
  const st = db.prepare('SELECT streamer_id FROM streams WHERE id = ?').get(streamId);
  if (!st) return res.status(404).json({ error: 'Aktif yayın bulunamadı.' });

  const originalName = Buffer.from(req.file.originalname, 'latin1').toString('utf8');
  const url = `/uploads/${req.file.filename}`;
  const info = db.prepare(`
    INSERT INTO library_items (user_id, stream_id, sender_name, original_name, stored_name, mime_type, file_size, url, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
  `).run(st.streamer_id, streamId, user.username, originalName, req.file.filename, req.file.mimetype || '', req.file.size || 0, url);

  emitToUser(st.streamer_id, 'library:incoming', {
    sender: user.username,
    originalName
  });
  return res.json({ ok: true, id: info.lastInsertRowid });
});

app.post('/api/library/:id/decide', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const item = db.prepare('SELECT * FROM library_items WHERE id = ?').get(Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Dosya bulunamadı.' });
  if (item.user_id !== user.id && user.role !== 'streamer') return res.status(403).json({ error: 'Yetkisiz.' });

  if (req.body?.approve) {
    db.prepare("UPDATE library_items SET status = 'approved' WHERE id = ?").run(item.id);
  } else {
    try { fs.unlinkSync(path.join(uploadsDir, item.stored_name)); } catch (_) {}
    db.prepare('DELETE FROM library_items WHERE id = ?').run(item.id);
  }
  return res.json({ ok: true });
});

app.post('/api/library/upload', upload.single('file'), (req, res) => {
  const user = getAuthUser(req);
  if (!user || user.role === 'guest') return res.status(401).json({ error: 'Yükleme için üye girişi gereklidir.' });
  if (!req.file) return res.status(400).json({ error: 'Dosya seçilmedi.' });

  const originalName = Buffer.from(req.file.originalname, 'latin1').toString('utf8');
  const url = `/uploads/${req.file.filename}`;
  const info = db.prepare(`
    INSERT INTO library_items (user_id, original_name, stored_name, mime_type, file_size, url)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(user.id, originalName, req.file.filename, req.file.mimetype || '', req.file.size || 0, url);

  const item = db.prepare('SELECT * FROM library_items WHERE id = ?').get(info.lastInsertRowid);
  return res.json({ item });
});

app.delete('/api/library/:id', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const item = db.prepare('SELECT * FROM library_items WHERE id = ?').get(Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Dosya bulunamadı.' });
  if (item.user_id !== user.id && user.role !== 'streamer') return res.status(403).json({ error: 'Yetkisiz.' });

  try { fs.unlinkSync(path.join(uploadsDir, item.stored_name)); } catch (_) {}
  db.prepare('DELETE FROM library_items WHERE id = ?').run(item.id);
  return res.json({ ok: true });
});

// Tam Versiyon Şarkı Arama (YouTube via yt-search)
app.get('/api/songs/search', async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.json({ results: FALLBACK_SONGS });

  try {
    const r = await yts(q);
    const videos = (r.videos || []).slice(0, 10).map((v) => ({
      artist: v.author?.name || 'YouTube',
      title: v.title || q,
      videoId: v.videoId,
      duration: v.timestamp || '',
      artwork: v.thumbnail || ''
    }));
    if (videos.length > 0) return res.json({ results: videos });
  } catch (err) {
    console.warn('yt-search fallback:', err.message);
  }

  const lower = q.toLocaleLowerCase('tr-TR');
  const filtered = FALLBACK_SONGS.filter(
    (s) => s.artist.toLocaleLowerCase('tr-TR').includes(lower) || s.title.toLocaleLowerCase('tr-TR').includes(lower)
  );
  return res.json({ results: filtered.length ? filtered : FALLBACK_SONGS });
});

// ==================== SOCKET.IO ====================

io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  const userId = sessions.get(token);
  if (!userId) return next(new Error('Oturum geçersiz'));
  const user = getUserById(userId);
  if (!user) return next(new Error('Kullanıcı bulunamadı'));
  if (user.perm_banned) return next(new Error('Kalıcı olarak engellendiniz'));
  socket.userId = user.id;
  socket.streamId = null;
  next();
});

function emitToUser(userId, event, payload) {
  for (const [, s] of io.sockets.sockets) {
    if (s.userId === userId) s.emit(event, payload);
  }
}

function disconnectUserFromStream(userId, reason) {
  for (const [, s] of io.sockets.sockets) {
    if (s.userId === userId) {
      s.emit('user:kicked', { reason });
    }
  }
}

io.on('connection', (socket) => {
  socket.emit('streams:list', getActiveStreams());

  // Yayına Katıl
  socket.on('stream:join', ({ streamId }, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const user = getUserById(socket.userId);
    const sId = Number(streamId);
    const stream = getStreamById(sId);
    if (!stream || !stream.is_active) return respond({ error: 'Bu yayın aktif değil.' });
    if (user.stream_banned && stream.streamer_id !== user.id) {
      return respond({ error: 'Bu yayın boyunca engellendiniz.' });
    }

    if (socket.streamId) socket.leave(`stream:${socket.streamId}`);
    socket.streamId = sId;
    socket.join(`stream:${sId}`);

    const isOwner = stream.streamer_id === user.id || user.role === 'streamer';
    const rawMessages = db.prepare(
      'SELECT * FROM messages WHERE stream_id = ? ORDER BY id DESC LIMIT 120'
    ).all(sId).reverse();
    const visibleMessages = isOwner ? rawMessages : rawMessages.filter((m) => !m.hidden_from_viewers);

    const followerCount = db.prepare('SELECT COUNT(*) as c FROM follows WHERE following_id = ?').get(stream.streamer_id)?.c || 0;
    const isFollowing = Boolean(db.prepare('SELECT 1 FROM follows WHERE follower_id = ? AND following_id = ?').get(user.id, stream.streamer_id));

    socket.emit('stream:state', {
      user: sanitizeUser(user),
      stream: getStreamById(sId),
      isOwner,
      followerCount,
      isFollowing,
      isStreamMod: isStreamMod(user.id, sId),
      streamModIds: getStreamModIds(sId),
      settings: getStreamSettings(sId),
      messages: visibleMessages,
      queue: getQueueState(sId),
      users: getAllUsersSanitized(),
      topDonors: getTopDonors(sId),
      stats: getStreamStats(sId),
      poll: getPollPublic(sId)
    });

    io.to(`stream:${sId}`).emit('stream:viewers', { count: getStreamViewerCount(sId) });
    io.emit('streams:list', getActiveStreams());
    return respond({ ok: true });
  });

  socket.on('stream:leave', () => {
    if (!socket.streamId) return;
    const oldId = socket.streamId;
    socket.leave(`stream:${oldId}`);
    socket.streamId = null;
    io.to(`stream:${oldId}`).emit('stream:viewers', { count: getStreamViewerCount(oldId) });
    io.emit('streams:list', getActiveStreams());
  });

  // WebRTC Canlı Görüntülü Görüşme Katılma İsteği & Onay Sistemi (Reddedilirse 3 dk bekleme)
  socket.on('rtc:request_join', (_, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const sId = socket.streamId;
    if (!sId) return respond({ error: 'Bir yayında değilsiniz.' });
    const u = getUserById(socket.userId);
    if (!u || u.role === 'guest') return respond({ error: 'Kamera isteği için üye girişi yapmalısınız.' });

    const key = `${sId}:${u.id}`;
    const blockedUntil = rtcRejectCooldown.get(key) || 0;
    if (blockedUntil > Date.now()) {
      const remSec = Math.ceil((blockedUntil - Date.now()) / 1000);
      const mins = Math.floor(remSec / 60);
      const secs = remSec % 60;
      return respond({ error: `İsteğiniz reddedildi. ${mins} dk ${secs} sn sonra tekrar istek atabilirsiniz.` });
    }

    const stream = db.prepare('SELECT streamer_id FROM streams WHERE id = ?').get(sId);
    if (!stream) return respond({ error: 'Yayın bulunamadı.' });

    emitToUser(stream.streamer_id, 'rtc:incoming_request', {
      userId: u.id,
      socketId: socket.id,
      name: u.display_name || u.username
    });
    return respond({ ok: true });
  });

  socket.on('rtc:decide_join', ({ targetUserId, targetSocketId, approve }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    if (approve) {
      io.to(targetSocketId).emit('rtc:approved');
    } else {
      rtcRejectCooldown.set(`${sId}:${targetUserId}`, Date.now() + 3 * 60 * 1000);
      io.to(targetSocketId).emit('rtc:rejected', {
        message: 'Yayıncı kamera isteğinizi kabul etmedi. 3 dakika sonra tekrar istek atabilirsiniz.'
      });
    }
  });

  // WebRTC Canlı Görüntülü Görüşme Sinyalleşmesi (Yayıncı & Yayındakiler)
  socket.on('rtc:join', () => {
    const sId = socket.streamId;
    if (!sId) return;
    const u = getUserById(socket.userId);
    socket.to(`stream:${sId}`).emit('rtc:peer_joined', {
      socketId: socket.id,
      name: u?.display_name || u?.username || 'Kullanıcı'
    });
  });

  socket.on('rtc:offer', ({ to, offer }) => {
    const u = getUserById(socket.userId);
    io.to(to).emit('rtc:offer', {
      from: socket.id,
      name: u?.display_name || u?.username || 'Kullanıcı',
      offer
    });
  });

  socket.on('rtc:answer', ({ to, answer }) => {
    io.to(to).emit('rtc:answer', { from: socket.id, answer });
  });

  socket.on('rtc:ice', ({ to, candidate }) => {
    io.to(to).emit('rtc:ice', { from: socket.id, candidate });
  });

  socket.on('rtc:leave', () => {
    const sId = socket.streamId;
    if (!sId) return;
    socket.to(`stream:${sId}`).emit('rtc:peer_left', { socketId: socket.id });
  });

  socket.on('disconnect', () => {
    if (socket.streamId) {
      const oldId = socket.streamId;
      socket.to(`stream:${oldId}`).emit('rtc:peer_left', { socketId: socket.id });
      setTimeout(() => {
        io.to(`stream:${oldId}`).emit('stream:viewers', { count: getStreamViewerCount(oldId) });
        io.emit('streams:list', getActiveStreams());
      }, 100);
    }
  });

  // Mesaj / Bağış Gönderme
  socket.on('chat:send', (payload, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const sId = socket.streamId;
    if (!sId) return respond({ error: 'Bir yayında değilsiniz.' });

    const user = getUserById(socket.userId);
    const isOwner = isStreamOwner(user.id, sId);
    if (user.perm_banned) return respond({ error: 'Kalıcı olarak engellendiniz.' });
    if (user.stream_banned && !isOwner) return respond({ error: 'Bu yayın boyunca engellendiniz.' });

    const streamRow = db.prepare('SELECT chat_locked FROM streams WHERE id = ?').get(sId);
    if (streamRow?.chat_locked && !isOwner) {
      return respond({ error: 'Sohbet yayıncı tarafından geçici olarak kilitlendi.' });
    }

    const tdLock = topDonorLock.get(sId);
    if (tdLock && tdLock.until > Date.now() && !isOwner && user.id !== tdLock.donorId) {
      const rem = Math.ceil((tdLock.until - Date.now()) / 1000);
      return respond({ error: `🏆 En yüksek bağış kutlaması! ${rem} saniye sonra tekrar mesaj yazabilirsiniz.` });
    }

    const now = Date.now();
    if (!isOwner && user.muted_until && user.muted_until > now) {
      const remSec = Math.ceil((user.muted_until - now) / 1000);
      return respond({ error: `Mesaj yazmanız kısıtlandı. Kalan süre: ${remSec} saniye.` });
    }

    const settings = getStreamSettings(sId);
    const requiredSlow = user.role === 'guest' ? Math.max(5, settings.slowModeSeconds) : settings.slowModeSeconds;
    if (!isOwner && requiredSlow > 0) {
      const last = lastMessageTime.get(user.id) || 0;
      const diffSec = (now - last) / 1000;
      if (diffSec < requiredSlow) {
        return respond({ error: `${user.role === 'guest' ? 'Misafir üyeler 5 saniyede bir mesaj gönderebilir.' : 'Yavaş mod aktif.'} ${Math.ceil(requiredSlow - diffSec)} saniye bekleyin.` });
      }
    }

    const content = String(payload?.content || '').trim();
    const isDonation = Boolean(payload?.isDonation);
    const amount = isDonation ? Number(payload?.amount || 0) : 0;
    const song = isDonation && payload?.song ? payload.song : null;

    if (isDonation && isOwner && user.role !== 'streamer') {
      return respond({ error: 'Yayıncı kendi yayınına bağış gönderemez.' });
    }

    if (!content && !song) return respond({ error: 'Mesaj boş olamaz.' });
    if (content.length > 500) return respond({ error: 'Mesaj en fazla 500 karakter olabilir.' });
    if (isDonation && (!Number.isFinite(amount) || amount < 1 || amount > 1000000)) {
      return respond({ error: 'Bağış tutarı 1 TL ile 1.000.000 TL arasında olmalıdır.' });
    }

    if (!isOwner) {
      const blocked = containsBlockedContent(content, settings);
      if (blocked) return respond({ error: 'Mesajınız filtreye takıldı (yasaklı ifade).' });
    }

    lastMessageTime.set(user.id, now);

    const songArtist = song ? String(song.artist || '').trim() : null;
    const songTitle = song ? String(song.title || '').trim() : null;
    const songVideoId = song ? String(song.videoId || '').trim() : null;
    const songArtwork = song ? String(song.artwork || '').trim() : null;

    const info = db.prepare(`
      INSERT INTO messages (
        stream_id, user_id, username, display_name, role, content, is_donation, donation_amount,
        song_artist, song_title, song_video_id, song_artwork
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      sId, user.id, user.username, user.display_name || user.username,
      user.role === 'streamer' ? 'admin' : (user.role === 'guest' ? 'guest' : (isOwner ? 'streamer' : 'viewer')),
      content || (songTitle ? `${songArtist} - ${songTitle} şarkısını istedi!` : ''),
      isDonation ? 1 : 0, amount, songArtist, songTitle, songVideoId, songArtwork
    );

    const savedMsg = db.prepare('SELECT * FROM messages WHERE id = ?').get(info.lastInsertRowid);

    if (isDonation) {
      const topList = getTopDonors(sId);
      if (topList.length > 0 && topList[0].username === user.username) {
        savedMsg.is_top_donor_record = true;
        topDonorLock.set(sId, { until: Date.now() + 15000, donorId: user.id });
      }
      io.to(`stream:${sId}`).emit('stream:top_donors', topList);

      // 100.000 TL ve üzeri bağış tüm yayınlarda 8 saniye boyunca duyurulur
      if (amount >= 100000) {
        const stInfo = getStreamById(sId);
        io.emit('global:mega_donation', {
          streamId: sId,
          streamTitle: stInfo?.title || 'Canlı Yayın',
          streamerName: stInfo?.streamer_username || 'Yayıncı',
          donorUsername: user.username,
          amount,
          content: savedMsg.content
        });
      }
    }

    io.to(`stream:${sId}`).emit('chat:new', savedMsg);
    io.to(`stream:${sId}`).emit('stream:stats_update', getStreamStats(sId));

    // Bot kanalında HER mesaj/bağışta, normal yayınlarda ise "@bot" yazıldığında yapay zeka botu yanıt verir
    const mentionsBot = /@(bot|muzikcanlibot)\b/i.test(content);
    if ((sId === BOT_STREAM_ID || mentionsBot) && user.role !== 'bot') {
      generateBotReply({
        username: user.username,
        content: content.replace(/@(bot|muzikcanlibot)\b/gi, '').trim(),
        isDonation,
        amount
      }).then((replyText) => {
        const botUser = db.prepare("SELECT * FROM users WHERE username = 'MuzikCanliBot' LIMIT 1").get();
        if (!botUser) return;
        const botInfo = db.prepare(`
          INSERT INTO messages (stream_id, user_id, username, display_name, role, content)
          VALUES (?, ?, ?, ?, 'viewer', ?)
        `).run(sId, botUser.id, botUser.username, botUser.display_name, replyText);
        const botMsg = db.prepare('SELECT * FROM messages WHERE id = ?').get(botInfo.lastInsertRowid);
        io.to(`stream:${sId}`).emit('chat:new', botMsg);
      }).catch(() => {});
    }

    if (isDonation && songArtist && songTitle) {
      db.prepare(`
        INSERT INTO song_queue (stream_id, donor_username, amount, artist, title, video_id, duration, artwork, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
      `).run(sId, user.display_name || user.username, amount, songArtist, songTitle, songVideoId || '', song.duration || '', songArtwork || '');

      io.to(`stream:${sId}`).emit('queue:update', getQueueState(sId));
    }

    return respond({ ok: true });
  });

  // Yayıncı: Doğrudan sınırsız şarkı ekleme
  socket.on('song:streamer_add', ({ artist, title, videoId, duration, artwork, playNow }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const user = getUserById(socket.userId);
    const currentlyPlaying = db.prepare(
      "SELECT id FROM song_queue WHERE stream_id = ? AND status = 'playing' LIMIT 1"
    ).get(sId);

    let status = currentlyPlaying ? 'approved' : 'playing';
    if (playNow && currentlyPlaying) {
      db.prepare("UPDATE song_queue SET status = 'played' WHERE stream_id = ? AND status = 'playing'").run(sId);
      status = 'playing';
    }

    db.prepare(`
      INSERT INTO song_queue (stream_id, donor_username, amount, artist, title, video_id, duration, artwork, status)
      VALUES (?, ?, 0, ?, ?, ?, ?, ?, ?)
    `).run(sId, `${user.display_name || user.username} (Yayıncı)`, artist || 'YouTube', title || 'Şarkı', videoId || '', duration || '', artwork || '', status);

    if (status === 'playing') {
      streamPlayback.set(sId, { isPlaying: true, positionSec: 0, updatedAt: Date.now() });
    }
    io.to(`stream:${sId}`).emit('queue:update', getQueueState(sId));
    io.emit('streams:list', getActiveStreams());
  });

  // Yayıncı veya Yayına Alınan Kişi: Şarkı Onay / Red (Ancak diğer şarkıya sadece yayıncı geçebilir)
  socket.on('song:decide', ({ queueId, approve }) => {
    const sId = socket.streamId;
    if (!sId) return;
    const actor = getUserById(socket.userId);
    const isOwner = isStreamOwner(socket.userId, sId);
    if (!isOwner && !actor?.in_stream) return;
    const item = db.prepare('SELECT * FROM song_queue WHERE id = ? AND stream_id = ?').get(queueId, sId);
    if (!item || item.status !== 'pending') return;

    if (approve) {
      const playing = db.prepare("SELECT id FROM song_queue WHERE stream_id = ? AND status = 'playing' LIMIT 1").get(sId);
      const nextStatus = playing ? 'approved' : 'playing';
      db.prepare('UPDATE song_queue SET status = ? WHERE id = ?').run(nextStatus, queueId);
      if (nextStatus === 'playing') {
        const prevPb = streamPlayback.get(sId) || { volume: 80 };
        streamPlayback.set(sId, { isPlaying: true, positionSec: 0, volume: prevPb.volume ?? 80, updatedAt: Date.now() });
      }
    } else {
      db.prepare("UPDATE song_queue SET status = 'rejected' WHERE id = ?").run(queueId);
    }
    io.to(`stream:${sId}`).emit('queue:update', getQueueState(sId));
    io.emit('streams:list', getActiveStreams());
  });

  // Yayıncı: İleri (Sonraki Şarkı)
  socket.on('song:next', () => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    db.prepare("UPDATE song_queue SET status = 'played' WHERE stream_id = ? AND status = 'playing'").run(sId);
    const nextSong = db.prepare(
      "SELECT id FROM song_queue WHERE stream_id = ? AND status = 'approved' ORDER BY id ASC LIMIT 1"
    ).get(sId);
    if (nextSong) {
      db.prepare("UPDATE song_queue SET status = 'playing' WHERE id = ?").run(nextSong.id);
      streamPlayback.set(sId, { isPlaying: true, positionSec: 0, updatedAt: Date.now() });
    }
    io.to(`stream:${sId}`).emit('queue:update', getQueueState(sId));
    io.emit('streams:list', getActiveStreams());
  });

  // Yayıncı: Geri (Önceki Şarkı)
  socket.on('song:prev', () => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const lastPlayed = db.prepare(
      "SELECT id FROM song_queue WHERE stream_id = ? AND status = 'played' ORDER BY id DESC LIMIT 1"
    ).get(sId);
    if (!lastPlayed) return;
    db.prepare("UPDATE song_queue SET status = 'approved' WHERE stream_id = ? AND status = 'playing'").run(sId);
    db.prepare("UPDATE song_queue SET status = 'playing' WHERE id = ?").run(lastPlayed.id);
    streamPlayback.set(sId, { isPlaying: true, positionSec: 0, updatedAt: Date.now() });
    io.to(`stream:${sId}`).emit('queue:update', getQueueState(sId));
    io.emit('streams:list', getActiveStreams());
  });

  // Yayıncı: Oynat / Durdur / İlerlet / Ses (Sadece Yayıncı, Herkese Senkronize)
  socket.on('song:playback', ({ isPlaying, positionSec }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const prev = streamPlayback.get(sId) || { volume: 80 };
    const state = {
      isPlaying: Boolean(isPlaying),
      positionSec: Number(positionSec || 0),
      volume: prev.volume ?? 80,
      updatedAt: Date.now()
    };
    streamPlayback.set(sId, state);
    io.to(`stream:${sId}`).emit('song:playback_sync', state);
  });

  socket.on('song:volume', ({ volume }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const vol = Math.max(0, Math.min(100, Math.round(Number(volume) || 0)));
    const prev = streamPlayback.get(sId) || { isPlaying: true, positionSec: 0 };
    const state = { ...prev, volume: vol, updatedAt: Date.now() };
    streamPlayback.set(sId, state);
    io.to(`stream:${sId}`).emit('song:volume_sync', { volume: vol });
  });

  socket.on('song:remove', ({ queueId }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    db.prepare('DELETE FROM song_queue WHERE id = ? AND stream_id = ?').run(queueId, sId);
    io.to(`stream:${sId}`).emit('queue:update', getQueueState(sId));
  });

  // Yayıncı: Arka Tema Değiştir (Klasik veya Türkiye 81 İl)
  socket.on('stream:set_theme', ({ themeType, themeValue }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    db.prepare('UPDATE streams SET theme_type = ?, theme_value = ? WHERE id = ?').run(
      String(themeType || 'classic'), String(themeValue || 'dark'), sId
    );
    io.to(`stream:${sId}`).emit('stream:theme_update', { themeType, themeValue });
    io.emit('streams:list', getActiveStreams());
  });

  // Yayıncı, O Yayının Moderatörü veya Anket Yetkilisi: Sabitlenmiş Mesaj (Moderatör yayıncının mesajını sabitleyemez)
  socket.on('stream:pin_message', ({ text, messageId }) => {
    const sId = socket.streamId;
    if (!sId) return;
    const actor = getUserById(socket.userId);
    const owner = isStreamOwner(socket.userId, sId);
    const mod = isStreamMod(socket.userId, sId);
    if (!owner && !mod && !actor?.can_manage_polls) return;

    if (messageId && !owner) {
      const msg = db.prepare('SELECT user_id FROM messages WHERE id = ?').get(messageId);
      const st = db.prepare('SELECT streamer_id FROM streams WHERE id = ?').get(sId);
      if (msg && st && msg.user_id === st.streamer_id) return; // Moderatör yayıncının mesajına dokunamaz
    }
    const clean = String(text || '').trim().slice(0, 220);
    db.prepare('UPDATE streams SET pinned_message = ? WHERE id = ?').run(clean, sId);
    io.to(`stream:${sId}`).emit('stream:pinned_update', { pinned_message: clean });
  });

  // Yayıncı: Yayına Özel Moderatör Verme / Kaldırma
  socket.on('streamer:toggle_stream_mod', ({ targetUserId }, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return respond({ error: 'Yetkisiz.' });
    const exists = isStreamMod(targetUserId, sId);
    if (exists) {
      db.prepare('DELETE FROM stream_moderators WHERE stream_id = ? AND user_id = ?').run(sId, targetUserId);
    } else {
      db.prepare('INSERT OR IGNORE INTO stream_moderators (stream_id, user_id) VALUES (?, ?)').run(sId, targetUserId);
    }
    const modIds = getStreamModIds(sId);
    io.to(`stream:${sId}`).emit('stream:mods_update', { streamModIds: modIds });
    emitToUser(targetUserId, 'system:toast', {
      text: exists ? 'Bu yayındaki moderatör yetkiniz kaldırıldı.' : '🛡️ Bu yayında Moderatör yetkisi aldınız! (Mesaj gizleyebilir ve sabitleyebilirsiniz)'
    });
    return respond({ ok: true, isMod: !exists });
  });

  // Arkadaşlar Arası Özel Mesajlaşma (DM)
  socket.on('dm:send', ({ toUserId, content }, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const clean = String(content || '').trim().slice(0, 500);
    if (!clean) return respond({ error: 'Mesaj boş olamaz.' });
    const sender = getUserById(socket.userId);
    const targetId = Number(toUserId);
    if (!sender || !targetId) return respond({ error: 'Geçersiz alıcı.' });

    const info = db.prepare('INSERT INTO direct_messages (sender_id, receiver_id, content) VALUES (?, ?, ?)').run(
      sender.id, targetId, clean
    );
    const msg = {
      id: Number(info.lastInsertRowid),
      sender_id: sender.id,
      receiver_id: targetId,
      sender_username: sender.username,
      content: clean,
      created_at: new Date().toISOString()
    };
    emitToUser(sender.id, 'dm:new', msg);
    emitToUser(targetId, 'dm:new', msg);
    emitToUser(targetId, 'system:toast', { text: `💌 @${sender.username} size özel mesaj gönderdi!` });
    return respond({ ok: true });
  });

  // Yayına Davet Etme (Arkadaş veya Aktif Kullanıcı)
  socket.on('stream:invite_user', ({ targetUserId }, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const sId = socket.streamId;
    if (!sId) return respond({ error: 'Önce bir yayında olmalısınız.' });
    const sender = getUserById(socket.userId);
    const stream = getStreamById(sId);
    if (!stream) return respond({ error: 'Yayın bulunamadı.' });
    emitToUser(Number(targetUserId), 'stream:invited', {
      streamId: sId,
      streamTitle: stream.title,
      fromName: sender?.display_name || sender?.username || 'Bir kullanıcı'
    });
    return respond({ ok: true });
  });

  socket.on('stream:set_sounds', (cfg) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    streamSoundConfig.set(sId, cfg || {});
    io.to(`stream:${sId}`).emit('stream:sounds_update', cfg || {});
  });

  // Ek Özellikler: Bağış Hedefi (Başlık + Tutar), Sohbet Kilidi, Ekran Duyurusu
  socket.on('stream:set_goal', ({ goal, title }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const val = Math.max(0, Number(goal) || 0);
    const cleanTitle = String(title || 'Bağış Hedefi').trim().slice(0, 60) || 'Bağış Hedefi';
    db.prepare('UPDATE streams SET donation_goal = ?, donation_goal_title = ? WHERE id = ?').run(val, cleanTitle, sId);
    io.to(`stream:${sId}`).emit('stream:goal_update', { donation_goal: val, donation_goal_title: cleanTitle });
  });

  socket.on('stream:toggle_chat_lock', () => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const row = db.prepare('SELECT chat_locked FROM streams WHERE id = ?').get(sId);
    const next = row?.chat_locked ? 0 : 1;
    db.prepare('UPDATE streams SET chat_locked = ? WHERE id = ?').run(next, sId);
    io.to(`stream:${sId}`).emit('stream:chat_lock_update', { chat_locked: Boolean(next) });
  });

  socket.on('stream:announce', ({ text }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const clean = String(text || '').trim().slice(0, 180);
    if (!clean) return;
    io.to(`stream:${sId}`).emit('stream:announcement', { text: clean });
  });

  // Ek Özellik: Canlı Beğeni & Emoji Tepkileri (Yayını açan kişi kendi yayınına beğeni/tepki atamaz)
  socket.on('stream:like', () => {
    const sId = socket.streamId;
    if (!sId) return;
    const st = db.prepare('SELECT streamer_id FROM streams WHERE id = ?').get(sId);
    if (st && st.streamer_id === socket.userId) return;
    db.prepare('UPDATE streams SET likes = likes + 1 WHERE id = ?').run(sId);
    const row = db.prepare('SELECT likes FROM streams WHERE id = ?').get(sId);
    io.to(`stream:${sId}`).emit('stream:likes_update', { likes: row?.likes || 0 });
  });

  socket.on('stream:react', ({ emoji }) => {
    const sId = socket.streamId;
    if (!sId) return;
    const st = db.prepare('SELECT streamer_id FROM streams WHERE id = ?').get(sId);
    if (st && st.streamer_id === socket.userId) return;
    const allowed = ['❤️', '🔥', '👏', '🎵', '😂', '💎'];
    if (!allowed.includes(emoji)) return;
    io.to(`stream:${sId}`).emit('stream:reaction', { emoji });
  });

  // Ek Özellik: Canlı Anket (Yayıncı veya Anket Yetkilisi)
  socket.on('poll:create', ({ question, options }) => {
    const sId = socket.streamId;
    if (!sId) return;
    const actor = getUserById(socket.userId);
    if (!isStreamOwner(socket.userId, sId) && !actor?.can_manage_polls) return;
    const cleanQ = String(question || '').trim();
    const cleanOpts = (options || []).map((o) => String(o).trim()).filter(Boolean).slice(0, 4);
    if (!cleanQ || cleanOpts.length < 2) return;
    streamPolls.set(sId, {
      question: cleanQ,
      options: cleanOpts.map((text) => ({ text, votes: 0 })),
      voters: new Set()
    });
    io.to(`stream:${sId}`).emit('poll:update', getPollPublic(sId));
    io.to(`stream:${sId}`).emit('poll:started', { question: cleanQ });
  });

  socket.on('poll:vote', ({ optionIndex }) => {
    const sId = socket.streamId;
    if (!sId) return;
    const p = streamPolls.get(sId);
    if (!p || p.voters.has(socket.userId)) return;
    if (!p.options[optionIndex]) return;
    p.voters.add(socket.userId);
    p.options[optionIndex].votes += 1;
    io.to(`stream:${sId}`).emit('poll:update', getPollPublic(sId));
  });

  socket.on('poll:close', () => {
    const sId = socket.streamId;
    if (!sId) return;
    const actor = getUserById(socket.userId);
    if (!isStreamOwner(socket.userId, sId) && !actor?.can_manage_polls) return;
    streamPolls.delete(sId);
    io.to(`stream:${sId}`).emit('poll:update', null);
  });

  // Moderasyon (Sil, Gizle, Kısıtla, Engelle, Yetki, Yayına Ekle)
  socket.on('mod:delete_message', ({ messageId }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const actor = getUserById(socket.userId);
    const deletedBy = actor?.display_name || actor?.username || 'Yayıncı';
    db.prepare('UPDATE messages SET deleted = 1, deleted_by = ? WHERE id = ?').run(deletedBy, messageId);
    io.to(`stream:${sId}`).emit('chat:deleted_info', { messageId, deletedBy });
  });

  socket.on('mod:hide_message', ({ messageId }) => {
    const sId = socket.streamId;
    if (!sId) return;
    const actor = getUserById(socket.userId);
    const isOwner = isStreamOwner(actor.id, sId);
    const mod = isStreamMod(actor.id, sId);
    if (!isOwner && !mod && !actor.can_hide_messages) return;

    const msg = db.prepare('SELECT * FROM messages WHERE id = ?').get(messageId);
    if (!msg || msg.deleted || msg.hidden_from_viewers) return;
    const stream = db.prepare('SELECT streamer_id FROM streams WHERE id = ?').get(sId);
    if (!isOwner && msg.user_id === stream.streamer_id) return; // Moderatör yayıncının mesajını gizleyemez

    db.prepare('UPDATE messages SET hidden_from_viewers = 1, hidden_by = ? WHERE id = ?').run(actor.username, messageId);

    for (const [, s] of io.sockets.sockets) {
      if (s.streamId !== sId) continue;
      if (s.userId === stream.streamer_id) {
        s.emit('chat:hidden_for_streamer', { messageId, hiddenBy: actor.username });
        s.emit('streamer:notification', {
          text: `Şu mesaj gizlendi: "${msg.username}: ${msg.content}" (Gizleyen: ${actor.username})`
        });
      } else {
        s.emit('chat:deleted', { messageId });
      }
    }
  });

  socket.on('mod:timeout', ({ targetUserId, minutes }, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const sId = socket.streamId;
    if (!sId) return respond({ error: 'Yayında değilsiniz.' });

    const lockRow = db.prepare("SELECT value FROM settings WHERE key = 'timeout_locked_until'").get();
    const lockedUntil = Number(lockRow?.value || 0);
    if (lockedUntil > Date.now()) {
      const remMin = Math.ceil((lockedUntil - Date.now()) / 60000);
      return respond({ error: `Kullanıcı kısıtlama özelliği kilitlidir. Kalan süre: ${remMin} dakika.` });
    }
    const actor = getUserById(socket.userId);
    const isOwner = isStreamOwner(actor.id, sId);
    const target = getUserById(targetUserId);
    if (!target || isStreamOwner(target.id, sId)) return respond({ error: 'Bu kullanıcı kısıtlanamaz.' });

    const mins = Number(minutes);
    if (isOwner) {
      if (!Number.isFinite(mins) || mins < 1 || mins > 60) return respond({ error: 'Süre 1-60 dk arasında olmalıdır.' });
    } else if (actor.can_timeout) {
      if (mins !== 10 && mins !== 30) return respond({ error: 'Yetkililer sadece 10 veya 30 dk kısıtlayabilir.' });
    } else {
      return respond({ error: 'Yetkiniz yok.' });
    }

    const until = Date.now() + mins * 60 * 1000;
    db.prepare('UPDATE users SET muted_until = ? WHERE id = ?').run(until, target.id);
    io.emit('users:update', getAllUsersSanitized());
    emitToUser(target.id, 'user:self_update', sanitizeUser(getUserById(target.id)));
    emitToUser(target.id, 'system:toast', { text: `${actor.display_name || actor.username} tarafından ${mins} dk kısıtlandınız.` });
    return respond({ ok: true });
  });

  socket.on('mod:ban_stream', ({ targetUserId }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    const target = getUserById(targetUserId);
    if (!target || target.role === 'streamer') return;
    db.prepare('UPDATE users SET stream_banned = 1, in_stream = 0 WHERE id = ?').run(targetUserId);
    disconnectUserFromStream(targetUserId, 'Yayıncı tarafından bu yayın boyunca engellendiniz.');
    io.emit('users:update', getAllUsersSanitized());
  });

  socket.on('mod:ban_perm', ({ targetUserId }) => {
    const actor = getUserById(socket.userId);
    // Sadece varsayılan ana yönetici hesabı (yayinci) komple hesap engelleme yapabilir
    if (!actor || actor.role !== 'streamer') return;
    const target = getUserById(targetUserId);
    if (!target || target.role === 'streamer') return;
    db.prepare('UPDATE users SET perm_banned = 1, in_stream = 0 WHERE id = ?').run(targetUserId);
    disconnectUserFromStream(targetUserId, 'Ana yönetici tarafından hesabınız kalıcı olarak engellendiniz.');
    io.emit('users:update', getAllUsersSanitized());
  });

  socket.on('mod:unban', ({ targetUserId }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    db.prepare('UPDATE users SET stream_banned = 0, perm_banned = 0, muted_until = 0 WHERE id = ?').run(targetUserId);
    const updated = getUserById(targetUserId);
    if (updated) {
      emitToUser(targetUserId, 'user:self_update', sanitizeUser(updated));
      emitToUser(targetUserId, 'system:toast', { text: 'Kısıtlamanız / engeliniz kaldırıldı.' });
    }
    io.emit('users:update', getAllUsersSanitized());
  });

  socket.on('streamer:reset_stream_bans', () => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    db.prepare('UPDATE users SET stream_banned = 0').run();
    io.emit('users:update', getAllUsersSanitized());
  });

  socket.on('streamer:set_permissions', ({ targetUserId, canHideMessages, canTimeout, canManagePolls, canManageFilters }) => {
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return;
    db.prepare('UPDATE users SET can_hide_messages = ?, can_timeout = ?, can_manage_polls = ?, can_manage_filters = ? WHERE id = ?').run(
      canHideMessages ? 1 : 0,
      canTimeout ? 1 : 0,
      canManagePolls ? 1 : 0,
      canManageFilters ? 1 : 0,
      targetUserId
    );
    const updated = getUserById(targetUserId);
    io.emit('users:update', getAllUsersSanitized());
    if (updated) emitToUser(targetUserId, 'user:self_update', sanitizeUser(updated));
  });

  socket.on('streamer:toggle_in_stream', ({ targetUserId }, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const sId = socket.streamId;
    if (!sId || !isStreamOwner(socket.userId, sId)) return respond({ error: 'Yetkisiz.' });
    const target = getUserById(targetUserId);
    if (!target) return respond({ error: 'Kullanıcı bulunamadı.' });

    if (!target.in_stream) {
      const countRow = db.prepare('SELECT COUNT(*) as c FROM users WHERE in_stream = 1').get();
      if (countRow.c >= 10) return respond({ error: 'Yayına en fazla 10 kullanıcı ekleyebilirsiniz.' });
      db.prepare('UPDATE users SET in_stream = 1 WHERE id = ?').run(target.id);
    } else {
      db.prepare('UPDATE users SET in_stream = 0 WHERE id = ?').run(target.id);
    }
    io.emit('users:update', getAllUsersSanitized());
    return respond({ ok: true });
  });

  socket.on('streamer:update_settings', ({ autoProfanityFilter, manualBlockedWords, slowModeSeconds }, cb) => {
    const respond = (o) => typeof cb === 'function' && cb(o);
    const sId = socket.streamId;
    if (!sId) return respond({ error: 'Yetkisiz.' });
    const actor = getUserById(socket.userId);
    if (!isStreamOwner(socket.userId, sId) && !actor?.can_manage_filters) return respond({ error: 'Yetkisiz.' });
    const slow = Math.max(0, Math.min(500, Math.floor(Number(slowModeSeconds) || 0)));
    const words = Array.isArray(manualBlockedWords) ? manualBlockedWords.map((w) => String(w).trim()).filter(Boolean) : [];
    db.prepare('UPDATE streams SET auto_profanity_filter = ?, manual_blocked_words = ?, slow_mode_seconds = ? WHERE id = ?').run(
      autoProfanityFilter ? 1 : 0, JSON.stringify(words), slow, sId
    );
    io.to(`stream:${sId}`).emit('settings:update', getStreamSettings(sId));
    return respond({ ok: true });
  });
});

// Bot Tanıtım Kanalını Otomatik Oluştur / Aktif Tut
async function generateBotReply({ username, content, isDonation, amount }) {
  const q = String(content || '').toLocaleLowerCase('tr-TR').trim();
  let prefix = '';
  if (isDonation && amount > 0) {
    prefix = `🙏 Çok teşekkürler @${username}! ${Number(amount).toLocaleString('tr-TR')} TL bağışın için minnettarım! 🎉 `;
  }

  // 1. Canlı Hava Durumu (ör: "@bot eskişehir hava durumu")
  if (/hava\s*durumu|hava\s*nas[ıi]l/i.test(q)) {
    const city = q.replace(/hava\s*durumu|hava\s*nas[ıi]l|\?/gi, '').trim() || 'Istanbul';
    try {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 4000);
      const r = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1&lang=tr`, { signal: controller.signal });
      clearTimeout(t);
      if (r.ok) {
        const d = await r.json();
        const cur = d.current_condition?.[0];
        if (cur) {
          const desc = cur.lang_tr?.[0]?.value || cur.weatherDesc?.[0]?.value || '';
          return `${prefix}🌤️ ${city.toLocaleUpperCase('tr-TR')} Hava Durumu: ${cur.temp_C}°C (Hissedilen: ${cur.FeelsLikeC}°C), ${desc}, Nem: %${cur.humidity}`;
        }
      }
    } catch (_) {}
    return `${prefix}🌤️ ${city} için canlı hava durumu şu an alınamadı, birazdan tekrar dener misin?`;
  }

  // 2. Saat & Tarih
  if (/saat\s*ka[çc]|tarih|bug[üu]n\s*g[üu]nlerden/i.test(q)) {
    const nowStr = new Date().toLocaleString('tr-TR', { dateStyle: 'full', timeStyle: 'short' });
    return `${prefix}🕒 Şu anki tarih ve saat: ${nowStr}`;
  }

  // 3. Basit Matematik (ör: "@bot 25*4")
  if (/^[\d\s+\-*/().]+$/.test(q) && /[+\-*/]/.test(q)) {
    try {
      const ans = Function(`"use strict"; return (${q})`)();
      if (Number.isFinite(ans)) return `${prefix}🧮 Sonuç: ${q} = ${ans}`;
    } catch (_) {}
  }

  // 4. Platform Rehberi
  if (/(nasıl yayın|yayın aç|yayın başlat)/i.test(q)) {
    return `${prefix}Üst menüdeki "+ Yayın Aç" butonuna tıklayıp başlık, kategori, il, kalite ve gecikme (3-10 sn) seçerek saniyeler içinde kendi yayınını açabilirsin! 🎙️`;
  }
  if (/(şarkı|link|instagram|tiktok|spotify|youtube)/i.test(q)) {
    return `${prefix}Bağış sekmesinden YouTube, Spotify, Instagram Reels, TikTok, Facebook, X veya fotoğraf linki yapıştırabilir ya da şarkı adı aratarak tam versiyon şarkı isteyebilirsin! 🎵`;
  }
  if (/(kitaplık|dosya|pdf|word|excel|sunum|video yükle)/i.test(q)) {
    return `${prefix}Yayıncılar "📚 Kitaplık" sekmesinden cihazındaki görsel, video, ses, PDF, Word, Excel ve PowerPoint dosyalarını yükleyip tek tıkla ekranda gösterebilir! 📚`;
  }
  if (/(kamera|mikrofon|görüntülü|görüşme)/i.test(q)) {
    return `${prefix}Yayınlarda "🙋 Yayına Katılma İsteği Gönder" butonuna tıklayarak yayıncıya kamera/mikrofon isteği atabilir, onaylanınca canlı görüntülü görüşmeye katılabilirsin! 📹`;
  }
  if (/(arkadaş|davet|aktif)/i.test(q)) {
    return `${prefix}Üstteki "👥 Arkadaşlar" butonundan @kullanıcı adıyla arama yapıp arkadaş ekleyebilir, aktif kullanıcıları görebilir ve arkadaşlarını yayına çağırabilirsin! 👥`;
  }
  if (/(moderatör|yetki|engelle|kısıtla|filtre)/i.test(q)) {
    return `${prefix}Yayıncılar sohbette bir mesaja dokunup Sabitle/Sil/Gizle yapabilir; kullanıcı adına dokunup o kişiyi yayında Moderatör yapabilir veya kısıtlayabilir! 🛡️`;
  }
  if (/(ayar|profil|fotoğraf|şifre|renk|tema)/i.test(q)) {
    return `${prefix}Sağ üstteki "⚙️ Ayarlar" penceresinden profil fotoğrafı yükleyebilir, isim/il/cinsiyet bilgilerini, şifreni ve kendi kişisel renk temanı ayarlayabilirsin! ⚙️`;
  }
  if (/(merhaba|selam|slm|sa\b|s\.a|nasılsın|naber)/i.test(q)) {
    return `${prefix}Merhaba @${username}! 👋 MüzikCanlı TR'ye hoş geldin! Hava durumu, saat, matematik, genel bilgi veya platform hakkında her şeyi sorabilirsin!`;
  }

  // 5. Genel Bilgi (Türkçe Wikipedia Özeti)
  const wikiTopic = q.replace(/(nedir|kimdir|hakkında|\?)/gi, '').trim();
  if (wikiTopic.length >= 2) {
    try {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 3500);
      const r = await fetch(`https://tr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTopic)}`, { signal: controller.signal });
      clearTimeout(t);
      if (r.ok) {
        const d = await r.json();
        if (d.extract) {
          const short = d.extract.length > 240 ? d.extract.slice(0, 237) + '...' : d.extract;
          return `${prefix}📖 ${short}`;
        }
      }
    } catch (_) {}
  }

  if (prefix) return `${prefix}Desteklerin için çok sağ ol, harikasın! ❤️`;
  return `🤖 @${username}, bunu tam anlayamadım ama "eskişehir hava durumu", "saat kaç", "25*4", "Atatürk kimdir" veya platform hakkında her şeyi sorabilirsin! ✨`;
}

function ensureBotChannel() {
  let botUser = db.prepare("SELECT * FROM users WHERE username = 'MuzikCanliBot' LIMIT 1").get();
  if (!botUser) {
    const hash = bcrypt.hashSync(crypto.randomBytes(16).toString('hex'), 6);
    const r = db.prepare(
      "INSERT INTO users (username, display_name, email, password_hash, role) VALUES (?, ?, ?, ?, 'bot')"
    ).run('MuzikCanliBot', '🤖 MüzikCanlı Bot', 'bot@muzikcanli.local', hash);
    botUser = getUserById(r.lastInsertRowid);
  }

  let botStream = db.prepare('SELECT * FROM streams WHERE streamer_id = ? LIMIT 1').get(botUser.id);
  if (!botStream) {
    const r = db.prepare(`
      INSERT INTO streams (streamer_id, title, description, theme_type, theme_value, pinned_message, is_active)
      VALUES (?, ?, ?, 'turkey', '34', ?, 1)
    `).run(
      botUser.id,
      '🤖 MüzikCanlı TR — Sistem Tanıtım & Rehber Kanalı',
      'Hoş geldiniz! Bu bot kanalı platformun tüm özelliklerini 7/24 tanıtır. Bağış yap, şarkı veya sosyal medya linki gönder, kendi yayınını aç!',
      '🎵 Bağış & Şarkı İsteği • 🔗 YouTube/Spotify/Instagram/TikTok/X • 🎨 81 İl Teması • 📹 Canlı Görüntülü Görüşme!'
    );
    botStream = db.prepare('SELECT * FROM streams WHERE id = ?').get(r.lastInsertRowid);

    // 1 dakikalık tanıtım videosu ekle
    db.prepare(`
      INSERT INTO song_queue (stream_id, donor_username, amount, artist, title, video_id, duration, status)
      VALUES (?, ?, 0, ?, ?, ?, ?, 'playing')
    `).run(botStream.id, '🤖 MüzikCanlı Bot', 'MüzikCanlı TR', '1 Dakikalık Sistem Tanıtım Videosu', 'url:/intro.html', '1:00');

    // Tanıtım sohbet mesajları
    const introMsgs = [
      '👋 MüzikCanlı TR platformuna hoş geldiniz! Ben sistem tanıtım botuyum.',
      '💰 Sağ taraftan "Bağış & Şarkı" sekmesine tıklayıp 1 TL - 1.000.000 TL arası bağışla YouTube, Spotify, Instagram, TikTok, Facebook, X veya fotoğraf linki gönderebilirsiniz!',
      '🎙️ Lobiye dönüp "Yeni Yayın Aç" diyerek kendi canlı müzik yayınınızı başlatabilir, 81 ilin manzarasından arka tema seçebilir ve canlı görüntülü görüşme açabilirsiniz.',
      '⚙️ Sağ üstteki Ayarlar butonundan görünen adınızı, kullanıcı adınızı ve şifrenizi istediğiniz zaman güncelleyebilirsiniz. İyi eğlenceler!'
    ];
    const insMsg = db.prepare(
      "INSERT INTO messages (stream_id, user_id, username, display_name, role, content) VALUES (?, ?, ?, ?, 'streamer', ?)"
    );
    for (const m of introMsgs) {
      insMsg.run(botStream.id, botUser.id, botUser.username, botUser.display_name, m);
    }
  } else if (!botStream.is_active) {
    db.prepare('UPDATE streams SET is_active = 1 WHERE id = ?').run(botStream.id);
  }
  return botStream.id;
}
const BOT_STREAM_ID = ensureBotChannel();

// Aktif yayınlarda yayıncı yoksa 5 dakika içinde otomatik olarak sonlandır (Bot kanalı hariç)
const INACTIVE_STREAM_TIMEOUT_MS = 5 * 60 * 1000;
setInterval(() => {
  const activeRows = db.prepare('SELECT id, streamer_id FROM streams WHERE is_active = 1').all();
  let changed = false;

  for (const s of activeRows) {
    if (s.id === BOT_STREAM_ID) continue;
    const room = io.sockets.adapter.rooms.get(`stream:${s.id}`);
    let streamerPresent = false;
    if (room) {
      for (const sid of room) {
        const sock = io.sockets.sockets.get(sid);
        if (sock && sock.userId === s.streamer_id) {
          streamerPresent = true;
          break;
        }
      }
    }

    if (!streamerPresent) {
      if (!streamEmptySince.has(s.id)) {
        streamEmptySince.set(s.id, Date.now());
      } else if (Date.now() - streamEmptySince.get(s.id) >= INACTIVE_STREAM_TIMEOUT_MS) {
        db.prepare('UPDATE streams SET is_active = 0 WHERE id = ?').run(s.id);
        io.to(`stream:${s.id}`).emit('stream:ended', { streamId: s.id });
        streamEmptySince.delete(s.id);
        changed = true;
        console.log(`[OTOMATİK KAPATMA] Yayın #${s.id} 5 dakika boyunca yayıncısız kaldığı için kapatıldı.`);
      }
    } else {
      streamEmptySince.delete(s.id);
    }
  }

  if (changed) {
    io.emit('streams:list', getActiveStreams());
  }
}, 15000);

const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => {
  console.log(`Bağış & Şarkı Platformu çalışıyor: http://localhost:${PORT}`);
});
