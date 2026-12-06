const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'platform.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    display_name TEXT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'viewer',
    youtube_account TEXT DEFAULT '',
    spotify_account TEXT DEFAULT '',
    can_hide_messages INTEGER DEFAULT 0,
    can_timeout INTEGER DEFAULT 0,
    in_stream INTEGER DEFAULT 0,
    muted_until INTEGER DEFAULT 0,
    stream_banned INTEGER DEFAULT 0,
    perm_banned INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS streams (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    streamer_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    theme_type TEXT DEFAULT 'classic',
    theme_value TEXT DEFAULT 'dark',
    pinned_message TEXT DEFAULT '',
    likes INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    stream_id INTEGER DEFAULT 1,
    user_id INTEGER,
    username TEXT NOT NULL,
    display_name TEXT,
    role TEXT NOT NULL DEFAULT 'viewer',
    content TEXT NOT NULL,
    is_donation INTEGER DEFAULT 0,
    donation_amount REAL DEFAULT 0,
    song_artist TEXT,
    song_title TEXT,
    song_video_id TEXT,
    song_artwork TEXT,
    hidden_from_viewers INTEGER DEFAULT 0,
    hidden_by TEXT,
    deleted INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS song_queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    stream_id INTEGER DEFAULT 1,
    donor_username TEXT NOT NULL,
    amount REAL NOT NULL DEFAULT 0,
    artist TEXT NOT NULL,
    title TEXT NOT NULL,
    video_id TEXT DEFAULT '',
    duration TEXT DEFAULT '',
    artwork TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS library_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    original_name TEXT NOT NULL,
    stored_name TEXT NOT NULL,
    mime_type TEXT DEFAULT '',
    file_size INTEGER DEFAULT 0,
    url TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS stream_moderators (
    stream_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    PRIMARY KEY (stream_id, user_id)
  );

  CREATE TABLE IF NOT EXISTS friendships (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    requester_id INTEGER NOT NULL,
    addressee_id INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(requester_id, addressee_id)
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS follows (
    follower_id INTEGER NOT NULL,
    following_id INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (follower_id, following_id)
  );

  CREATE TABLE IF NOT EXISTS direct_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sender_id INTEGER NOT NULL,
    receiver_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS stream_recordings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    stored_name TEXT NOT NULL,
    url TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS withdrawal_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    iban TEXT NOT NULL,
    iban_holder TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    note TEXT DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// Mevcut veritabanı varsa eksik kolonları güvenle ekle
const migrations = [
  "ALTER TABLE users ADD COLUMN display_name TEXT",
  "ALTER TABLE users ADD COLUMN youtube_account TEXT DEFAULT ''",
  "ALTER TABLE users ADD COLUMN spotify_account TEXT DEFAULT ''",
  "ALTER TABLE users ADD COLUMN can_manage_polls INTEGER DEFAULT 0",
  "ALTER TABLE users ADD COLUMN can_manage_filters INTEGER DEFAULT 0",
  "ALTER TABLE messages ADD COLUMN stream_id INTEGER DEFAULT 1",
  "ALTER TABLE messages ADD COLUMN display_name TEXT",
  "ALTER TABLE messages ADD COLUMN song_video_id TEXT",
  "ALTER TABLE song_queue ADD COLUMN stream_id INTEGER DEFAULT 1",
  "ALTER TABLE song_queue ADD COLUMN video_id TEXT DEFAULT ''",
  "ALTER TABLE song_queue ADD COLUMN duration TEXT DEFAULT ''",
  "ALTER TABLE streams ADD COLUMN auto_profanity_filter INTEGER DEFAULT 1",
  "ALTER TABLE streams ADD COLUMN manual_blocked_words TEXT DEFAULT '[]'",
  "ALTER TABLE streams ADD COLUMN slow_mode_seconds INTEGER DEFAULT 0",
  "ALTER TABLE streams ADD COLUMN donation_goal REAL DEFAULT 0",
  "ALTER TABLE streams ADD COLUMN donation_goal_title TEXT DEFAULT 'Bağış Hedefi'",
  "ALTER TABLE streams ADD COLUMN chat_locked INTEGER DEFAULT 0",
  "ALTER TABLE streams ADD COLUMN quality TEXT DEFAULT 'default'",
  "ALTER TABLE streams ADD COLUMN delay_seconds INTEGER DEFAULT 3",
  "ALTER TABLE users ADD COLUMN avatar_url TEXT DEFAULT ''",
  "ALTER TABLE users ADD COLUMN about_me TEXT DEFAULT ''",
  "ALTER TABLE users ADD COLUMN full_name TEXT DEFAULT ''",
  "ALTER TABLE users ADD COLUMN gender TEXT DEFAULT ''",
  "ALTER TABLE users ADD COLUMN city TEXT DEFAULT ''",
  "ALTER TABLE library_items ADD COLUMN stream_id INTEGER DEFAULT 0",
  "ALTER TABLE library_items ADD COLUMN sender_name TEXT DEFAULT ''",
  "ALTER TABLE library_items ADD COLUMN status TEXT DEFAULT 'approved'",
  "ALTER TABLE messages ADD COLUMN deleted_by TEXT DEFAULT ''",
  "ALTER TABLE users ADD COLUMN iban TEXT DEFAULT ''",
  "ALTER TABLE users ADD COLUMN iban_holder TEXT DEFAULT ''"
];
for (const sql of migrations) {
  try { db.exec(sql); } catch (_) {}
}

// Varsayılan ayarları ekle
const defaultSettings = {
  auto_profanity_filter: 'true',
  manual_blocked_words: JSON.stringify([]),
  slow_mode_seconds: '3'
};
const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
for (const [k, v] of Object.entries(defaultSettings)) {
  insertSetting.run(k, v);
}

// Tek ve özel ana Yönetici hesabını garanti altına al (Yönetici / Emre1010)
const existingAdmin = db.prepare("SELECT id FROM users WHERE role = 'streamer' LIMIT 1").get();
if (!existingAdmin) {
  const hash = bcrypt.hashSync('Emre1010', 10);
  db.prepare(
    "INSERT OR IGNORE INTO users (username, display_name, email, password_hash, role) VALUES (?, ?, ?, ?, 'streamer')"
  ).run('Yönetici', 'Yönetici', 'emreyilmazes26@gmail.com', hash);
} else {
  db.prepare("UPDATE users SET username = 'Yönetici', display_name = 'Yönetici', email = 'emreyilmazes26@gmail.com' WHERE id = ?").run(existingAdmin.id);
}

function getSettings() {
  const rows = db.prepare('SELECT key, value FROM settings').all();
  const map = {};
  for (const r of rows) map[r.key] = r.value;
  return {
    autoProfanityFilter: map.auto_profanity_filter === 'true',
    manualBlockedWords: JSON.parse(map.manual_blocked_words || '[]'),
    slowModeSeconds: Number(map.slow_mode_seconds || 0)
  };
}

function setSetting(key, value) {
  db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(key, String(value));
}

module.exports = {
  db,
  getSettings,
  setSetting
};
