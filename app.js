let token = localStorage.getItem('platform_token') || '';
let socket = null;
let currentUser = null;
let activeStreams = [];
let currentStream = null;
let isStreamOwner = false;
let isCurrentStreamMod = false;
let streamModIds = [];
let currentSettings = { autoProfanityFilter: true, manualBlockedWords: [], slowModeSeconds: 0 };
let allUsers = [];
let messages = [];
let queueState = { playing: null, approved: [], pending: [], played: [], playback: { isPlaying: true, positionSec: 0 } };
let composerMode = 'message';
let donationPaymentMode = 'demo'; // 'demo' | 'real'
let selectedSong = null;
let sfxEnabled = true;
let vibrateEnabled = true;
let streamSounds = { memberMsg: 'pop', guestMsg: 'beep', smallDon: 'coin', midDon: 'melody', bigDon: 'royal' };

function getDonationVisual(amount) {
  const a = Number(amount || 0);
  if (a <= 10) return { icon: '🪙', label: 'Bozuk Para' };
  if (a <= 100) return { icon: '💵', label: 'Kağıt Para' };
  if (a <= 500) return { icon: '🌯', label: 'Tavuk Dürüm' };
  if (a <= 2000) return { icon: '🎧', label: 'Kulaklık' };
  if (a <= 5000) return { icon: '🟡', label: 'Yuvarlak Altın' };
  if (a <= 10000) return { icon: '🟨', label: 'Külçe Altın' };
  if (a <= 50000) return { icon: '🏍️', label: 'Motosiklet' };
  if (a <= 100000) return { icon: '🔫', label: 'Keleş' };
  return { icon: '🚀', label: 'S-400' };
}

function isVideoAvatar(url) {
  return /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(String(url || ''));
}

function renderAvatarTag(url, sizePx = 22, extraStyle = '') {
  if (!url) return '';
  if (isVideoAvatar(url)) {
    return `<video src="${escapeHtml(url)}" autoplay loop muted playsinline style="width:${sizePx}px;height:${sizePx}px;border-radius:50%;object-fit:cover;vertical-align:middle;${extraStyle}"></video>`;
  }
  return `<img src="${escapeHtml(url)}" style="width:${sizePx}px;height:${sizePx}px;border-radius:50%;object-fit:cover;vertical-align:middle;${extraStyle}" />`;
}

// YouTube IFrame Player
let ytReady = false;
let ytPlayer = null;
let loadedVideoId = null;

window.onYouTubeIframeAPIReady = () => {
  ytReady = true;
  if (queueState.playing?.video_id && !String(queueState.playing.video_id).startsWith('url:')) {
    loadedVideoId = null;
    loadYouTubeVideo(queueState.playing.video_id, queueState.playback);
  }
};

let photoAutoNextTimer = null;

function extractYouTubeId(url) {
  const m = String(url || '').match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

function isImageUrl(url) {
  return /\.(jpe?g|png|gif|webp|bmp|avif)(\?.*)?$/i.test(String(url || '').trim());
}

function isDirectVideoUrl(url) {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(String(url || '').trim());
}

function adjustPlayerSize(mode) {
  const wrapper = document.getElementById('player-wrapper');
  if (!wrapper) return;
  if (mode === 'tall') {
    wrapper.style.aspectRatio = 'auto';
    wrapper.style.minHeight = '700px';
    wrapper.style.height = '75vh';
  } else {
    wrapper.style.aspectRatio = '16 / 9';
    wrapper.style.minHeight = '';
    wrapper.style.height = '';
  }
}

function renderExternalMedia(rawUrl) {
  const host = document.getElementById('yt-iframe-host');
  if (ytPlayer && ytPlayer.destroy) {
    try { ytPlayer.destroy(); } catch (_) {}
    ytPlayer = null;
  }
  if (photoAutoNextTimer) {
    clearTimeout(photoAutoNextTimer);
    photoAutoNextTimer = null;
  }

  const url = rawUrl.replace(/^url:/, '').trim();

  // 1. Fotoğraf ise: 10 saniye ekranda göster, sonra otomatik sonrakine geç
  if (isImageUrl(url)) {
    adjustPlayerSize('normal');
    host.innerHTML = `
      <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#000;position:relative;">
        <img src="${escapeHtml(url)}" alt="Bağış Fotoğrafı" onload="if(this.naturalHeight > this.naturalWidth){ adjustPlayerSize('tall'); }" style="max-width:100%;max-height:100%;object-fit:contain;" />
        <div style="position:absolute;bottom:14px;right:14px;background:rgba(0,0,0,0.75);color:#fff;padding:6px 12px;border-radius:999px;font-size:0.85rem;font-weight:700;">🖼️ Fotoğraf (10 sn sonra sıradakine geçer)</div>
      </div>`;
    if (isStreamOwner) {
      photoAutoNextTimer = setTimeout(() => socket.emit('song:next'), 10000);
    }
    return;
  }

  // 2. Doğrudan Video (.mp4 / .webm)
  if (isDirectVideoUrl(url)) {
    adjustPlayerSize('normal');
    host.innerHTML = `<video id="direct-media-video" src="${escapeHtml(url)}" controls autoplay playsinline style="width:100%;height:100%;background:#000;"></video>`;
    const vid = document.getElementById('direct-media-video');
    if (vid) {
      vid.onloadedmetadata = () => {
        if (vid.videoHeight > vid.videoWidth) adjustPlayerSize('tall');
      };
      if (isStreamOwner) vid.onended = () => socket.emit('song:next');
    }
    return;
  }

  // 2b. PDF Dosyası
  if (/\.pdf(\?.*)?$/i.test(url)) {
    adjustPlayerSize('tall');
    host.innerHTML = `<iframe src="${escapeHtml(url)}" width="100%" height="100%" style="border:0;background:#111;"></iframe>`;
    return;
  }

  // 2c. Office Dosyaları (Word, Excel, PowerPoint) — Office Web Viewer + İndir/Aç
  if (/\.(docx?|xlsx?|pptx?)(\?.*)?$/i.test(url)) {
    adjustPlayerSize('tall');
    const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;
    const officeViewer = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fullUrl)}`;
    host.innerHTML = `
      <div style="width:100%;height:100%;position:relative;background:#111;">
        <iframe src="${officeViewer}" width="100%" height="100%" style="border:0;width:100%;height:100%;"></iframe>
        <a href="${escapeHtml(fullUrl)}" target="_blank" rel="noopener" class="btn small primary" style="position:absolute;bottom:10px;right:10px;z-index:5;">📄 Dosyayı İndir / Aç</a>
      </div>`;
    return;
  }

  // 2d. Doğrudan Ses (.mp3 / .wav / .m4a)
  if (/\.(mp3|wav|m4a|flac)(\?.*)?$/i.test(url)) {
    adjustPlayerSize('normal');
    host.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:radial-gradient(circle,#1e1e2e,#0a0a0a);">
        <div style="font-size:4rem;">🎵</div>
        <audio id="direct-media-video" src="${escapeHtml(url)}" controls autoplay style="width:80%;max-width:520px;"></audio>
      </div>`;
    const aud = document.getElementById('direct-media-video');
    if (aud && isStreamOwner) aud.onended = () => socket.emit('song:next');
    return;
  }

  // 3. Spotify Embed
  if (/open\.spotify\.com/i.test(url)) {
    adjustPlayerSize('normal');
    const embedUrl = url.replace('open.spotify.com/', 'open.spotify.com/embed/').split('?')[0];
    host.innerHTML = `<iframe src="${escapeHtml(embedUrl)}" width="100%" height="100%" style="border:0;border-radius:12px;" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
    return;
  }

  // 4. Instagram Embed (Reels / Reel / Post / TV) — dikey olduğu için ekranı büyüt
  const igMatch = url.match(/instagram\.com\/(p|reels?|tv)\/([^/?#]+)/i);
  if (igMatch) {
    adjustPlayerSize('tall');
    const igType = igMatch[1].toLowerCase() === 'reels' ? 'reel' : igMatch[1].toLowerCase();
    const igId = igMatch[2];
    host.innerHTML = `<iframe src="https://www.instagram.com/${igType}/${encodeURIComponent(igId)}/embed" width="100%" height="100%" style="border:0;background:#000;" allowfullscreen allow="autoplay; encrypted-media"></iframe>`;
    return;
  }

  // 5. Facebook Video Embed
  if (/facebook\.com|fb\.watch/i.test(url)) {
    adjustPlayerSize('normal');
    const embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true`;
    host.innerHTML = `<iframe src="${embedUrl}" width="100%" height="100%" style="border:0;overflow:hidden;" scrolling="no" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>`;
    return;
  }

  // 6. X (Twitter) Embed
  if (/(x\.com|twitter\.com)\/.+\/status\/\d+/i.test(url)) {
    adjustPlayerSize('tall');
    host.innerHTML = `<iframe src="https://twitframe.com/show?url=${encodeURIComponent(url)}" width="100%" height="100%" style="border:0;background:#000;" allowfullscreen></iframe>`;
    return;
  }

  // 6b. TikTok Video Embed — dikey olduğu için ekranı büyüt
  const ttMatch = url.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/i);
  if (ttMatch) {
    adjustPlayerSize('tall');
    host.innerHTML = `<iframe src="https://www.tiktok.com/embed/v2/${ttMatch[1]}" width="100%" height="100%" style="border:0;background:#000;" allowfullscreen allow="autoplay; encrypted-media"></iframe>`;
    return;
  }

  // 7. Diğer tüm harici bağlantıları doğrudan ekranda iframe ile göster + köşede aç butonu
  adjustPlayerSize('tall');
  host.innerHTML = `
    <div style="width:100%;height:100%;position:relative;background:#000;">
      <iframe src="${escapeHtml(url)}" width="100%" height="100%" style="border:0;width:100%;height:100%;" allowfullscreen allow="autoplay; encrypted-media"></iframe>
      <a href="${escapeHtml(url)}" target="_blank" rel="noopener" class="btn small primary" style="position:absolute;bottom:10px;right:10px;z-index:5;">Yeni Sekmede Aç ↗</a>
    </div>`;
}

function loadYouTubeVideo(videoId, playback) {
  const placeholder = document.getElementById('yt-player-placeholder');
  const host = document.getElementById('yt-iframe-host');
  if (!videoId) {
    placeholder.classList.remove('hidden');
    if (photoAutoNextTimer) { clearTimeout(photoAutoNextTimer); photoAutoNextTimer = null; }
    if (ytPlayer && ytPlayer.stopVideo) {
      try { ytPlayer.stopVideo(); } catch (_) {}
    }
    loadedVideoId = null;
    return;
  }
  placeholder.classList.add('hidden');

  // Harici platform linki (Spotify, Instagram, Facebook, X, Fotoğraf, MP4)
  if (String(videoId).startsWith('url:')) {
    if (loadedVideoId !== videoId) {
      loadedVideoId = videoId;
      renderExternalMedia(videoId);
    }
    return;
  }
  adjustPlayerSize('normal');

  // Gecikme (3-10 sn) SADECE izleyicilere uygulanır; yayını yapan kişi 0 gecikme ile izler
  const isCreatorHere = currentStream && currentStream.streamer_id === currentUser?.id;
  const delaySec = Math.max(3, Math.min(10, Number(currentStream?.delay_seconds) || 3));
  const rawStart = Math.floor(playback?.positionSec || 0);
  const startSec = isCreatorHere ? rawStart : Math.max(0, rawStart - delaySec);
  if (!ytReady || typeof YT === 'undefined' || !YT.Player) {
    if (loadedVideoId !== videoId) {
      loadedVideoId = videoId;
      host.innerHTML = `<iframe id="yt-fallback-iframe" width="100%" height="100%" src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&start=${startSec}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;"></iframe>`;
    }
    return;
  }

  if (ytPlayer && loadedVideoId === videoId && typeof ytPlayer.playVideo === 'function') {
    try {
      if (typeof playback?.volume === 'number' && ytPlayer.setVolume) ytPlayer.setVolume(playback.volume);
      if (playback?.isPlaying) ytPlayer.playVideo();
      else ytPlayer.pauseVideo();
      return;
    } catch (_) {}
  }

  loadedVideoId = videoId;
  if (ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
    try {
      ytPlayer.loadVideoById({ videoId, startSeconds: startSec });
      if (typeof playback?.volume === 'number' && ytPlayer.setVolume) ytPlayer.setVolume(playback.volume);
      if (playback && !playback.isPlaying) ytPlayer.pauseVideo();
      return;
    } catch (_) {
      try { ytPlayer.destroy(); } catch (_) {}
      ytPlayer = null;
    }
  }

  host.innerHTML = '<div id="yt-player-el" style="width:100%;height:100%;"></div>';
  ytPlayer = new YT.Player('yt-player-el', {
    width: '100%',
    height: '100%',
    videoId,
    playerVars: {
      autoplay: 1,
      playsinline: 1,
      controls: isStreamOwner ? 1 : 1,
      rel: 0,
      modestbranding: 1,
      origin: window.location.origin,
      start: startSec
    },
    events: {
      onReady: (e) => {
        if (typeof playback?.volume === 'number') e.target.setVolume(playback.volume);
        if (startSec > 1 && e.target.seekTo) e.target.seekTo(startSec, true);
        if (playback && !playback.isPlaying) {
          e.target.pauseVideo();
        } else {
          e.target.playVideo();
          // Mac/Safari/Chrome otomatik oynatma engellerse sessiz başlatıp kullanıcıya ses açma imkanı ver
          setTimeout(() => {
            try {
              if (e.target.getPlayerState() !== YT.PlayerState.PLAYING) {
                e.target.mute();
                e.target.playVideo();
                showToast('🔊 Tarayıcı sesi otomatik kapattı — videonun sesini açabilirsiniz.');
              }
            } catch (_) {}
          }, 1200);
        }
      },
      onStateChange: (e) => {
        if (!isStreamOwner) return;
        if (e.data === YT.PlayerState.ENDED) {
          socket.emit('song:next');
        } else if (e.data === YT.PlayerState.PAUSED) {
          const pos = e.target.getCurrentTime ? e.target.getCurrentTime() : 0;
          socket.emit('song:playback', { isPlaying: false, positionSec: pos });
        } else if (e.data === YT.PlayerState.PLAYING) {
          const pos = e.target.getCurrentTime ? e.target.getCurrentTime() : 0;
          socket.emit('song:playback', { isPlaying: true, positionSec: pos });
        }
      }
    }
  });
}

// Helpers
const $ = (id) => document.getElementById(id);
function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function showToast(text) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  $('toast-container').appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

// ==================== THEME ENGINE (Yayın Açılan İl + Klasik Temalar) ====================
function applyBackgroundTheme(themeType, themeValue) {
  const badge = $('province-badge');
  if (themeType === 'turkey') {
    const prov = (window.TURKEY_PROVINCES || []).find((p) => p.plate === themeValue || p.name === themeValue);
    if (prov) {
      document.body.style.background = `linear-gradient(135deg, ${prov.colors[0]} 0%, #0f0f0f 55%, ${prov.colors[1]} 100%)`;
      badge.textContent = `📍 Yayın İli: ${prov.plate} ${prov.name}`;
      badge.classList.remove('hidden');
      return;
    }
  }
  badge.classList.add('hidden');
  const map = {
    dark: '#0f0f0f',
    purple: 'linear-gradient(135deg, #1b0c2e, #0f0f0f 60%, #3b1053)',
    ocean: 'linear-gradient(135deg, #071e3d, #0f0f0f 60%, #1f4287)',
    sunset: 'linear-gradient(135deg, #2c0e1e, #0f0f0f 60%, #7a2e2e)'
  };
  document.body.style.background = map[themeValue] || '#0f0f0f';
}

function renderProvincesGrid() {}

window.applyTheme = (themeType, themeValue) => {
  applyBackgroundTheme(themeType, themeValue);
  if (isStreamOwner && socket) {
    socket.emit('stream:set_theme', { themeType, themeValue });
    showToast('Yayın arka teması güncellendi!');
  }
};

// ==================== AUTH ====================
$('tab-login').onclick = () => {
  $('tab-login').classList.add('active');
  $('tab-register').classList.remove('active');
  $('login-form').classList.remove('hidden');
  $('register-form').classList.add('hidden');
  $('auth-error').classList.add('hidden');
};
$('tab-register').onclick = () => {
  $('tab-register').classList.add('active');
  $('tab-login').classList.remove('active');
  $('register-form').classList.remove('hidden');
  $('login-form').classList.add('hidden');
  $('auth-error').classList.add('hidden');
};

$('login-form').onsubmit = async (e) => {
  e.preventDefault();
  $('auth-error').classList.add('hidden');
  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      identifier: $('login-identifier').value.trim(),
      password: $('login-password').value
    })
  });
  const data = await res.json();
  if (!res.ok) {
    $('auth-error').textContent = data.error || 'Giriş başarısız.';
    $('auth-error').classList.remove('hidden');
    return;
  }
  token = data.token;
  currentUser = data.user;
  localStorage.setItem('platform_token', token);
  connectSocketAndShowLobby();
};

$('register-form').onsubmit = async (e) => {
  e.preventDefault();
  $('auth-error').classList.add('hidden');
  const res = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      displayName: $('reg-displayname').value.trim(),
      username: $('reg-username').value.trim(),
      email: $('reg-email').value.trim(),
      password: $('reg-password').value
    })
  });
  const data = await res.json();
  if (!res.ok) {
    $('auth-error').textContent = data.error || 'Kayıt başarısız.';
    $('auth-error').classList.remove('hidden');
    return;
  }
  token = data.token;
  currentUser = data.user;
  localStorage.setItem('platform_token', token);
  connectSocketAndShowLobby();
};

$('forgot-password-btn').onclick = () => {
  $('forgot-box').classList.toggle('hidden');
  $('auth-error').classList.add('hidden');
  $('auth-success').classList.add('hidden');
};

$('forgot-send-btn').onclick = async () => {
  const email = $('forgot-email-input').value.trim();
  if (!email) return;
  $('auth-error').classList.add('hidden');
  $('auth-success').classList.add('hidden');
  $('forgot-send-btn').disabled = true;
  $('forgot-send-btn').textContent = 'Gönderiliyor...';
  try {
    const res = await fetch('/api/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (!res.ok) {
      $('auth-error').textContent = data.error || 'Şifre gönderilemedi.';
      $('auth-error').classList.remove('hidden');
    } else {
      $('auth-success').textContent = '✅ Yeni şifreniz e-posta adresinize gönderildi! Gelen kutunuzu (ve Spam klasörünü) kontrol edin.';
      $('auth-success').classList.remove('hidden');
      $('forgot-box').classList.add('hidden');
    }
  } catch (_) {
    $('auth-error').textContent = 'Sunucuya bağlanılamadı.';
    $('auth-error').classList.remove('hidden');
  } finally {
    $('forgot-send-btn').disabled = false;
    $('forgot-send-btn').textContent = 'Yeni Şifreyi E-postaya Gönder';
  }
};

$('guest-login-btn').onclick = async () => {
  $('auth-error').classList.add('hidden');
  const res = await fetch('/api/guest', { method: 'POST' });
  const data = await res.json();
  if (!res.ok) {
    $('auth-error').textContent = data.error || 'Misafir girişi başarısız.';
    $('auth-error').classList.remove('hidden');
    return;
  }
  token = data.token;
  currentUser = data.user;
  localStorage.setItem('platform_token', token);
  connectSocketAndShowLobby();
};

$('logout-btn').onclick = () => {
  localStorage.removeItem('platform_token');
  token = '';
  currentUser = null;
  if (socket) socket.disconnect();
  $('topbar').classList.add('hidden');
  $('lobby-screen').classList.add('hidden');
  $('stream-screen').classList.add('hidden');
  $('auth-screen').classList.remove('hidden');
  document.body.style.background = '#0f0f0f';
};

// ==================== SOCKET & LOBBY ====================
function showLobby() {
  if (typeof cleanupRtc === 'function') cleanupRtc();
  if (socket && currentStream) socket.emit('stream:leave');
  currentStream = null;
  isStreamOwner = false;
  if (ytPlayer && ytPlayer.stopVideo) ytPlayer.stopVideo();
  document.body.style.background = '#0f0f0f';

  $('auth-screen').classList.add('hidden');
  $('stream-screen').classList.add('hidden');
  $('topbar').classList.remove('hidden');
  $('lobby-screen').classList.remove('hidden');
  $('lobby-welcome-name').textContent = `@${currentUser?.username || ''}`;
  $('top-user-name').textContent = `@${currentUser?.username || 'Ayarlar'}`;

  // Misafir kullanıcılar sadece izleyici olabilir (yayın açamaz, hesap ayarlarına giremez)
  const isGuest = currentUser?.role === 'guest';
  $('choose-streamer-card').classList.toggle('hidden', isGuest);
  $('top-create-stream-btn').classList.toggle('hidden', isGuest);
  $('open-settings-btn').classList.toggle('hidden', isGuest);
  if (isGuest) $('create-stream-box').classList.add('hidden');

  fetchActiveStreams();
}

async function fetchActiveStreams() {
  const res = await fetch('/api/streams');
  const data = await res.json();
  activeStreams = data.streams || [];
  renderLobbyStreams();
}

function renderLobbyStreams(filter = '') {
  const q = filter.trim().toLocaleLowerCase('tr-TR');
  const list = activeStreams.filter(
    (s) => !q || s.title.toLocaleLowerCase('tr-TR').includes(q) || s.streamer_display_name.toLocaleLowerCase('tr-TR').includes(q)
  );
  $('lobby-stream-count').textContent = activeStreams.length;
  $('active-streams-count').textContent = list.length;

  const grid = $('active-streams-grid');
  if (list.length === 0) {
    grid.innerHTML = '<div class="muted">Şu an aktif yayın yok. "Yeni Yayın Aç" butonuna tıklayarak ilk yayını başlatabilirsin!</div>';
    return;
  }

  grid.innerHTML = list
    .map((s) => {
      let bg = 'linear-gradient(135deg, #1f1f1f, #3a1c71)';
      let themeLabel = 'Klasik Tema';
      if (s.theme_type === 'turkey') {
        const p = (window.TURKEY_PROVINCES || []).find((x) => x.plate === s.theme_value);
        if (p) {
          bg = `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})`;
          themeLabel = `🇹🇷 ${p.name}`;
        }
      }
      return `
      <div class="stream-card" onclick="joinStream(${s.id})">
        <div class="stream-thumb" style="background:${bg}">
          <div style="display:flex;justify-content:space-between;">
            <span class="pill-tag" style="margin:0;${s.streamer_username === 'MuzikCanliBot' ? 'background:#2979ff;' : ''}">${s.streamer_username === 'MuzikCanliBot' ? '📘 ÖĞRETİCİ' : '🔴 CANLI'}</span>
            <span class="chip" style="background:rgba(0,0,0,0.6);">👀 ${s.viewer_count}</span>
          </div>
          <div style="font-size:0.8rem;background:rgba(0,0,0,0.65);padding:4px 8px;border-radius:6px;">
            ${s.now_playing ? `🎵 ${escapeHtml(s.now_playing.title)}` : themeLabel}
          </div>
        </div>
        <div class="stream-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div>
              <div class="stream-card-title">${escapeHtml(s.title)}</div>
              <div class="muted">${escapeHtml(s.streamer_display_name)} • ${themeLabel}</div>
            </div>
            ${
              currentUser?.role === 'streamer' && s.streamer_username !== 'MuzikCanliBot'
                ? `<button class="btn small danger" onclick="event.stopPropagation(); adminEndStream(${s.id})">Kapat</button>`
                : ''
            }
          </div>
        </div>
      </div>
    `;
    })
    .join('');
}

$('go-lobby-btn').onclick = showLobby;
$('refresh-streams-btn').onclick = fetchActiveStreams;
$('choose-viewer-card').onclick = () => {
  $('create-stream-box').classList.add('hidden');
  $('active-streams-grid').scrollIntoView({ behavior: 'smooth' });
};
function syncDefaultStreamProvince() {
  const sel = $('new-stream-province');
  if (!sel || !window.TURKEY_PROVINCES || !currentUser?.city) return;
  const q = currentUser.city.trim().toLocaleLowerCase('tr-TR');
  const match = window.TURKEY_PROVINCES.find(
    (p) => p.name.toLocaleLowerCase('tr-TR') === q || p.plate === q || p.name.toLocaleLowerCase('tr-TR').includes(q)
  );
  if (match) sel.value = match.plate;
}

$('choose-streamer-card').onclick = () => {
  syncDefaultStreamProvince();
  $('create-stream-box').classList.remove('hidden');
};
$('top-create-stream-btn').onclick = () => {
  showLobby();
  syncDefaultStreamProvince();
  $('create-stream-box').classList.remove('hidden');
};
$('close-create-stream-btn').onclick = () => $('create-stream-box').classList.add('hidden');

// Yeni Yayın Aç formundaki 81 il açılır listesini doldur
(function populateProvinceSelect() {
  const sel = $('new-stream-province');
  if (!sel || !window.TURKEY_PROVINCES) return;
  sel.innerHTML = window.TURKEY_PROVINCES
    .map((p) => `<option value="${p.plate}" ${p.plate === '34' ? 'selected' : ''}>${p.plate} - ${p.name}</option>`)
    .join('');
})();

let pendingStreamPayload = null;
let tutStepIndex = 0;
let tutHighlightedEl = null;
let tutArrowEl = null;

const TUTORIAL_STEPS = [
  { target: '#streamer-player-bar', icon: '🎵', title: '1. Şarkı & Medya Kontrolü', desc: 'Buradan Geri/Oynat/İleri, Ses ve Rastgele Şarkı kontrollerini yönetebilir; YouTube, Instagram, TikTok veya Spotify linki yapıştırıp "▶ Yayınla" diyebilirsiniz.' },
  { target: '#pinned-pending-card', icon: '💰', title: '2. Gelen Bağış & Şarkı Onayı', desc: 'İzleyicilerden gelen şarkı istekleri videonun altında sabit kutuda görünür. Evet diyerek sıraya alabilir veya Hayır diyerek reddedebilirsiniz.' },
  { target: '#tab-btn-library', icon: '📚', title: '3. Medya Kitaplığı', desc: 'Bu sekmeden cihazınızdaki görsel, video, PDF, Word, Excel ve sunumları yükleyip tek tıkla ekranda yayınlayabilirsiniz.' },
  { target: '.yt-chat', icon: '💬', title: '4. Canlı Sohbet & Moderatör', desc: 'Sohbette bir mesaja dokunup Sabitle / Sil / Gizle yapabilir, kullanıcı adına dokunup o kişiyi bu yayında Moderatör yapabilirsiniz.' },
  { target: '#tab-btn-streamer', icon: '👑', title: '5. Yayıncı Paneli & Hazırsınız!', desc: 'Kırmızı çerçeveli Yayıncı Paneli sekmesinden bağış hedefi, ekran duyurusu, küfür filtresi ve tüm kullanıcı yönetimini yapabilirsiniz!' }
];

function clearTutorialHighlight() {
  document.body.style.overflow = '';
  if (tutHighlightedEl) {
    tutHighlightedEl.classList.remove('tut-highlight');
    tutHighlightedEl = null;
  }
  if (tutArrowEl) {
    tutArrowEl.remove();
    tutArrowEl = null;
  }
}

function renderTutorialStep() {
  clearTutorialHighlight();
  document.body.style.overflow = 'hidden';
  const s = TUTORIAL_STEPS[tutStepIndex];
  $('tut-step-badge').textContent = `Adım ${tutStepIndex + 1} / 5`;
  $('tut-icon').textContent = s.icon;
  $('tut-title').textContent = s.title;
  $('tut-desc').textContent = s.desc;
  $('tut-next-btn').textContent = tutStepIndex === 4 ? '🔴 Yayını Başlat' : `İleri (${tutStepIndex + 1}/5) ➡️`;

  const el = document.querySelector(s.target);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('tut-highlight');
    tutHighlightedEl = el;
    setTimeout(() => {
      if (!tutHighlightedEl) return;
      const rect = tutHighlightedEl.getBoundingClientRect();
      tutArrowEl = document.createElement('div');
      tutArrowEl.className = 'tut-arrow-badge';
      tutArrowEl.textContent = '⬇️ BURASI';
      tutArrowEl.style.left = `${Math.max(12, Math.min(window.innerWidth - 130, rect.left + rect.width / 2 - 55))}px`;
      tutArrowEl.style.top = `${Math.max(62, rect.top - 40)}px`;
      document.body.appendChild(tutArrowEl);
    }, 350);
  }
}

$('tut-cancel-btn').onclick = () => {
  clearTutorialHighlight();
  $('stream-tutorial-modal').classList.add('hidden');
  pendingStreamPayload = null;
};

$('tut-next-btn').onclick = () => {
  if (tutStepIndex < 4) {
    tutStepIndex += 1;
    renderTutorialStep();
    return;
  }
  clearTutorialHighlight();
  $('stream-tutorial-modal').classList.add('hidden');

  // Seçilen gecikme süresi kadar geri sayım (3 - 10 sn) ve yayın başlasın
  let rem = Math.max(3, Math.min(10, Number(currentStream?.delay_seconds) || 3));
  $('starting-countdown-num').textContent = rem;
  $('starting-overlay').classList.remove('hidden');

  const timer = setInterval(() => {
    rem -= 1;
    if (rem > 0) {
      $('starting-countdown-num').textContent = rem;
    } else {
      clearInterval(timer);
      $('starting-overlay').classList.add('hidden');
      showToast('🔴 Yayınınız resmen başladı! İyi yayınlar!');
    }
  }, 1000);
};

$('create-stream-form').onsubmit = async (e) => {
  e.preventDefault();
  const cat = $('new-stream-category')?.value || 'Müzik & Bağış';
  const rawDesc = $('new-stream-desc').value.trim();
  const initialGoal = Math.max(0, Number($('new-stream-goal')?.value) || 0);
  const payload = {
    title: $('new-stream-title').value.trim(),
    description: rawDesc ? `[${cat}] ${rawDesc}` : `[${cat}] Bağış yap, istediğin şarkıyı çaldır!`,
    themeType: 'turkey',
    themeValue: $('new-stream-province')?.value || '34',
    quality: $('new-stream-quality')?.value || 'hd720',
    delaySeconds: Math.max(3, Math.min(10, Number($('new-stream-delay')?.value) || 3))
  };

  const res = await fetch('/api/streams', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) return showToast(data.error || 'Yayın açılamadı.');
  $('create-stream-box').classList.add('hidden');
  joinStream(data.stream.id);
  if (initialGoal > 0) {
    setTimeout(() => socket.emit('stream:set_goal', { goal: initialGoal, title: 'Bağış Hedefi' }), 500);
  }
  // Yayın ekranına geçtikten hemen sonra ok işaretli 5 adımlı öğreticiyi başlat
  setTimeout(() => {
    tutStepIndex = 0;
    $('stream-tutorial-modal').style.background = 'rgba(0,0,0,0.45)';
    $('stream-tutorial-modal').classList.remove('hidden');
    renderTutorialStep();
  }, 700);
};

window.joinStream = (streamId) => {
  socket.emit('stream:join', { streamId }, (res) => {
    if (res?.error) showToast(res.error);
  });
};

window.adminEndStream = async (streamId) => {
  if (!confirm('Bu aktif yayını kapatmak istediğinize emin misiniz?')) return;
  const res = await fetch(`/api/streams/${streamId}/end`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (res.ok) {
    showToast('Yayın kapatıldı.');
    fetchActiveStreams();
  }
};

$('global-search-btn').onclick = () => renderLobbyStreams($('global-search-input').value);
$('global-search-input').addEventListener('input', (e) => renderLobbyStreams(e.target.value));

function connectSocketAndShowLobby() {
  if (socket) socket.disconnect();
  socket = io({ auth: { token } });

  socket.on('connect_error', (err) => {
    showToast(err.message || 'Bağlantı hatası.');
    $('logout-btn').click();
  });

  socket.on('streams:list', (list) => {
    activeStreams = list || [];
    renderLobbyStreams($('global-search-input').value);
  });

  socket.on('stream:state', (state) => {
    currentUser = state.user;
    currentStream = state.stream;
    currentStream.followerCount = state.followerCount || 0;
    currentStream.isFollowing = Boolean(state.isFollowing);
    isStreamOwner = state.isOwner;
    isCurrentStreamMod = Boolean(state.isStreamMod);
    streamModIds = state.streamModIds || [];
    currentSettings = state.settings;
    messages = state.messages || [];
    queueState = state.queue;
    allUsers = state.users || [];

    $('lobby-screen').classList.add('hidden');
    $('auth-screen').classList.add('hidden');
    $('topbar').classList.remove('hidden');
    $('stream-screen').classList.remove('hidden');

    renderStreamMeta();
    renderQueue();
    renderMessages();
    renderTopDonors(state.topDonors || []);
    renderStatsAndGoal(state.stats || { totalDonations: 0, totalMessages: 0, totalSongs: 0 });
    startUptimeTimer(currentStream.created_at);
    renderPoll(state.poll);
    renderUsers();
    renderSettings();
    applyBackgroundTheme(currentStream.theme_type, currentStream.theme_value);
  });

  let endingTimer = null;
  socket.on('stream:ending_countdown', ({ seconds }) => {
    let rem = Number(seconds || 3);
    $('ending-countdown-num').textContent = rem;
    $('ending-overlay').classList.remove('hidden');
    if (endingTimer) clearInterval(endingTimer);
    endingTimer = setInterval(() => {
      rem -= 1;
      if (rem > 0) {
        $('ending-countdown-num').textContent = rem;
      } else {
        clearInterval(endingTimer);
      }
    }, 1000);
  });

  socket.on('stream:ended', () => {
    if (endingTimer) clearInterval(endingTimer);
    $('ending-overlay').classList.add('hidden');
    showToast('Yayın sonlandırıldı.');
    showLobby();
  });

  socket.on('stream:viewers', ({ count }) => {
    $('stream-viewer-count').textContent = count;
  });

  socket.on('stream:theme_update', ({ themeType, themeValue }) => {
    applyBackgroundTheme(themeType, themeValue);
  });

  socket.on('stream:pinned_update', ({ pinned_message }) => {
    if (currentStream) currentStream.pinned_message = pinned_message;
    renderPinnedMessage(pinned_message);
  });

  socket.on('stream:mods_update', ({ streamModIds: ids }) => {
    streamModIds = ids || [];
    isCurrentStreamMod = Boolean(currentUser && streamModIds.includes(currentUser.id));
    renderMessages();
  });

  socket.on('stream:likes_update', ({ likes }) => {
    $('stream-likes-count').textContent = likes;
  });

  socket.on('stream:reaction', ({ emoji }) => {
    const el = document.createElement('div');
    el.className = 'floating-emoji';
    el.textContent = emoji;
    el.style.left = `${10 + Math.random() * 80}%`;
    $('reaction-layer').appendChild(el);
    setTimeout(() => el.remove(), 2200);
  });

  socket.on('stream:sounds_update', (cfg) => {
    streamSounds = { ...streamSounds, ...(cfg || {}) };
  });

  let megaDonTimer = null;
  socket.on('global:mega_donation', ({ streamId, streamTitle, streamerName, donorUsername, amount, content }) => {
    // Bağışın yapıldığı yayında zaten video üstü bildirim çıktığı için diğer yayınlarda ve lobide göster
    if (currentStream && currentStream.id === streamId) return;
    playNamedSound('royal');
    const el = $('global-mega-donation');
    el.innerHTML = `
      <div style="font-size:2.4rem;line-height:1;margin-bottom:4px;">🚀👑</div>
      <div class="don-title">MEGA BAĞIŞ! ${Number(amount).toLocaleString('tr-TR')} TL</div>
      <div class="don-body">@${escapeHtml(donorUsername)} → @${escapeHtml(streamerName)} (${escapeHtml(streamTitle)}) yayınına bağış yaptı!</div>
      ${content ? `<div style="font-size:0.86rem;margin-top:4px;opacity:0.95;">"${escapeHtml(content)}"</div>` : ''}
    `;
    el.classList.remove('hidden');
    if (megaDonTimer) clearTimeout(megaDonTimer);
    megaDonTimer = setTimeout(() => el.classList.add('hidden'), 8000);
  });

  socket.on('stream:top_donors', renderTopDonors);
  socket.on('stream:stats_update', renderStatsAndGoal);
  socket.on('stream:goal_update', ({ donation_goal, donation_goal_title }) => {
    if (currentStream) {
      currentStream.donation_goal = donation_goal;
      if (donation_goal_title) currentStream.donation_goal_title = donation_goal_title;
    }
    renderStatsAndGoal(lastStats);
  });
  socket.on('stream:chat_lock_update', ({ chat_locked }) => {
    if (currentStream) currentStream.chat_locked = chat_locked;
    showToast(chat_locked ? '🔒 Sohbet yayıncı tarafından kilitlendi.' : '🔓 Sohbet kilidi açıldı.');
  });
  let announceTimer = null;
  socket.on('stream:announcement', ({ text }) => {
    const el = $('stream-announcement-banner');
    el.textContent = `📢 YAYINCI DUYURUSU: ${text}`;
    el.classList.remove('hidden');
    if (announceTimer) clearTimeout(announceTimer);
    announceTimer = setTimeout(() => el.classList.add('hidden'), 8000);
  });
  let pollAlertTimer = null;
  socket.on('poll:started', ({ question }) => {
    playNamedSound('chime');
    if (vibrateEnabled && navigator.vibrate) navigator.vibrate([100, 50, 100]);
    const chatBox = document.querySelector('.yt-chat');
    if (chatBox) {
      chatBox.classList.remove('shake-soft');
      void chatBox.offsetWidth;
      chatBox.classList.add('shake-soft');
    }

    // Sohbet üstünde + ekranda 10 saniye titreyen "Ankete Katıl" uyarısı
    const pin = $('pinned-banner');
    if (pin) {
      pin.innerHTML = `📊 <strong>YENİ ANKET:</strong> ${escapeHtml(question)} <button class="btn small primary" style="margin-left:8px;" onclick="document.querySelector('[data-tab=\\'tab-poll\\']').click(); $('tab-poll').scrollIntoView({behavior:'smooth'});">Ankete Katıl →</button>`;
      pin.style.background = 'rgba(41, 121, 255, 0.28)';
      pin.style.borderColor = '#2979ff';
      pin.classList.remove('hidden');
    }
    const screenAlert = $('stream-announcement-banner');
    if (screenAlert) {
      screenAlert.innerHTML = `📊 YENİ CANLI ANKET: "${escapeHtml(question)}" — <button class="btn small primary" style="margin-left:8px;" onclick="document.querySelector('[data-tab=\\'tab-poll\\']').click(); $('tab-poll').scrollIntoView({behavior:'smooth'});">Ankete Katıl →</button>`;
      screenAlert.style.animation = 'shakeSoft 0.35s ease-in-out 5';
      screenAlert.classList.remove('hidden');
    }
    if (pollAlertTimer) clearTimeout(pollAlertTimer);
    pollAlertTimer = setTimeout(() => {
      if (screenAlert) screenAlert.classList.add('hidden');
      if (pin) {
        pin.style.background = '';
        pin.style.borderColor = '';
        renderPinnedMessage(currentStream?.pinned_message || '');
      }
    }, 10000);
  });

  socket.on('poll:update', renderPoll);

  socket.on('queue:update', (q) => {
    queueState = q;
    renderQueue();
  });

  socket.on('song:playback_sync', (pb) => {
    // Sadece yayını açan kişi kendi gönderdiği senkronizasyonu atlar; Yönetici dahil diğer herkes senkronize olur
    if (currentStream && currentStream.streamer_id === currentUser?.id) return;
    const applySync = () => {
      const wasPlaying = queueState.playback?.isPlaying;
      queueState.playback = pb;
      if (ytPlayer && ytPlayer.playVideo) {
        if (typeof pb.volume === 'number' && ytPlayer.setVolume) ytPlayer.setVolume(pb.volume);
        if (typeof pb.positionSec === 'number' && ytPlayer.getCurrentTime && ytPlayer.seekTo) {
          const cur = ytPlayer.getCurrentTime() || 0;
          if (Math.abs(cur - pb.positionSec) > 2.5) {
            ytPlayer.seekTo(pb.positionSec, true);
          }
        }
        if (pb.isPlaying) ytPlayer.playVideo();
        else ytPlayer.pauseVideo();
      } else {
        const fb = document.getElementById('yt-fallback-iframe');
        if (fb && fb.contentWindow) {
          fb.contentWindow.postMessage(JSON.stringify({ event: 'command', func: pb.isPlaying ? 'playVideo' : 'pauseVideo', args: [] }), '*');
        }
      }
      const directVid = document.getElementById('direct-media-video');
      if (directVid) {
        if (typeof pb.positionSec === 'number' && Math.abs(directVid.currentTime - pb.positionSec) > 2.5) {
          directVid.currentTime = pb.positionSec;
        }
        if (pb.isPlaying) directVid.play().catch(() => {});
        else directVid.pause();
      }
      if (wasPlaying !== pb.isPlaying) {
        showToast(pb.isPlaying ? '▶️ Yayıncı yayını devam ettirdi.' : '⏸️ Yayıncı yayını duraklattı.');
      }
    };
    // Yayıncı 0 gecikme; izleyiciler seçilen gecikme (3-10 sn) ile alır
    const delayMs = Math.max(3, Math.min(10, Number(currentStream?.delay_seconds) || 3)) * 1000;
    setTimeout(applySync, delayMs);
  });

  // Yayıncı her 5 saniyede bir mevcut saniyeyi izleyicilerle senkronize eder
  setInterval(() => {
    if (!isStreamOwner || !currentStream || !ytPlayer || !ytPlayer.getCurrentTime) return;
    try {
      const st = ytPlayer.getPlayerState ? ytPlayer.getPlayerState() : -1;
      if (st === YT.PlayerState.PLAYING) {
        socket.emit('song:playback', { isPlaying: true, positionSec: ytPlayer.getCurrentTime() });
      }
    } catch (_) {}
  }, 5000);

  socket.on('song:volume_sync', ({ volume }) => {
    if (queueState.playback) queueState.playback.volume = volume;
    setPlayerVolumeLocal(volume);
    if ($('ctrl-volume')) {
      $('ctrl-volume').value = volume;
      $('ctrl-volume-val').textContent = `${volume}%`;
    }
  });

// Ses Efektleri & Titreşim (Web Audio API — Her Mesaj & Bağış Türü İçin Özelleştirilebilir)
let audioCtx = null;

window.playNamedSound = function (name) {
  if (!sfxEnabled || name === 'none') return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    const tone = (freq, start, dur, type = 'sine', vol = 0.12) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, now + start);
      g.gain.setValueAtTime(vol, now + start);
      g.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(now + start); o.stop(now + start + dur);
    };

    if (name === 'pop') tone(700, 0, 0.1, 'sine', 0.06);
    else if (name === 'drop') tone(520, 0, 0.14, 'triangle', 0.08);
    else if (name === 'click') tone(1100, 0, 0.05, 'square', 0.04);
    else if (name === 'beep') tone(440, 0, 0.12, 'sine', 0.07);
    else if (name === 'double') { tone(580, 0, 0.07, 'sine', 0.06); tone(740, 0.09, 0.08, 'sine', 0.06); }
    else if (name === 'bell') { tone(880, 0, 0.25, 'sine', 0.1); tone(1320, 0.05, 0.3, 'sine', 0.08); }
    else if (name === 'coin') { tone(987, 0, 0.1, 'triangle', 0.14); tone(1318, 0.1, 0.25, 'triangle', 0.14); }
    else if (name === 'chime') { tone(659, 0, 0.12, 'sine', 0.12); tone(784, 0.12, 0.15, 'sine', 0.12); tone(987, 0.24, 0.2, 'sine', 0.12); }
    else if (name === 'melody') { tone(523, 0, 0.12, 'triangle', 0.15); tone(659, 0.12, 0.12, 'triangle', 0.15); tone(784, 0.24, 0.12, 'triangle', 0.15); tone(1046, 0.36, 0.3, 'triangle', 0.16); }
    else if (name === 'fanfare') { tone(523, 0, 0.12, 'sawtooth', 0.1); tone(523, 0.14, 0.12, 'sawtooth', 0.1); tone(784, 0.28, 0.35, 'sawtooth', 0.12); }
    else if (name === 'royal') { tone(523, 0, 0.12, 'triangle', 0.18); tone(659, 0.12, 0.12, 'triangle', 0.18); tone(784, 0.24, 0.12, 'triangle', 0.18); tone(1046, 0.36, 0.15, 'triangle', 0.2); tone(1318, 0.52, 0.45, 'triangle', 0.2); }
  } catch (_) {}
};

function playEffectSound(type) {
  playNamedSound(type === 'donation' ? streamSounds.midDon : streamSounds.memberMsg);
}

let donationOverlayTimer = null;
function showDonationOverlay(msg) {
  const el = $('donation-overlay-alert');
  const isRecord = Boolean(msg.is_top_donor_record);
  const durationMs = isRecord ? 20000 : 10000;
  const vis = getDonationVisual(msg.donation_amount);
  el.innerHTML = `
    <div style="font-size:3.2rem;line-height:1;margin-bottom:6px;">${vis.icon}</div>
    <div class="don-title">${isRecord ? '👑🏆 YENİ BAĞIŞ LİDERİ!' : `${vis.label} Bağışı:`} @${escapeHtml(msg.username)} — ${Number(msg.donation_amount).toLocaleString('tr-TR')} TL!</div>
    <div class="don-body">${escapeHtml(msg.content)}</div>
    ${msg.song_title ? `<div class="don-song">🎵 ${escapeHtml(msg.song_artist)} - ${escapeHtml(msg.song_title)}</div>` : ''}
    ${isRecord ? '<div style="font-size:0.8rem;margin-top:6px;opacity:0.95;">🔒 En yüksek bağış kutlaması: Diğer izleyiciler 15 sn bekleyecek!</div>' : ''}
  `;
  // Video ekranının tam ortasında görünsün
  const pw = $('player-wrapper');
  if (pw && el.parentElement !== pw) {
    pw.appendChild(el);
    el.style.position = 'absolute';
    el.style.top = '50%';
    el.style.left = '50%';
    el.style.transform = 'translate(-50%, -50%)';
    el.style.zIndex = '30';
  }
  el.classList.remove('hidden');
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = 'shakeStrong 0.45s ease-in-out 6';
  if (donationOverlayTimer) clearTimeout(donationOverlayTimer);
  donationOverlayTimer = setTimeout(() => el.classList.add('hidden'), durationMs);
}

let donationPinTimer = null;
function pinDonationMessage10s(msg) {
  const el = $('pinned-banner');
  el.innerHTML = `💰 <strong>@${escapeHtml(msg.username)} (${Number(msg.donation_amount).toLocaleString('tr-TR')} TL):</strong> ${escapeHtml(msg.content)}`;
  el.style.background = 'rgba(245, 185, 66, 0.25)';
  el.style.borderColor = '#f5b942';
  el.classList.remove('hidden');
  if (donationPinTimer) clearTimeout(donationPinTimer);
  donationPinTimer = setTimeout(() => {
    el.style.background = '';
    el.style.borderColor = '';
    renderPinnedMessage(currentStream?.pinned_message || '');
  }, 10000);
}

function triggerChatFeedback(msg) {
  if (msg.is_donation) {
    const amt = Number(msg.donation_amount || 0);
    const snd = amt >= 1000 ? streamSounds.bigDon : (amt >= 50 ? streamSounds.midDon : streamSounds.smallDon);
    playNamedSound(snd);
    if (vibrateEnabled && navigator.vibrate) navigator.vibrate(msg.is_top_donor_record ? [120, 60, 120, 60, 120, 60, 120] : [120, 60, 120]);
    showDonationOverlay(msg);
    pinDonationMessage10s(msg);
  } else {
    const isGuest = msg.role === 'guest' || String(msg.username || '').startsWith('Misafir_');
    playNamedSound(isGuest ? streamSounds.guestMsg : streamSounds.memberMsg);
    if (vibrateEnabled && navigator.vibrate) navigator.vibrate(40);
    if (vibrateEnabled) {
      const chatBox = document.querySelector('.yt-chat');
      if (chatBox) {
        chatBox.classList.remove('shake-soft');
        void chatBox.offsetWidth;
        chatBox.classList.add('shake-soft');
      }
    }
  }
}

if ($('save-sounds-btn')) {
  $('save-sounds-btn').onclick = () => {
    const cfg = {
      memberMsg: $('snd-member').value,
      guestMsg: $('snd-guest').value,
      smallDon: $('snd-smalldon').value,
      midDon: $('snd-middon').value,
      bigDon: $('snd-bigdon').value
    };
    streamSounds = cfg;
    socket.emit('stream:set_sounds', cfg);
    showToast('🔊 Yayın ses efektleri kaydedildi!');
  };
}

  socket.on('chat:new', (msg) => {
    messages.push(msg);
    renderMessages();
    triggerChatFeedback(msg);
    if (msg.is_donation && msg.song_title) {
      showIncomingRequestAlert(msg);
    }
  });

  socket.on('chat:deleted', ({ messageId }) => {
    messages = messages.filter((m) => m.id !== messageId);
    renderMessages();
  });

  socket.on('chat:deleted_info', ({ messageId, deletedBy }) => {
    const m = messages.find((x) => x.id === messageId);
    if (m) {
      m.deleted = 1;
      m.deleted_by = deletedBy;
      renderMessages();
    }
  });

  socket.on('chat:hidden_for_streamer', ({ messageId, hiddenBy }) => {
    const m = messages.find((x) => x.id === messageId);
    if (m) { m.hidden_from_viewers = 1; m.hidden_by = hiddenBy; renderMessages(); }
  });

  socket.on('streamer:notification', ({ text }) => {
    showToast(text);
    const list = $('streamer-notifications');
    if (list.querySelector('.muted')) list.innerHTML = '';
    const li = document.createElement('li');
    li.textContent = `${new Date().toLocaleTimeString('tr-TR')} - ${text}`;
    list.prepend(li);
  });

  socket.on('library:incoming', ({ sender, originalName }) => {
    showToast(`📩 @${sender} size "${originalName}" dosyasını gönderdi! Kitaplık sekmesinden onaylayabilirsiniz.`);
    fetchLibrary();
  });

  socket.on('system:toast', ({ text }) => showToast(text));
  socket.on('stream:live_notify', ({ streamId, title, streamerName }) => {
    if (confirm(`🔔 @${streamerName} canlı yayın açtı: "${title}"! Hemen katılmak ister misiniz?`)) {
      joinStream(streamId);
    }
  });

  socket.on('dm:new', (msg) => {
    if (activeDmFriendId && (msg.sender_id === activeDmFriendId || msg.receiver_id === activeDmFriendId)) {
      appendDmMessage(msg);
    }
  });

  socket.on('stream:invited', ({ streamId, streamTitle, fromName }) => {
    if (confirm(`🎙️ ${fromName} sizi "${streamTitle}" yayınına davet etti! Katılmak ister misiniz?`)) {
      joinStream(streamId);
    }
  });
  socket.on('user:self_update', (u) => { currentUser = u; renderMessages(); });
  socket.on('user:kicked', ({ reason }) => { alert(reason); showLobby(); });
  socket.on('users:update', (uList) => { allUsers = uList; renderUsers(); });
  socket.on('settings:update', (s) => { currentSettings = s; renderSettings(); renderStreamMeta(); });

  // WebRTC Canlı Görüntülü Görüşme Dinleyicileri
  async function sendOfferToPeer(peerSocketId) {
    if (!localMediaStream || !peerSocketId) return;
    try {
      const pc = createPeerConnection(peerSocketId, 'Katılımcı');
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit('rtc:offer', { to: peerSocketId, offer });
    } catch (e) {
      console.warn('RTC offer error:', e);
    }
  }

  socket.on('rtc:peers_in_room', async ({ peers }) => {
    for (const pid of (peers || [])) {
      await sendOfferToPeer(pid);
    }
  });

  socket.on('rtc:viewer_joined', async ({ socketId }) => {
    await sendOfferToPeer(socketId);
  });

  socket.on('rtc:offer', async ({ from, name, offer }) => {
    try {
      const pc = createPeerConnection(from, name);
      await pc.setRemoteDescription(new RTCSessionDescription(offer));
      await flushPendingIce(from, pc);
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.emit('rtc:answer', { to: from, answer });
    } catch (e) {
      console.warn('RTC answer error:', e);
    }
  });

  socket.on('rtc:answer', async ({ from, answer }) => {
    const pc = rtcPeers.get(from);
    if (pc) {
      try {
        await pc.setRemoteDescription(new RTCSessionDescription(answer));
        await flushPendingIce(from, pc);
      } catch (e) {
        console.warn('RTC setRemoteDescription answer error:', e);
      }
    }
  });

  socket.on('rtc:ice', async ({ from, candidate }) => {
    if (!candidate) return;
    const pc = rtcPeers.get(from);
    if (pc && pc.remoteDescription && pc.remoteDescription.type) {
      try { await pc.addIceCandidate(new RTCIceCandidate(candidate)); } catch (_) {}
    } else {
      if (!rtcPendingIce.has(from)) rtcPendingIce.set(from, []);
      rtcPendingIce.get(from).push(candidate);
    }
  });

  socket.on('rtc:peer_left', ({ socketId }) => {
    removePeerVideo(socketId);
  });

  // Yayıncıya gelen kamera/mikrofon katılma isteği (15 sn, 5 kez orta titreşim)
  let rtcReqTimer = null;
  socket.on('rtc:incoming_request', ({ userId, socketId, name }) => {
    playEffectSound('donation');
    if (navigator.vibrate) navigator.vibrate([80, 50, 80, 50, 80]);
    const el = $('rtc-request-alert');
    el.innerHTML = `
      <div style="font-weight:800;font-size:1.05rem;margin-bottom:8px;">📹 ${escapeHtml(name)} kamera & mikrofon ile yayına katılmak istiyor!</div>
      <div style="display:flex;justify-content:center;gap:10px;">
        <button class="btn success small" onclick="decideRtcJoin(${userId}, '${socketId}', true)">✅ Kabul Et</button>
        <button class="btn danger small" onclick="decideRtcJoin(${userId}, '${socketId}', false)">❌ Reddet</button>
      </div>
    `;
    el.classList.remove('hidden');
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
    if (rtcReqTimer) clearTimeout(rtcReqTimer);
    rtcReqTimer = setTimeout(() => {
      el.classList.add('hidden');
      socket.emit('rtc:decide_join', { targetUserId: userId, targetSocketId: socketId, approve: false });
    }, 15000);
  });

  socket.on('rtc:approved', () => {
    showToast('✅ Yayıncı isteğinizi kabul etti! Kamera ve mikrofon açılıyor...');
    startLocalCameraAndJoin();
  });

  socket.on('rtc:rejected', ({ message }) => {
    showToast(`❌ ${message}`);
    $('rtc-toggle-btn').disabled = false;
    $('rtc-toggle-btn').textContent = '🙋 Yayına Katılma İsteği Gönder';
  });

  showLobby();
}

let incomingAlertTimer = null;
function showIncomingRequestAlert(msg) {
  const el = $('incoming-request-alert');
  el.innerHTML = `🚨 YENİ ŞARKI İSTEĞİ: <span>${escapeHtml(msg.display_name || msg.username)}</span> (${Number(msg.donation_amount).toLocaleString('tr-TR')} TL) — 🎵 ${escapeHtml(msg.song_artist)} - ${escapeHtml(msg.song_title)}`;
  el.classList.remove('hidden');
  if (incomingAlertTimer) clearTimeout(incomingAlertTimer);
  incomingAlertTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 5000);
}

// ==================== STREAM RENDERERS ====================
function renderStreamMeta() {
  if (!currentStream) return;
  $('stream-title-heading').textContent = currentStream.title;
  $('stream-desc-text').textContent = currentStream.description || '';
  if (currentStream.streamer_about_me) {
    $('streamer-about-box').textContent = `📝 Yayıncı Hakkında: ${currentStream.streamer_about_me}`;
    $('streamer-about-box').classList.remove('hidden');
  } else {
    $('streamer-about-box').classList.add('hidden');
  }
  $('streamer-name-label').textContent = `@${currentStream.streamer_username || currentStream.streamer_display_name}`;
  const isNotMe = currentStream.streamer_id !== currentUser?.id && currentStream.streamer_username !== 'MuzikCanliBot';
  if ($('follow-streamer-btn')) {
    $('follow-streamer-btn').classList.toggle('hidden', !isNotMe);
    $('follow-streamer-btn').innerHTML = `${currentStream.isFollowing ? '✅ Takip Ediliyor' : '⭐ Takip Et'} (<span id="follower-count-label">${currentStream.followerCount || 0}</span>)`;
  }
  if ($('addfriend-streamer-btn')) {
    $('addfriend-streamer-btn').classList.toggle('hidden', !isNotMe);
  }
  if (currentStream.streamer_avatar_url) {
    $('streamer-avatar').innerHTML = renderAvatarTag(currentStream.streamer_avatar_url, 76);
  } else {
    $('streamer-avatar').textContent = (currentStream.streamer_display_name || 'Y')[0].toUpperCase();
  }
  $('stream-viewer-count').textContent = currentStream.viewer_count || 1;
  $('stream-likes-count').textContent = currentStream.likes || 0;
  renderPinnedMessage(currentStream.pinned_message);

  // Bağlı YouTube / Spotify rozetleri
  const badges = [];
  if (currentStream.youtube_account) {
    badges.push(`<span class="conn-badge yt">▶ YouTube: ${escapeHtml(currentStream.youtube_account)}</span>`);
  }
  if (currentStream.spotify_account) {
    badges.push(`<span class="conn-badge sp">🎧 Spotify: ${escapeHtml(currentStream.spotify_account)}</span>`);
  }
  $('connected-accounts-badges').innerHTML = badges.join('');

  if (currentSettings.slowModeSeconds > 0) {
    $('stream-slowmode-badge').textContent = ` • 🐢 Yavaş Mod: ${currentSettings.slowModeSeconds} sn`;
    $('stream-slowmode-badge').classList.remove('hidden');
  } else {
    $('stream-slowmode-badge').classList.add('hidden');
  }

  // Yayını açan kişi kendi yayınına beğeni ve tepki atamaz
  const isActualCreator = currentStream.streamer_id === currentUser?.id;
  $('like-stream-btn').disabled = isActualCreator;
  $('like-stream-btn').style.opacity = isActualCreator ? '0.5' : '1';
  const emojiBar = document.querySelector('.emoji-bar');
  if (emojiBar) emojiBar.classList.toggle('hidden', isActualCreator);

  // Yayıncıya özel kontroller (Yayıncı Paneli kesinlikle sadece yayıncıya görünür)
  $('streamer-player-bar').classList.toggle('hidden', !isStreamOwner);
  $('end-stream-btn').classList.toggle('hidden', !(isStreamOwner || currentUser?.role === 'streamer'));
  $('tab-btn-streamer').classList.toggle('hidden', !isStreamOwner);
  $('tab-btn-library').classList.remove('hidden');
  if ($('streamer-library-box')) $('streamer-library-box').classList.toggle('hidden', !isStreamOwner);
  if ($('viewer-library-submit-box')) $('viewer-library-submit-box').classList.toggle('hidden', isStreamOwner);
  if ($('rtc-screen-btn')) $('rtc-screen-btn').classList.toggle('hidden', !isStreamOwner);
  if (isStreamOwner) { fetchLibrary(); fetchRecordings(); }
  if (!localMediaStream) {
    $('rtc-toggle-btn').textContent = isStreamOwner ? '📹 Kamera & Mikrofon Aç' : '🙋 Yayına Katılma İsteği Gönder';
  }
  if (!isStreamOwner) {
    $('tab-streamer').classList.add('hidden');
    if ($('tab-btn-streamer').classList.contains('active')) {
      $('tab-btn-streamer').classList.remove('active');
      document.querySelector('[data-tab="tab-queue"]').classList.add('active');
      $('tab-queue').classList.remove('hidden');
    }
  }
  $('poll-creator').classList.toggle('hidden', !(isStreamOwner || currentUser?.can_manage_polls));
  $('yt-iframe-host').style.pointerEvents = 'auto';

  // Bot Tanıtım Kanalı sabit kalsın: oynatma/durdurma/rastgele şarkı ve kamera kapalı; Soru Sor + Bağış açık
  const isBotChannel = currentStream.streamer_username === 'MuzikCanliBot';
  if (isBotChannel) {
    $('streamer-player-bar').classList.add('hidden');
    $('end-stream-btn').classList.add('hidden');
    $('video-call-card').classList.add('hidden');
    $('pinned-pending-card').classList.add('hidden');
    $('mode-msg-btn').classList.remove('hidden');
    $('mode-msg-btn').textContent = '💬 Soru Sor';
    $('mode-donate-btn').classList.remove('hidden');
    $('mode-msg-btn').classList.add('active');
    $('mode-donate-btn').classList.remove('active');
    composerMode = 'message';
    $('donation-box').classList.add('hidden');
    $('include-song-checkbox').checked = false;
    $('include-song-checkbox').parentElement.classList.add('hidden');
    $('song-picker').classList.add('hidden');
  } else {
    $('video-call-card').classList.remove('hidden');
    $('mode-msg-btn').classList.remove('hidden');
    $('mode-msg-btn').textContent = 'Mesaj';
    $('include-song-checkbox').parentElement.classList.remove('hidden');
    if ($('include-song-checkbox').checked) $('song-picker').classList.remove('hidden');
  }

  // Yayıncı kendi yayınına bağış atamaz (Yönetici hesabı tüm yayınlara bağış atabilir)
  const blockDonate = !isBotChannel && isStreamOwner && currentUser?.role !== 'streamer';
  $('mode-donate-btn').classList.toggle('hidden', blockDonate);
  if (blockDonate) {
    composerMode = 'message';
    $('mode-msg-btn').classList.add('active');
    $('mode-donate-btn').classList.remove('active');
    $('donation-box').classList.add('hidden');
  }

  if (isStreamOwner) {
    $('conn-youtube').value = currentUser.youtube_account || '';
    $('conn-spotify').value = currentUser.spotify_account || '';
    $('pin-msg-input').value = currentStream.pinned_message || '';
    renderProvincesGrid();
  }
}

function renderPinnedMessage(text) {
  const el = $('pinned-banner');
  if (!text) el.classList.add('hidden');
  else { el.textContent = `📌 Sabitlenmiş: ${text}`; el.classList.remove('hidden'); }
}

function renderQueue() {
  const { playing, approved, pending, playback } = queueState;
  if (playing?.video_id) {
    loadYouTubeVideo(playing.video_id, playback);
    $('now-playing-info').innerHTML = `
      <strong>🎵 ${escapeHtml(playing.title)}</strong> — ${escapeHtml(playing.artist)}
      <span class="muted">(${escapeHtml(playing.donor_username)}${playing.amount ? ` • ${Number(playing.amount).toLocaleString('tr-TR')} TL` : ''})</span>
    `;
  } else {
    loadYouTubeVideo(null);
    $('now-playing-info').textContent = 'Şu an çalan şarkı yok.';
  }

  $('playlist-list').innerHTML =
    approved && approved.length
      ? approved
          .map(
            (s, i) => `
          <li class="playlist-item">
            <div>
              <strong>${i + 1}. ${escapeHtml(s.title)}</strong>
              <div class="muted">${escapeHtml(s.artist)} • ${escapeHtml(s.donor_username)} ${s.duration ? `(${s.duration})` : ''}</div>
            </div>
            ${isStreamOwner ? `<button class="btn small danger" onclick="removeSong(${s.id})">Sil</button>` : ''}
          </li>`
          )
          .join('')
      : '<li class="muted">Sırada bekleyen şarkı yok.</li>';

  const pendingHtml =
    pending && pending.length
      ? pending
          .map(
            (p) => `
          <div class="pending-item">
            <div>
              <strong>${escapeHtml(p.title)}</strong> (${escapeHtml(p.artist)})
              <div class="muted">${escapeHtml(p.donor_username)} • <strong>${Number(p.amount).toLocaleString('tr-TR')} TL</strong> — Listeye eklensin mi?</div>
            </div>
            <div class="inline-group">
              <button class="btn success small" onclick="decideSong(${p.id}, true)">Evet</button>
              <button class="btn danger small" onclick="decideSong(${p.id}, false)">Hayır</button>
            </div>
          </div>`
          )
          .join('')
      : '<div class="muted">Onay bekleyen şarkı bağışı yok.</div>';

  const canApproveSongs = isStreamOwner || Boolean(currentUser?.in_stream);
  $('pinned-pending-card').classList.toggle('hidden', !canApproveSongs);
  if (canApproveSongs) {
    $('pending-songs').innerHTML = pendingHtml;
  }
  $('cohost-pending-box').classList.add('hidden');
}

window.decideSong = (queueId, approve) => socket.emit('song:decide', { queueId, approve });
window.removeSong = (queueId) => socket.emit('song:remove', { queueId });

// Yayıncı Oynatma & Ses Kontrolleri (Sadece Yayıncı)
$('ctrl-prev').onclick = () => socket.emit('song:prev');
$('ctrl-next').onclick = () => socket.emit('song:next');
$('ctrl-playpause').onclick = () => {
  const nextPlay = !(queueState.playback?.isPlaying);
  const pos = ytPlayer && ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
  socket.emit('song:playback', { isPlaying: nextPlay, positionSec: pos });
};
function setPlayerVolumeLocal(vol) {
  if (ytPlayer && ytPlayer.setVolume) {
    if (vol > 0 && ytPlayer.unMute) ytPlayer.unMute();
    if (vol === 0 && ytPlayer.mute) ytPlayer.mute();
    ytPlayer.setVolume(vol);
  } else {
    const fb = document.getElementById('yt-fallback-iframe');
    if (fb && fb.contentWindow) {
      if (vol > 0) fb.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unMute', args: [] }), '*');
      fb.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [vol] }), '*');
    }
  }
  const directVid = document.getElementById('direct-media-video');
  if (directVid) {
    directVid.muted = vol === 0;
    directVid.volume = vol / 100;
  }
}

$('ctrl-volume').addEventListener('input', (e) => {
  const vol = Number(e.target.value);
  $('ctrl-volume-val').textContent = `${vol}%`;
  setPlayerVolumeLocal(vol);
  socket.emit('song:volume', { volume: vol });
});

// Yayıncı Sınırsız Şarkı Arama & Ekleme
async function streamerSearchSongs() {
  const q = $('streamer-song-search').value.trim();
  const res = await fetch(`/api/songs/search?q=${encodeURIComponent(q)}`);
  const data = await res.json();
  const box = $('streamer-song-results');
  box.classList.remove('hidden');
  box.innerHTML = '';
  (data.results || []).forEach((s) => {
    const row = document.createElement('div');
    row.className = 'song-result-item';
    row.innerHTML = `
      ${s.artwork ? `<img src="${escapeHtml(s.artwork)}" alt="" />` : '<span>🎵</span>'}
      <div style="flex:1;"><strong>${escapeHtml(s.title)}</strong><div class="muted">${escapeHtml(s.artist)} ${s.duration ? `• ${s.duration}` : ''}</div></div>
      <button class="btn small primary">Listeye Ekle</button>
    `;
    row.onclick = () => {
      socket.emit('song:streamer_add', s);
      box.classList.add('hidden');
      $('streamer-song-search').value = '';
      showToast(`"${s.title}" listeye eklendi!`);
    };
    box.appendChild(row);
  });
}
$('streamer-song-search-btn').onclick = streamerSearchSongs;
$('streamer-publish-link-btn').onclick = () => {
  const val = $('streamer-song-search').value.trim();
  if (!val) return showToast('Lütfen bir link yapıştırın.');
  const ytId = extractYouTubeId(val);
  let payload;
  if (ytId) {
    payload = { artist: 'YouTube', title: 'YouTube Video / Şarkı', videoId: ytId, playNow: true };
  } else if (/^https?:\/\//i.test(val)) {
    let artist = 'Harici Medya';
    if (/instagram\.com/i.test(val)) artist = 'Instagram';
    else if (/tiktok\.com/i.test(val)) artist = 'TikTok';
    else if (/spotify\.com/i.test(val)) artist = 'Spotify';
    else if (/facebook\.com|fb\.watch/i.test(val)) artist = 'Facebook';
    else if (/x\.com|twitter\.com/i.test(val)) artist = 'X (Twitter)';
    else if (isImageUrl(val)) artist = 'Fotoğraf';
    payload = { artist, title: val.slice(0, 45), videoId: `url:${val}`, playNow: true };
  } else {
    return streamerSearchSongs();
  }
  socket.emit('song:streamer_add', payload);
  $('streamer-song-search').value = '';
  $('streamer-song-results').classList.add('hidden');
  showToast('Ekranda yayınlanıyor! ▶');
};
$('streamer-song-search').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { e.preventDefault(); streamerSearchSongs(); }
});

// Ek Özellikler: Beğeni, Emoji, Top Bağışçılar, Anket, Sabitleme, Yayını Kapat
$('like-stream-btn').onclick = () => socket.emit('stream:like');
document.querySelectorAll('.emoji-btn').forEach((b) => {
  b.onclick = () => socket.emit('stream:react', { emoji: b.dataset.emoji });
});
$('end-stream-btn').onclick = async () => {
  if (!confirm('Yayını sonlandırmak istediğinize emin misiniz?')) return;
  await fetch(`/api/streams/${currentStream.id}/end`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  });
};

function renderTopDonors(list) {
  const hudTop5 = $('hud-top5-list');
  if (hudTop5) {
    hudTop5.textContent = list && list.length
      ? '🏆 ' + list.slice(0, 5).map((d, i) => `#${i + 1} ${d.display_name || d.username} (${Number(d.total).toLocaleString('tr-TR')} TL)`).join(' • ')
      : '🏆 Henüz bağış yok';
  }
  $('top-donors-list').innerHTML =
    list && list.length
      ? list
          .map(
            (d, i) => `
          <li class="playlist-item">
            <strong>#${i + 1} ${escapeHtml(d.display_name || d.username)}</strong>
            <span class="donation-tag">${Number(d.total).toLocaleString('tr-TR')} TL</span>
          </li>`
          )
          .join('')
      : '<li class="muted">Henüz bağış yapılmadı.</li>';
}

function renderPoll(poll) {
  const el = $('poll-display');
  const chatWidget = $('chat-poll-widget');
  if (!poll) {
    el.innerHTML = '<div class="muted">Şu an aktif bir anket yok.</div>';
    if (chatWidget) chatWidget.classList.add('hidden');
    return;
  }
  const total = poll.options.reduce((a, b) => a + b.votes, 0) || 1;
  const html = `
    <div style="font-weight:800;margin-bottom:8px;font-size:0.9rem;">📊 ${escapeHtml(poll.question)}</div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      ${poll.options
        .map((o, idx) => {
          const pct = Math.round((o.votes / total) * 100);
          return `<button class="btn small" style="text-align:left;display:flex;justify-content:space-between;width:100%;" onclick="votePoll(${idx})">
            <span>${escapeHtml(o.text)}</span><span>${o.votes} oy (%${pct})</span>
          </button>`;
        })
        .join('')}
    </div>
  `;
  el.innerHTML = html;
  if (chatWidget) {
    chatWidget.innerHTML = html;
    chatWidget.classList.remove('hidden');
  }
}
window.votePoll = (optionIndex) => socket.emit('poll:vote', { optionIndex });
$('create-poll-btn').onclick = () => {
  socket.emit('poll:create', {
    question: $('poll-question').value,
    options: [$('poll-opt-1').value, $('poll-opt-2').value, $('poll-opt-3').value]
  });
};
$('close-poll-btn').onclick = () => socket.emit('poll:close');
$('pin-msg-btn').onclick = () => {
  socket.emit('stream:pin_message', { text: $('pin-msg-input').value });
  showToast('Sabitlenmiş mesaj güncellendi.');
};

// Tema kategori geçişi kaldırıldı (Yayın İli sadece ilk yayın açılırken seçilir)

// YouTube & Spotify Hesap Bağlantısı
$('save-connections-btn').onclick = async () => {
  const res = await fetch('/api/user/connections', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      youtube_account: $('conn-youtube').value.trim(),
      spotify_account: $('conn-spotify').value.trim()
    })
  });
  const data = await res.json();
  if (res.ok) {
    currentUser = data.user;
    if (currentStream) {
      currentStream.youtube_account = data.user.youtube_account;
      currentStream.spotify_account = data.user.spotify_account;
      renderStreamMeta();
    }
    showToast('YouTube & Spotify hesap bağlantıları kaydedildi!');
  }
};

// Alt Sekme Geçişleri
document.querySelectorAll('.sub-tab').forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll('.sub-tab').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
    btn.classList.add('active');
    $(btn.dataset.tab).classList.remove('hidden');
  };
});

// ==================== GELİŞMİŞ AYARLAR MODALI ====================

document.querySelectorAll('.set-tab-btn').forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll('.set-tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.set-pane').forEach((p) => p.classList.add('hidden'));
    btn.classList.add('active');
    $(btn.dataset.settab).classList.remove('hidden');
    if (btn.dataset.settab === 'set-pane-bans') renderModalBansList();
    if (btn.dataset.settab === 'set-pane-payment') loadPaymentInfo();
    if (btn.dataset.settab === 'set-pane-admin') loadAdminDatabase();
  };
});

window.loadPaymentInfo = async () => {
  if (!token || !currentUser || currentUser.role === 'guest') return;
  const listEl = $('my-withdrawals-list');
  if (listEl) listEl.innerHTML = '<div class="muted">Yükleniyor...</div>';
  try {
    const res = await fetch('/api/withdrawals', { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) return;
    const data = await res.json();
    if ($('pay-iban-holder')) $('pay-iban-holder').value = data.iban_holder || currentUser.iban_holder || currentUser.full_name || '';
    if ($('pay-iban-input')) $('pay-iban-input').value = data.iban || currentUser.iban || '';
    const reqs = data.requests || [];
    if (listEl) {
      listEl.innerHTML = reqs.length
        ? reqs
            .map((r) => {
              const badge = r.status === 'approved'
                ? '<span style="color:#2ba640;font-weight:700;">✅ Onaylandı</span>'
                : (r.status === 'rejected'
                  ? '<span style="color:#ff4e45;font-weight:700;">❌ Reddedildi</span>'
                  : '<span style="color:#f5b942;font-weight:700;">⏳ Beklemede</span>');
              return `
              <div class="user-admin-row">
                <div>
                  <strong>💸 ${Number(r.amount).toLocaleString('tr-TR')} TL</strong> • ${badge}
                  <div class="muted" style="font-size:0.76rem;">🏦 ${escapeHtml(r.iban)} (${escapeHtml(r.iban_holder)})</div>
                  <div class="muted" style="font-size:0.72rem;">${escapeHtml(r.created_at || '')}</div>
                </div>
              </div>`;
            })
            .join('')
        : '<div class="muted">Henüz para çekim talebiniz yok.</div>';
    }
  } catch (_) {}
};

document.querySelectorAll('.wd-quick-btn').forEach((b) => {
  b.onclick = () => {
    if ($('withdraw-amount')) $('withdraw-amount').value = b.dataset.amt;
  };
});

if ($('payment-iban-form')) {
  $('payment-iban-form').onsubmit = async (e) => {
    e.preventDefault();
    const ibanHolder = $('pay-iban-holder').value.trim();
    const iban = $('pay-iban-input').value.trim();
    $('pay-iban-msg').textContent = 'Kaydediliyor...';
    const res = await fetch('/api/user/payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ iban, ibanHolder })
    });
    const data = await res.json();
    if (!res.ok) {
      $('pay-iban-msg').textContent = `❌ ${data.error || 'Kaydedilemedi.'}`;
      return;
    }
    currentUser = data.user;
    $('pay-iban-input').value = currentUser.iban || '';
    $('pay-iban-msg').textContent = '✅ IBAN bilgileriniz kaydedildi!';
    showToast('✅ IBAN bilgileriniz kaydedildi!');
  };
}

if ($('withdrawal-form')) {
  $('withdrawal-form').onsubmit = async (e) => {
    e.preventDefault();
    const amount = Number($('withdraw-amount').value);
    if (!Number.isFinite(amount) || amount < 1000 || amount > 10000) {
      $('withdraw-msg').textContent = '❌ Para çekim tutarı en az 1.000 TL, en fazla 10.000 TL olabilir.';
      return;
    }
    const iban = $('pay-iban-input')?.value.trim() || currentUser?.iban || '';
    const ibanHolder = $('pay-iban-holder')?.value.trim() || currentUser?.iban_holder || '';
    $('withdraw-msg').textContent = 'Talep gönderiliyor...';
    const res = await fetch('/api/withdrawals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ amount, iban, ibanHolder })
    });
    const data = await res.json();
    if (!res.ok) {
      $('withdraw-msg').textContent = `❌ ${data.error || 'Talep oluşturulamadı.'}`;
      return;
    }
    $('withdraw-amount').value = '';
    $('withdraw-msg').textContent = `✅ ${amount.toLocaleString('tr-TR')} TL para çekim talebiniz oluşturuldu!`;
    showToast(`💸 ${amount.toLocaleString('tr-TR')} TL para çekim talebiniz alındı!`);
    loadPaymentInfo();
  };
}

window.loadAdminDatabase = async () => {
  const box = $('admin-db-users');
  const wBox = $('admin-db-withdrawals');
  if (!box || currentUser?.role !== 'streamer') return;
  box.innerHTML = '<div class="muted">Veritabanı yükleniyor...</div>';
  if (wBox) wBox.innerHTML = '<div class="muted">Talepler yükleniyor...</div>';
  const res = await fetch('/api/admin/database', { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) { box.innerHTML = '<div class="muted">Erişim yok.</div>'; return; }
  const { users, withdrawals } = await res.json();
  if (wBox) {
    wBox.innerHTML = (withdrawals || []).length
      ? withdrawals
          .map((w) => {
            const badge = w.status === 'approved'
              ? '<span style="color:#2ba640;">✅ Onaylandı</span>'
              : (w.status === 'rejected'
                ? '<span style="color:#ff4e45;">❌ Reddedildi</span>'
                : '<span style="color:#f5b942;">⏳ Beklemede</span>');
            return `
            <div class="user-admin-row">
              <div>
                <strong>#${w.id} @${escapeHtml(w.username || 'Kullanıcı')} — ${Number(w.amount).toLocaleString('tr-TR')} TL</strong> (${badge})
                <div class="muted" style="font-size:0.76rem;">🏦 ${escapeHtml(w.iban)} • ${escapeHtml(w.iban_holder)}</div>
                <div class="muted" style="font-size:0.72rem;">${escapeHtml(w.created_at || '')}</div>
              </div>
              <div class="user-admin-controls">
                <button class="btn small success" onclick="adminSetWithdrawalStatus(${w.id}, 'approved')">✅ Onayla</button>
                <button class="btn small danger" onclick="adminSetWithdrawalStatus(${w.id}, 'rejected')">❌ Reddet</button>
              </div>
            </div>`;
          })
          .join('')
      : '<div class="muted">Henüz para çekim talebi yok.</div>';
  }
  box.innerHTML = (users || [])
    .map((u) => {
      const status = u.perm_banned ? '⛔ Komple Engelli' : (u.stream_banned ? '🚫 Yayın Engelli' : '✅ Aktif');
      return `
      <div class="user-admin-row">
        <div>
          <strong>#${u.id} @${escapeHtml(u.username)}</strong> (${escapeHtml(u.display_name || '')})
          <div class="muted" style="font-size:0.78rem;">📧 ${escapeHtml(u.email)} • ${escapeHtml(u.full_name || '-')} • ${escapeHtml(u.city || '-')} • ${status}</div>
          ${u.iban ? `<div class="muted" style="font-size:0.74rem;">🏦 IBAN: ${escapeHtml(u.iban)} (${escapeHtml(u.iban_holder || '')})</div>` : ''}
          <div class="muted" style="font-size:0.72rem;">Rol: ${escapeHtml(u.role)} • Kayıt: ${escapeHtml(u.created_at || '')}</div>
        </div>
        <div class="user-admin-controls">
          <button class="btn small primary" onclick="adminResetUserPass(${u.id}, '${escapeHtml(u.username)}')">🔑 Şifre Ata</button>
          ${
            u.role !== 'streamer' && u.role !== 'bot'
              ? `
                <button class="btn small danger" onclick="banPerm(${u.id}); setTimeout(loadAdminDatabase, 400);">⛔ Engelle</button>
                <button class="btn small success" onclick="unbanUser(${u.id}); setTimeout(loadAdminDatabase, 400);">✅ Kaldır</button>
                <button class="btn small danger" onclick="adminDeleteUser(${u.id}, '${escapeHtml(u.username)}')">🗑️ Sil</button>
              `
              : ''
          }
        </div>
      </div>`;
    })
    .join('');
};

window.adminSetWithdrawalStatus = async (id, status) => {
  const res = await fetch(`/api/admin/withdrawals/${id}/status`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status })
  });
  if (res.ok) {
    showToast(status === 'approved' ? '✅ Çekim talebi onaylandı!' : '❌ Çekim talebi reddedildi.');
    loadAdminDatabase();
  }
};

window.adminEmailAllUsers = async () => {
  showToast('📧 Tüm hesaplar e-posta adresinize gönderiliyor...');
  const res = await fetch('/api/admin/email-all-users', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (res.ok) showToast(`✅ ${data.count} hesap e-posta adresinize gönderildi!`);
  else showToast(`❌ ${data.error || 'E-posta gönderilemedi.'}`);
};

window.adminEmailDailyReport = async () => {
  showToast('📅 Günlük yeni kayıt raporu gönderiliyor...');
  const res = await fetch('/api/admin/email-daily-report', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (res.ok) showToast(`✅ ${data.date} günlük raporu (${data.count} yeni üye) e-posta adresinize gönderildi!`);
  else showToast(`❌ ${data.error || 'Günlük rapor gönderilemedi.'}`);
};

window.adminResetUserPass = async (userId, username) => {
  const np = prompt(`@${username} kullanıcısı için yeni şifre belirleyin (en az 4 karakter):`);
  if (!np || np.trim().length < 4) return;
  const res = await fetch(`/api/admin/users/${userId}/password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ newPassword: np.trim() })
  });
  if (res.ok) showToast(`🔑 @${username} şifresi "${np.trim()}" olarak güncellendi!`);
  else showToast('Şifre güncellenemedi.');
};

window.adminDeleteUser = async (userId, username) => {
  if (!confirm(`@${username} hesabını veritabanından kalıcı olarak silmek istediğinize emin misiniz?`)) return;
  const res = await fetch(`/api/admin/users/${userId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (res.ok) {
    showToast(`🗑️ @${username} silindi.`);
    loadAdminDatabase();
  }
};

function renderModalBansList() {
  const box = $('modal-bans-list');
  if (!isStreamOwner && currentUser?.role !== 'streamer') {
    box.innerHTML = '<div class="muted">Engel yönetimi sadece yayıncılar ve Yönetici için aktiftir.</div>';
    return;
  }
  const list = (allUsers || []).filter((u) => u.id !== currentUser?.id && u.role !== 'bot');
  if (!list.length) {
    box.innerHTML = '<div class="muted">Yönetilecek başka kullanıcı yok.</div>';
    return;
  }
  const now = Date.now();
  box.innerHTML = list
    .map((u) => {
      const isMuted = u.muted_until > now;
      const isBlocked = u.perm_banned || u.stream_banned || isMuted;
      return `
      <div class="user-admin-row">
        <div><strong>${escapeHtml(u.display_name || u.username)}</strong> <span class="muted">(@${escapeHtml(u.username)})</span> ${isBlocked ? '<span style="color:#ff4e45;font-size:0.78rem;">• Engelli/Kısıtlı</span>' : ''}</div>
        <div class="user-admin-controls">
          <button class="btn small warning" onclick="banStream(${u.id})">Yayın Engeli</button>
          ${currentUser?.role === 'streamer' ? `<button class="btn small danger" onclick="banPerm(${u.id})">Komple Engel</button>` : ''}
          ${isBlocked ? `<button class="btn small success" onclick="unbanUser(${u.id}); setTimeout(renderModalBansList, 300);">Engeli Kaldır</button>` : ''}
        </div>
      </div>`;
    })
    .join('');
}

function applySavedUserPrefs() {
  try {
    const raw = localStorage.getItem('muzikcanli_prefs');
    if (!raw) return;
    const p = JSON.parse(raw);
    if (p.fontSize && $('chat-messages')) $('chat-messages').style.fontSize = p.fontSize;
    if (p.chatW) {
      const layout = document.querySelector('.yt-layout');
      if (layout) layout.style.gridTemplateColumns = `1fr ${p.chatW}px`;
      if ($('app-set-chatw')) { $('app-set-chatw').value = p.chatW; $('app-set-chatw-val').textContent = `${p.chatW}px`; }
    }
    if (p.vidScale) {
      const pw = $('player-wrapper');
      if (pw) { pw.style.width = `${p.vidScale}%`; pw.style.margin = p.vidScale < 100 ? '0 auto' : ''; }
      if ($('app-set-vidscale')) { $('app-set-vidscale').value = p.vidScale; $('app-set-vidscale-val').textContent = `${p.vidScale}%`; }
    }
    if (p.chatBorder) {
      const chatEl = document.querySelector('.yt-chat');
      if (chatEl) { chatEl.style.setProperty('border-color', p.chatBorder, 'important'); chatEl.style.boxShadow = `0 0 18px ${p.chatBorder}44`; }
      if ($('app-set-chatborder')) $('app-set-chatborder').value = p.chatBorder;
    }
    if (p.bgColor && p.bgColor !== '#0f0f0f') {
      document.body.style.background = p.bgColor;
      if ($('app-set-bgcolor')) $('app-set-bgcolor').value = p.bgColor;
    }
    if (p.accent) {
      document.documentElement.style.setProperty('--red', p.accent);
      if ($('app-set-accent')) $('app-set-accent').value = p.accent;
    }
  } catch (_) {}
}

$('save-app-settings-btn').onclick = () => {
  sfxEnabled = $('app-set-sfx').checked;
  vibrateEnabled = $('app-set-vibrate').checked;
  $('sfx-toggle-btn').textContent = sfxEnabled ? '🔔 Ses Açık' : '🔕 Ses Kapalı';
  const prefs = {
    fontSize: $('app-set-fontsize').value,
    chatW: Number($('app-set-chatw')?.value || 400),
    vidScale: Number($('app-set-vidscale')?.value || 100),
    chatBorder: $('app-set-chatborder')?.value || '#f5b942',
    bgColor: $('app-set-bgcolor')?.value || '#0f0f0f',
    accent: $('app-set-accent')?.value || '#ff0033'
  };
  localStorage.setItem('muzikcanli_prefs', JSON.stringify(prefs));
  applySavedUserPrefs();
  showToast('✅ Renk teması ve uygulama ayarları kaydedildi!');
};

if ($('reset-app-theme-btn')) {
  $('reset-app-theme-btn').onclick = () => {
    localStorage.removeItem('muzikcanli_prefs');
    document.documentElement.style.setProperty('--red', '#ff0033');
    document.body.style.background = '#0f0f0f';
    const chatEl = document.querySelector('.yt-chat');
    if (chatEl) { chatEl.style.setProperty('border-color', '#f5b942', 'important'); chatEl.style.boxShadow = '0 0 18px rgba(245,185,66,0.25)'; }
    const layout = document.querySelector('.yt-layout');
    if (layout) layout.style.gridTemplateColumns = '';
    const pw = $('player-wrapper');
    if (pw) { pw.style.width = '100%'; pw.style.margin = ''; }
    if ($('app-set-chatborder')) $('app-set-chatborder').value = '#f5b942';
    if ($('app-set-bgcolor')) $('app-set-bgcolor').value = '#0f0f0f';
    if ($('app-set-accent')) $('app-set-accent').value = '#ff0033';
    showToast('🔄 Varsayılan renk temasına dönüldü!');
  };
}

if ($('fullscreen-btn')) {
  $('fullscreen-btn').onclick = () => {
    const pw = $('player-wrapper');
    if (!document.fullscreenElement) pw?.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.();
  };
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    $('settings-modal')?.classList.add('hidden');
    $('friends-modal')?.classList.add('hidden');
    $('user-profile-modal')?.classList.add('hidden');
  }
});

applySavedUserPrefs();
if ($('app-set-chatw')) $('app-set-chatw').oninput = (e) => { $('app-set-chatw-val').textContent = `${e.target.value}px`; };
if ($('app-set-vidscale')) $('app-set-vidscale').oninput = (e) => { $('app-set-vidscale-val').textContent = `${e.target.value}%`; };

window.openSettingsModal = () => {
  if (!currentUser) return;
  try {
    $('set-displayname').value = currentUser.display_name || currentUser.username;
    $('set-username').value = `@${String(currentUser.username || '').replace(/^@+/, '')}`;
    if ($('set-fullname')) $('set-fullname').value = currentUser.full_name || '';
    if ($('set-gender')) $('set-gender').value = currentUser.gender || '';
    if ($('set-city')) $('set-city').value = currentUser.city || '';
    if ($('set-aboutme')) $('set-aboutme').value = currentUser.about_me || '';
    if ($('set-avatar-preview')) {
      if (currentUser.avatar_url) {
        $('set-avatar-preview').src = currentUser.avatar_url;
        $('set-avatar-preview').classList.remove('hidden');
      } else {
        $('set-avatar-preview').classList.add('hidden');
      }
    }
    $('set-curpass').value = '';
    $('set-newpass').value = '';
    $('settings-msg').textContent = '';
    if ($('app-set-sfx')) $('app-set-sfx').checked = sfxEnabled;
    if ($('app-set-vibrate')) $('app-set-vibrate').checked = vibrateEnabled;
    const canManageStream = Boolean(currentStream && (isStreamOwner || currentUser.role === 'streamer'));
    if ($('modal-stream-settings-controls')) $('modal-stream-settings-controls').classList.toggle('hidden', !canManageStream);
    if ($('modal-stream-settings-info')) $('modal-stream-settings-info').classList.toggle('hidden', canManageStream);
    if ($('set-tab-admin-btn')) $('set-tab-admin-btn').classList.toggle('hidden', currentUser.role !== 'streamer');
    renderModalBansList();
  } catch (e) {
    console.error('Settings modal error:', e);
  }
  $('settings-modal').classList.remove('hidden');
};
$('open-settings-btn').onclick = window.openSettingsModal;
$('close-settings-modal').onclick = () => $('settings-modal').classList.add('hidden');

$('user-settings-form').onsubmit = async (e) => {
  e.preventDefault();
  const res = await fetch('/api/user/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      displayName: $('set-displayname').value.trim(),
      username: $('set-username').value.trim().replace(/^@+/, ''),
      fullName: $('set-fullname')?.value.trim() || '',
      gender: $('set-gender')?.value || '',
      city: $('set-city')?.value.trim() || '',
      aboutMe: $('set-aboutme')?.value.trim() || '',
      currentPassword: $('set-curpass').value,
      newPassword: $('set-newpass').value
    })
  });
  const data = await res.json();
  if (!res.ok) {
    $('settings-msg').textContent = data.error || 'Hata oluştu.';
    return;
  }
  currentUser = data.user;
  $('top-user-name').textContent = currentUser.display_name;
  $('lobby-welcome-name').textContent = currentUser.display_name;
  $('settings-msg').textContent = '✅ Ayarlarınız başarıyla kaydedildi!';
  showToast('Profil ayarları güncellendi.');
};

// ==================== MODERASYON & FİLTRELER ====================
function renderUsers() {
  const inStream = allUsers.filter((u) => u.in_stream);
  $('instream-count').textContent = inStream.length;
  $('instream-users').innerHTML = inStream.length
    ? inStream.map((u) => `<span class="chip">🎙️ ${escapeHtml(u.display_name || u.username)}</span>`).join('')
    : '<span class="muted">Yayına henüz kullanıcı eklenmedi.</span>';

  if (!isStreamOwner) return;
  const viewers = allUsers.filter((u) => u.id !== currentUser?.id);
  const now = Date.now();
  $('users-admin-list').innerHTML = viewers.length
    ? viewers
        .map((u) => {
          const isMuted = u.muted_until > now;
          return `
        <div class="user-admin-row">
          <div><strong>${escapeHtml(u.display_name)}</strong> <span class="muted">(@${escapeHtml(u.username)})</span></div>
          <div class="user-admin-controls">
            <button class="btn small ${u.in_stream ? 'warning' : 'primary'}" onclick="toggleInStream(${u.id})">${u.in_stream ? 'Yayından Çıkar' : 'Yayına Ekle'}</button>
            <label class="checkbox-row" style="font-size:0.75rem;"><input type="checkbox" ${u.can_hide_messages ? 'checked' : ''} onchange="updatePerms(${u.id},this.checked,${u.can_timeout},${u.can_manage_polls},${u.can_manage_filters})" />Gizleme Yetkisi</label>
            <label class="checkbox-row" style="font-size:0.75rem;"><input type="checkbox" ${u.can_timeout ? 'checked' : ''} onchange="updatePerms(${u.id},${u.can_hide_messages},this.checked,${u.can_manage_polls},${u.can_manage_filters})" />10/30 Dk Yetkisi</label>
            <label class="checkbox-row" style="font-size:0.75rem;"><input type="checkbox" ${u.can_manage_polls ? 'checked' : ''} onchange="updatePerms(${u.id},${u.can_hide_messages},${u.can_timeout},this.checked,${u.can_manage_filters})" />Anket/Sabit Mesaj Yetkisi</label>
            <label class="checkbox-row" style="font-size:0.75rem;"><input type="checkbox" ${u.can_manage_filters ? 'checked' : ''} onchange="updatePerms(${u.id},${u.can_hide_messages},${u.can_timeout},${u.can_manage_polls},this.checked)" />Filtre Yönetici Yetkisi</label>
            <button class="btn small" onclick="promptTimeout(${u.id},'${escapeHtml(u.username)}')">Kısıtla (1-60dk)</button>
            <button class="btn small warning" onclick="banStream(${u.id})">Yayın Engeli</button>
            ${currentUser?.role === 'streamer' ? `<button class="btn small danger" onclick="banPerm(${u.id})">Komple Engel</button>` : ''}
            ${u.perm_banned || u.stream_banned || isMuted ? `<button class="btn small success" onclick="unbanUser(${u.id})">Kaldır</button>` : ''}
          </div>
        </div>`;
        })
        .join('')
    : '<div class="muted">Başka kayıtlı kullanıcı yok.</div>';
}

window.toggleInStream = (targetUserId) => socket.emit('streamer:toggle_in_stream', { targetUserId }, (r) => r?.error && showToast(r.error));
window.updatePerms = (targetUserId, canHideMessages, canTimeout, canManagePolls, canManageFilters) =>
  socket.emit('streamer:set_permissions', { targetUserId, canHideMessages, canTimeout, canManagePolls, canManageFilters });
window.promptTimeout = (targetUserId, username) => {
  const val = prompt(`${username} kaç dakika kısıtlansın? (1-60 dk):`, '10');
  if (val !== null) socket.emit('mod:timeout', { targetUserId, minutes: Number(val) }, (r) => showToast(r?.error || `${username} ${val} dk kısıtlandı.`));
};
window.modTimeoutFixed = (targetUserId, minutes) => socket.emit('mod:timeout', { targetUserId, minutes }, (r) => showToast(r?.error || `${minutes} dk kısıtlandı.`));
window.banStream = (targetUserId) => socket.emit('mod:ban_stream', { targetUserId });
window.banPerm = (targetUserId) => confirm('Kalıcı engellensin mi?') && socket.emit('mod:ban_perm', { targetUserId });
window.unbanUser = (targetUserId) => socket.emit('mod:unban', { targetUserId });
$('reset-stream-bans-btn').onclick = () => { socket.emit('streamer:reset_stream_bans'); showToast('Yayın engelleri sıfırlandı.'); };

function renderSettings() {
  $('setting-auto-profanity').checked = Boolean(currentSettings.autoProfanityFilter);
  $('setting-slowmode').value = Number(currentSettings.slowModeSeconds || 0);
  const words = currentSettings.manualBlockedWords || [];
  $('manual-words-list').innerHTML = words.length
    ? words.map((w, i) => `<span class="chip">${escapeHtml(w)} <button type="button" onclick="removeManualWord(${i})" style="background:none;border:none;color:#ff4e45;cursor:pointer;">×</button></span>`).join('')
    : '<span class="muted">Yasaklı kelime yok.</span>';
}
window.removeManualWord = (i) => { currentSettings.manualBlockedWords.splice(i, 1); renderSettings(); };
$('add-manual-word-btn').onclick = () => {
  const w = $('manual-word-input').value.trim();
  if (w && !currentSettings.manualBlockedWords.includes(w)) currentSettings.manualBlockedWords.push(w);
  $('manual-word-input').value = '';
  renderSettings();
};
$('save-settings-btn').onclick = () => {
  socket.emit('streamer:update_settings', {
    autoProfanityFilter: $('setting-auto-profanity').checked,
    manualBlockedWords: currentSettings.manualBlockedWords,
    slowModeSeconds: Math.max(0, Math.min(500, Number($('setting-slowmode').value) || 0))
  }, () => showToast('Filtre ayarları kaydedildi.'));
};

// ==================== SOHBET & BAĞIŞ ====================
let activeMsgMenuId = null;

window.toggleMsgMenu = (msgId) => {
  activeMsgMenuId = activeMsgMenuId === msgId ? null : msgId;
  renderMessages();
};

window.pinChatMsg = (msgId, username, content) => {
  socket.emit('stream:pin_message', { messageId: msgId, text: `${username}: ${content}` });
  activeMsgMenuId = null;
  renderMessages();
  showToast('📌 Mesaj sohbete sabitlendi!');
};

window.openUserProfileModal = (userId, username, displayName) => {
  const u = (allUsers || []).find((x) => x.id === userId);
  const isMod = streamModIds.includes(userId);
  const isCreator = currentStream?.streamer_id === userId;
  const isTargetAdmin = u?.role === 'streamer' || username === 'Yönetici';
  const badge = isTargetAdmin ? '🛡️👑 Yönetici' : isCreator ? '👑 Yayıncı' : isMod ? '🛡️ Moderatör' : '👤 İzleyici';

  $('upm-title').textContent = displayName || username;
  let controls = '';
  if (isStreamOwner && userId !== currentUser?.id && !isCreator && !isTargetAdmin) {
    controls = `
      <hr class="sep" />
      <div style="display:flex;flex-direction:column;gap:8px;">
        <button class="btn primary full" onclick="toggleStreamMod(${userId})">${isMod ? '🛡️ Moderatörlüğü Kaldır' : '🛡️ Bu Yayında Moderatör Yap'}</button>
        <button class="btn full" onclick="promptTimeout(${userId}, '${escapeHtml(username)}')">⏳ Kısıtla (1-60 dk)</button>
        <button class="btn warning full" onclick="banStream(${userId}); $('user-profile-modal').classList.add('hidden');">🚫 Yayın Boyunca Engelle</button>
        ${currentUser?.role === 'streamer' ? `<button class="btn danger full" onclick="banPerm(${userId}); $('user-profile-modal').classList.add('hidden');">⛔ Komple Engelle</button>` : ''}
      </div>
    `;
  }

  const avatarHtml = u?.avatar_url
    ? `<img src="${escapeHtml(u.avatar_url)}" style="width:44px;height:44px;border-radius:50%;object-fit:cover;" />`
    : `<div class="avatar-circle">${escapeHtml((displayName || username || 'U')[0].toUpperCase())}</div>`;

  const extraInfo = [
    u?.full_name ? `🪪 Ad Soyad: ${escapeHtml(u.full_name)}` : '',
    u?.gender ? `⚧ Cinsiyet: ${escapeHtml(u.gender)}` : '',
    u?.city ? `📍 İl: ${escapeHtml(u.city)}` : '',
    u?.about_me ? `📝 Hakkında: ${escapeHtml(u.about_me)}` : ''
  ].filter(Boolean).join('<br/>');

  $('upm-body').innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;">
      ${avatarHtml}
      <div>
        <div style="font-weight:800;font-size:1.05rem;">${escapeHtml(displayName || username)}</div>
        <div class="muted">@${escapeHtml(username)} • ${badge}</div>
      </div>
    </div>
    ${extraInfo ? `<div class="muted" style="background:#121212;padding:8px 10px;border-radius:8px;line-height:1.5;">${extraInfo}</div>` : ''}
    <div id="upm-mutuals" class="muted" style="font-size:0.82rem;">👥 Ortak arkadaşlar yükleniyor...</div>
    ${userId !== currentUser?.id ? `
      <div class="inline-group">
        <button class="btn small primary" onclick="sendFriendRequest(${userId})">➕ Arkadaş Ekle</button>
        ${currentStream ? `<button class="btn small success" onclick="inviteUserToStream(${userId})">🎙️ Yayına Çağır</button>` : ''}
      </div>
    ` : ''}
    ${controls}
  `;
  $('user-profile-modal').classList.remove('hidden');

  if (token && userId !== currentUser?.id) {
    fetch(`/api/users/${userId}/mutual`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        const list = d.mutuals || [];
        const mEl = $('upm-mutuals');
        if (mEl) {
          mEl.textContent = list.length
            ? `👥 Ortak Arkadaşlar (${list.length}): ${list.map((x) => x.display_name || x.username).join(', ')}`
            : '👥 Ortak arkadaş yok.';
        }
      })
      .catch(() => {});
  } else if ($('upm-mutuals')) {
    $('upm-mutuals').textContent = '';
  }
};

window.toggleStreamMod = (targetUserId) => {
  socket.emit('streamer:toggle_stream_mod', { targetUserId }, (res) => {
    if (res?.ok) {
      showToast(res.isMod ? '🛡️ Kullanıcı bu yayında Moderatör yapıldı!' : 'Moderatörlük kaldırıldı.');
      $('user-profile-modal').classList.add('hidden');
    }
  });
};

function renderMessages() {
  const canHide = isStreamOwner || isCurrentStreamMod || currentUser?.can_hide_messages;
  const canPin = isStreamOwner || isCurrentStreamMod;
  const canTimeout = currentUser?.can_timeout;
  $('chat-messages').innerHTML = messages
    .map((m) => {
      if (m.deleted) {
        return `
        <div class="msg" style="opacity:0.65;border-left:3px solid #666;font-style:italic;">
          🗑️ Bu mesaj <strong>${escapeHtml(m.deleted_by || 'Yayıncı')}</strong> tarafından silindi.
        </div>`;
      }
      const isCreatorMsg = m.user_id === currentStream?.streamer_id;
      const isAdminMsg = m.role === 'admin' || m.username === 'Yönetici';
      const isModMsg = streamModIds.includes(m.user_id);

      const actions = [];
      if (canPin && (isStreamOwner || !isCreatorMsg)) {
        actions.push(`<button onclick="event.stopPropagation(); pinChatMsg(${m.id}, '${escapeHtml(m.display_name || m.username)}', '${escapeHtml(m.content).replace(/'/g, '')}')">📌 Sabitle</button>`);
      }
      if (isStreamOwner) {
        actions.push(`<button onclick="event.stopPropagation(); deleteMsg(${m.id})">🗑️ Sil</button>`);
      }
      if (canHide && !m.hidden_from_viewers && (isStreamOwner || (!isCreatorMsg && !isAdminMsg))) {
        actions.push(`<button onclick="event.stopPropagation(); hideMsg(${m.id})">👁️ Gizle</button>`);
      }
      if (!isStreamOwner && canTimeout && !isCreatorMsg && !isAdminMsg && m.user_id !== currentUser?.id) {
        actions.push(`<button onclick="event.stopPropagation(); modTimeoutFixed(${m.user_id},10)">10dk</button>`);
        actions.push(`<button onclick="event.stopPropagation(); modTimeoutFixed(${m.user_id},30)">30dk</button>`);
      }

      const senderUser = (allUsers || []).find((x) => x.id === m.user_id);
      const avatarImg = senderUser?.avatar_url ? renderAvatarTag(senderUser.avatar_url, 22, 'margin-right:5px;') : '';
      const isGuestMsg = m.role === 'guest' || String(m.username || '').startsWith('Misafir_');
      const roleClass = isAdminMsg ? 'admin-msg' : (isCreatorMsg ? 'streamer-msg' : (isModMsg ? 'mod-msg' : (isGuestMsg ? 'guest-msg' : '')));
      const creatorLabel = isCreatorMsg ? ' <span style="font-size:0.74rem;opacity:0.95;background:rgba(0,0,0,0.3);padding:1px 6px;border-radius:6px;margin-left:4px;">Bu kanalda Yönetici</span>' : '';
      const showMenu = activeMsgMenuId === m.id && actions.length > 0;
      const msgHtml = (() => {
        const c = String(m.content || '');
        if (c.startsWith('[STICKER]')) {
          const parts = c.replace('[STICKER]', '').split('|');
          return `<div class="chat-sticker-card anim-bounce"><span style="font-size:2.4rem;">${escapeHtml(parts[0] || '🎭')}</span><span style="font-size:0.85rem;">${escapeHtml(parts[1] || '')}</span></div>`;
        }
        if (c.startsWith('[GIF]')) {
          const parts = c.replace('[GIF]', '').split('|');
          const url = parts[0] || '';
          const anim = parts[1] === 'bounce' ? 'anim-bounce' : (parts[1] === 'shake' ? 'anim-shake' : '');
          return `<img src="${escapeHtml(url)}" class="chat-gif-img ${anim}" alt="GIF" />`;
        }
        if (c.startsWith('[FILE]')) {
          const parts = c.replace('[FILE]', '').split('|');
          const url = parts[0] || '';
          const fname = parts[1] || 'Dosya';
          return `
            <div style="background:rgba(0,0,0,0.35);border:1px solid var(--border);border-radius:8px;padding:8px;margin-top:4px;">
              <div style="font-weight:700;margin-bottom:6px;">📁 ${escapeHtml(fname)}</div>
              <div class="inline-group" style="justify-content:center;">
                <a href="${escapeHtml(url)}" target="_blank" rel="noopener" class="btn small primary" onclick="event.stopPropagation()">👁️ Görüntüle</a>
                <a href="${escapeHtml(url)}" download="${escapeHtml(fname)}" class="btn small success" onclick="event.stopPropagation()">⬇️ İndir</a>
              </div>
            </div>`;
        }
        return escapeHtml(c);
      })();
      return `
      <div class="msg ${m.is_donation ? 'donation' : ''} ${m.hidden_from_viewers ? 'hidden-msg' : ''} ${roleClass}" onclick="toggleMsgMenu(${m.id})" style="cursor:pointer;">
        <div class="msg-head">
          <span class="msg-user ${isAdminMsg ? 'admin-user' : (isCreatorMsg ? 'streamer' : '')}" onclick="event.stopPropagation(); openUserProfileModal(${m.user_id}, '${escapeHtml(m.username)}', '${escapeHtml(m.display_name || m.username)}')">
            ${avatarImg}${isAdminMsg ? '<span class="admin-icon">🛡️👑</span>' : (isCreatorMsg ? '👑 ' : (isModMsg ? '🛡️ ' : ''))}@${escapeHtml(m.username)}${creatorLabel}
          </span>
          ${m.is_donation ? `<span class="donation-tag">${getDonationVisual(m.donation_amount).icon} ${Number(m.donation_amount).toLocaleString('tr-TR')} TL</span>` : ''}
        </div>
        <div class="msg-content">${msgHtml}</div>
        ${m.song_title ? `<div class="song-tag">🎵 ${escapeHtml(m.song_artist)} - ${escapeHtml(m.song_title)}</div>` : ''}
        ${m.hidden_from_viewers && isStreamOwner ? `<div class="muted" style="font-size:0.72rem;">👁️ Gizlendi (${escapeHtml(m.hidden_by)})</div>` : ''}
        ${showMenu ? `<div class="msg-actions">${actions.join('')}</div>` : ''}
      </div>`;
    })
    .join('');
  $('chat-messages').scrollTop = $('chat-messages').scrollHeight;
}
window.deleteMsg = (messageId) => socket.emit('mod:delete_message', { messageId });
window.hideMsg = (messageId) => socket.emit('mod:hide_message', { messageId });

$('mode-msg-btn').onclick = () => {
  composerMode = 'message';
  $('mode-msg-btn').classList.add('active');
  $('mode-donate-btn').classList.remove('active');
  $('donation-box').classList.add('hidden');
};
$('mode-donate-btn').onclick = () => {
  composerMode = 'donation';
  $('mode-donate-btn').classList.add('active');
  $('mode-msg-btn').classList.remove('active');
  $('donation-box').classList.remove('hidden');
};
if ($('don-type-demo')) {
  $('don-type-demo').onclick = () => {
    donationPaymentMode = 'demo';
    $('don-type-demo').classList.add('active');
    $('don-type-real').classList.remove('active');
    $('real-payment-info')?.classList.add('hidden');
  };
}
if ($('don-type-real')) {
  $('don-type-real').onclick = () => {
    donationPaymentMode = 'real';
    $('don-type-real').classList.add('active');
    $('don-type-demo').classList.remove('active');
    $('real-payment-info')?.classList.remove('hidden');
  };
}
document.querySelectorAll('.amt-btn').forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll('.amt-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    $('custom-amount').value = b.dataset.amt;
  };
});
$('include-song-checkbox').onchange = () => $('song-picker').classList.toggle('hidden', !$('include-song-checkbox').checked);

async function searchSongs() {
  const q = $('song-search-input').value.trim();
  const res = await fetch(`/api/songs/search?q=${encodeURIComponent(q)}`);
  const data = await res.json();
  const box = $('song-search-results');
  box.classList.remove('hidden');
  box.innerHTML = '';
  (data.results || []).forEach((s) => {
    const item = document.createElement('div');
    item.className = 'song-result-item';
    item.innerHTML = `${s.artwork ? `<img src="${escapeHtml(s.artwork)}" alt="" />` : '<span>🎵</span>'}<div><strong>${escapeHtml(s.title)}</strong><div class="muted">${escapeHtml(s.artist)} ${s.duration ? `• ${s.duration}` : ''}</div></div>`;
    item.onclick = () => {
      selectedSong = s;
      $('manual-artist').value = s.artist;
      $('manual-title').value = s.title;
      box.classList.add('hidden');
      $('selected-song-preview').classList.remove('hidden');
      $('selected-song-preview').innerHTML = `<span>✅ ${escapeHtml(s.title)}</span><button type="button" class="btn small" onclick="clearSelectedSong()">Değiştir</button>`;
    };
    box.appendChild(item);
  });
}
window.clearSelectedSong = () => {
  selectedSong = null;
  $('manual-artist').value = '';
  $('manual-title').value = '';
  $('selected-song-preview').classList.add('hidden');
};
$('song-search-btn').onclick = searchSongs;
$('song-search-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); searchSongs(); } });

$('chat-form').onsubmit = (e) => {
  e.preventDefault();
  $('chat-error').classList.add('hidden');
  if (!socket || !socket.connected) {
    $('chat-error').textContent = 'Sunucu bağlantısı koptu. Lütfen sayfayı yenileyin (F5).';
    $('chat-error').classList.remove('hidden');
    return;
  }
  const content = $('chat-input').value.trim();
  const isDonation = composerMode === 'donation';
  let amount = 0, song = null;

  if (isDonation) {
    const rawAmt = $('custom-amount').value.trim();
    amount = rawAmt === '' ? 1 : Number(rawAmt);
    if (!Number.isFinite(amount) || amount < 1 || amount > 1000000) {
      $('chat-error').textContent = 'Bağış tutarı 1 TL ile 1.000.000 TL arasında olmalıdır.';
      $('chat-error').classList.remove('hidden');
      return;
    }
    if ($('include-song-checkbox').checked) {
      const mediaLink = $('media-link-input').value.trim();
      let artist = $('manual-artist').value.trim();
      let title = $('manual-title').value.trim();
      let videoId = selectedSong?.videoId || '';

      if (mediaLink) {
        const ytId = extractYouTubeId(mediaLink);
        if (ytId) {
          videoId = ytId;
          artist = artist || 'YouTube';
          title = title || 'YouTube Video / Şarkı';
        } else {
          videoId = `url:${mediaLink}`;
          if (/spotify\.com/i.test(mediaLink)) { artist = artist || 'Spotify'; title = title || 'Spotify Bağlantısı'; }
          else if (/instagram\.com/i.test(mediaLink)) { artist = artist || 'Instagram'; title = title || 'Instagram Gönderi / Reels'; }
          else if (/facebook\.com|fb\.watch/i.test(mediaLink)) { artist = artist || 'Facebook'; title = title || 'Facebook Video'; }
          else if (/x\.com|twitter\.com/i.test(mediaLink)) { artist = artist || 'X (Twitter)'; title = title || 'X Paylaşımı'; }
          else if (isImageUrl(mediaLink)) { artist = artist || 'Fotoğraf'; title = title || 'Görsel (10 sn)'; }
          else { artist = artist || 'Medya'; title = title || mediaLink.slice(0, 40); }
        }
      }

      if (!artist || !title) {
        $('chat-error').textContent = 'Lütfen bir link yapıştırın, şarkı seçin veya şarkıcı/şarkı adı girin.';
        $('chat-error').classList.remove('hidden');
        return;
      }
      song = { artist, title, videoId, duration: selectedSong?.duration || '', artwork: selectedSong?.artwork || '' };
    }
  }

  const finalContent = isDonation
    ? `${donationPaymentMode === 'real' ? '[💳 GERÇEK ÖDEME] ' : '[🧪 DENEME] '}${content}`
    : content;

  socket.emit('chat:send', { content: finalContent, isDonation, amount, song }, (res) => {
    if (res?.error) {
      $('chat-error').textContent = res.error;
      $('chat-error').classList.remove('hidden');
      return;
    }
    $('chat-input').value = '';
    if (isDonation) {
      clearSelectedSong();
      $('media-link-input').value = '';
      showToast('Bağışınız gönderildi! 🎉');
    }
  });
};

// ==================== WEBRTC CANLI GÖRÜNTÜLÜ GÖRÜŞME ====================
let localMediaStream = null;
const rtcPeers = new Map();
const rtcPendingIce = new Map();
const RTC_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' }
  ]
};

async function flushPendingIce(peerId, pc) {
  const list = rtcPendingIce.get(peerId) || [];
  rtcPendingIce.delete(peerId);
  for (const cand of list) {
    try { await pc.addIceCandidate(new RTCIceCandidate(cand)); } catch (_) {}
  }
}

function cleanupRtc() {
  if (localMediaStream) {
    localMediaStream.getTracks().forEach((t) => t.stop());
    localMediaStream = null;
  }
  removePeerVideo('local');
  for (const [id] of [...rtcPeers]) removePeerVideo(id);
  rtcPendingIce.clear();
  if ($('rtc-toggle-btn')) {
    $('rtc-toggle-btn').disabled = false;
    $('rtc-toggle-btn').textContent = isStreamOwner ? '📹 Kamera & Mikrofon Aç' : '🙋 Yayına Katılma İsteği Gönder';
  }
  if ($('rtc-screen-btn')) $('rtc-screen-btn').textContent = '🖥️ Ekran Paylaş';
  if ($('rtc-mute-btn')) $('rtc-mute-btn').classList.add('hidden');
}

function addVideoTile(id, label, stream, muted = false) {
  const empty = $('rtc-empty-msg');
  if (empty) empty.classList.add('hidden');
  let tile = document.getElementById(`rtc-tile-${id}`);
  const hasVideo = stream && stream.getVideoTracks().length > 0;
  if (!tile) {
    tile = document.createElement('div');
    tile.id = `rtc-tile-${id}`;
    tile.style.cssText = 'position:relative;background:#111;border-radius:10px;overflow:hidden;aspect-ratio:16/9;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;';
    tile.innerHTML = `
      <video autoplay playsinline style="width:100%;height:100%;object-fit:cover;${hasVideo ? '' : 'display:none;'}"></video>
      <div class="rtc-audio-badge" style="${hasVideo ? 'display:none;' : 'display:flex;'}flex-direction:column;align-items:center;gap:6px;color:#fff;">
        <span style="font-size:2rem;">🎤</span>
        <span style="font-size:0.8rem;opacity:0.85;">Canlı Ses</span>
      </div>
      <div style="position:absolute;bottom:6px;left:8px;background:rgba(0,0,0,0.75);padding:2px 8px;border-radius:6px;font-size:0.75rem;color:#fff;">${escapeHtml(label)}</div>
    `;
    $('video-call-grid').appendChild(tile);
  }
  const v = tile.querySelector('video');
  v.muted = muted;
  v.srcObject = stream;
  const playPromise = v.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      if (!muted && !tile.querySelector('.rtc-unmute-btn')) {
        const btn = document.createElement('button');
        btn.className = 'btn small red rtc-unmute-btn';
        btn.textContent = '🔊 Sesi Aç';
        btn.style.cssText = 'position:absolute;top:8px;right:8px;z-index:5;';
        btn.onclick = () => {
          v.muted = false;
          v.play().catch(() => {});
          btn.remove();
        };
        tile.appendChild(btn);
      }
    });
  }
}

function removePeerVideo(id) {
  const pc = rtcPeers.get(id);
  if (pc) { pc.close(); rtcPeers.delete(id); }
  rtcPendingIce.delete(id);
  const tile = document.getElementById(`rtc-tile-${id}`);
  if (tile) tile.remove();
  if ($('video-call-grid') && $('video-call-grid').children.length <= 1 && $('rtc-empty-msg')) {
    $('rtc-empty-msg').textContent = 'Henüz kamerasını açan yok.';
    $('rtc-empty-msg').classList.remove('hidden');
  }
}

function createPeerConnection(peerId, peerName) {
  if (rtcPeers.has(peerId)) {
    rtcPeers.get(peerId).close();
  }
  const pc = new RTCPeerConnection(RTC_CONFIG);
  rtcPeers.set(peerId, pc);

  if (localMediaStream) {
    localMediaStream.getTracks().forEach((t) => pc.addTrack(t, localMediaStream));
  }
  pc.onicecandidate = (e) => {
    if (e.candidate) socket.emit('rtc:ice', { to: peerId, candidate: e.candidate });
  };
  pc.ontrack = (e) => {
    const remoteStream = (e.streams && e.streams[0]) || new MediaStream([e.track]);
    addVideoTile(peerId, peerName || 'Katılımcı', remoteStream, false);
  };
  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
      removePeerVideo(peerId);
    }
  };
  return pc;
}

window.decideRtcJoin = (targetUserId, targetSocketId, approve) => {
  $('rtc-request-alert').classList.add('hidden');
  socket.emit('rtc:decide_join', { targetUserId, targetSocketId, approve });
};

async function acquireLocalMedia() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('HTTPS_REQUIRED');
  }
  try {
    return await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 640 }, height: { ideal: 360 } },
      audio: true
    });
  } catch (err1) {
    if (err1 && (err1.name === 'NotAllowedError' || err1.name === 'PermissionDeniedError')) {
      throw err1;
    }
    try {
      return await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    } catch (err2) {
      return await navigator.mediaDevices.getUserMedia({ video: false, audio: true });
    }
  }
}

async function startLocalCameraAndJoin() {
  $('rtc-toggle-btn').disabled = true;
  $('rtc-toggle-btn').textContent = '⏳ Kamera açılıyor...';
  try {
    localMediaStream = await acquireLocalMedia();
    const hasAudio = localMediaStream.getAudioTracks().length > 0;
    const hasVideo = localMediaStream.getVideoTracks().length > 0;
    const labelSuffix = hasVideo && hasAudio ? '(Sen)' : (hasVideo ? '(Kamera)' : '(Sadece Ses)');
    addVideoTile('local', `${currentUser?.display_name || 'Ben'} ${labelSuffix}`, localMediaStream, true);
    $('rtc-toggle-btn').disabled = false;
    $('rtc-toggle-btn').textContent = hasVideo ? '⏹ Kamerayı Kapat' : '⏹ Mikrofonu Kapat';
    if ($('rtc-mute-btn')) {
      $('rtc-mute-btn').classList.toggle('hidden', !hasAudio);
      $('rtc-mute-btn').textContent = '🎤 Mikrofon Kapat';
    }
    socket.emit('rtc:join');
    showToast(hasVideo ? '📹 Canlı kamera & ses açıldı!' : '🎤 Canlı mikrofon yayını açıldı!');
  } catch (err) {
    $('rtc-toggle-btn').disabled = false;
    $('rtc-toggle-btn').textContent = isStreamOwner ? '📹 Kamera & Mikrofon Aç' : '🙋 Yayına Katılma İsteği Gönder';
    let msg = 'Kamera veya mikrofon açılamadı.';
    if (err?.message === 'HTTPS_REQUIRED') {
      msg = 'Tarayıcı kamera/mikrofon erişimi için güvenli HTTPS bağlantısı gerektiriyor.';
    } else if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
      msg = 'Kamera/mikrofon izni reddedildi. Tarayıcı adres çubuğundaki kilit simgesinden izin verin.';
    } else if (err?.name === 'NotFoundError' || err?.name === 'DevicesNotFoundError') {
      msg = 'Cihazınızda bağlı kamera veya mikrofon bulunamadı.';
    } else if (err?.name === 'NotReadableError') {
      msg = 'Kamera veya mikrofon başka bir uygulama tarafından kullanılıyor.';
    }
    if ($('rtc-empty-msg')) {
      $('rtc-empty-msg').textContent = `⚠️ ${msg}`;
      $('rtc-empty-msg').classList.remove('hidden');
    }
    showToast(msg);
  }
}

$('rtc-toggle-btn').onclick = async () => {
  if (localMediaStream) {
    cleanupRtc();
    socket.emit('rtc:leave');
    return;
  }

  // Yayıncı doğrudan açar; diğer izleyiciler yayıncıya istek atmak zorundadır
  if (isStreamOwner) {
    startLocalCameraAndJoin();
  } else {
    $('rtc-toggle-btn').disabled = true;
    $('rtc-toggle-btn').textContent = '⏳ İstek Gönderildi...';
    socket.emit('rtc:request_join', {}, (res) => {
      if (res?.error) {
        showToast(res.error);
        $('rtc-toggle-btn').disabled = false;
        $('rtc-toggle-btn').textContent = '🙋 Yayına Katılma İsteği Gönder';
      } else {
        showToast('🙋 Yayına katılma isteğiniz yayıncıya gönderildi!');
      }
    });
  }
};

if ($('rtc-screen-btn')) {
  $('rtc-screen-btn').onclick = async () => {
    try {
      if (localMediaStream) {
        cleanupRtc();
        socket.emit('rtc:leave');
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        return showToast('Tarayıcınız ekran paylaşımını desteklemiyor.');
      }
      localMediaStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      addVideoTile('local', `${currentUser?.display_name || 'Yayıncı'} (Ekran Paylaşımı)`, localMediaStream, true);
      $('rtc-screen-btn').textContent = '⏹ Ekran Paylaşımını Durdur';
      socket.emit('rtc:join');
      localMediaStream.getVideoTracks()[0].onended = () => {
        cleanupRtc();
        socket.emit('rtc:leave');
      };
    } catch (_) {
      showToast('Ekran paylaşımı iptal edildi veya desteklenmiyor.');
    }
  };
}

$('rtc-mute-btn').onclick = () => {
  if (!localMediaStream) return;
  const audioTrack = localMediaStream.getAudioTracks()[0];
  if (!audioTrack) return;
  audioTrack.enabled = !audioTrack.enabled;
  $('rtc-mute-btn').textContent = audioTrack.enabled ? '🎤 Mikrofon Kapat' : '🔇 Mikrofon Aç';
};

// ==================== 10 YENİ ÖZELLİK KONTROLLERİ ====================
let lastStats = { totalDonations: 0, totalMessages: 0, totalSongs: 0 };
function renderStatsAndGoal(stats) {
  lastStats = stats || lastStats;
  $('stat-donations').textContent = `${Number(lastStats.totalDonations || 0).toLocaleString('tr-TR')} TL`;
  $('stat-messages').textContent = lastStats.totalMessages || 0;
  $('stat-songs').textContent = lastStats.totalSongs || 0;

  const goal = Number(currentStream?.donation_goal || 0);
  const goalTitle = currentStream?.donation_goal_title || 'Bağış Hedefi';
  const hud = $('video-top-donation-hud');
  if (goal > 0) {
    if (hud) {
      $('hud-goal-title').textContent = goalTitle;
      $('hud-goal-target').textContent = `${goal.toLocaleString('tr-TR')} TL`;
      $('hud-goal-current').textContent = `${Number(lastStats.totalDonations).toLocaleString('tr-TR')} TL`;
      hud.classList.remove('hidden');
    }
  } else {
    if (hud) hud.classList.add('hidden');
  }
}

let uptimeInterval = null;
let celebratedMilestones = new Set();
function startUptimeTimer(createdAt) {
  if (uptimeInterval) clearInterval(uptimeInterval);
  celebratedMilestones = new Set();
  const startMs = createdAt ? new Date(createdAt.replace(' ', 'T') + 'Z').getTime() : Date.now();
  const milestones = [
    { sec: 60, text: '1. dakikaya' },
    { sec: 600, text: '10. dakikaya' },
    { sec: 1200, text: '20. dakikaya' },
    { sec: 1800, text: '30. dakikaya' },
    { sec: 3600, text: '1. saate' },
    { sec: 7200, text: '2. saate' },
    { sec: 10800, text: '3. saate' }
  ];
  const update = () => {
    const diff = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
    const h = String(Math.floor(diff / 3600)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
    const s = String(diff % 60).padStart(2, '0');
    $('stream-uptime-badge').textContent = `${h}:${m}:${s}`;

    if (currentStream && currentStream.streamer_id === currentUser?.id) {
      for (const ms of milestones) {
        if (diff >= ms.sec && diff <= ms.sec + 5 && !celebratedMilestones.has(ms.sec)) {
          celebratedMilestones.add(ms.sec);
          playNamedSound('melody');
          showToast(`🎉 Bravo! Yayında ${ms.text} ulaştınız!`);
        }
      }
    }
  };
  update();
  uptimeInterval = setInterval(update, 1000);
}

$('cinema-mode-btn').onclick = () => {
  const layout = document.querySelector('.yt-layout');
  const isCinema = layout.style.gridTemplateColumns === '1fr';
  layout.style.gridTemplateColumns = isCinema ? '' : '1fr';
  $('cinema-mode-btn').textContent = isCinema ? '📺 Sinema' : '📺 Normal';
};

$('sfx-toggle-btn').onclick = () => {
  sfxEnabled = !sfxEnabled;
  $('sfx-toggle-btn').textContent = sfxEnabled ? '🔔 Ses Açık' : '🔕 Ses Kapalı';
};

$('quality-select').onchange = (e) => {
  const q = e.target.value;
  if (ytPlayer && ytPlayer.setPlaybackQuality) {
    ytPlayer.setPlaybackQuality(q);
  }
  showToast(`🎞️ Video kalitesi ayarlandı: ${e.target.options[e.target.selectedIndex].text}`);
};

$('share-stream-btn').onclick = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast('📋 Yayın linki kopyalandı!');
  } catch (_) {
    showToast(window.location.href);
  }
};

$('ctrl-random-song').onclick = async () => {
  const res = await fetch('/api/songs/search?q=');
  const data = await res.json();
  const list = data.results || [];
  if (!list.length) return;
  const pick = list[Math.floor(Math.random() * list.length)];
  socket.emit('song:streamer_add', { ...pick, playNow: true });
  showToast(`🎲 Rastgele şarkı: ${pick.artist} - ${pick.title}`);
};

$('save-goal-btn').onclick = () => {
  socket.emit('stream:set_goal', {
    goal: Number($('goal-input').value || 0),
    title: $('goal-title-input')?.value.trim() || 'Bağış Hedefi'
  });
  showToast('🎯 Bağış hedefi güncellendi!');
};

$('announce-btn').onclick = () => {
  const txt = $('announce-input').value.trim();
  if (!txt) return;
  socket.emit('stream:announce', { text: txt });
  $('announce-input').value = '';
};

$('toggle-chat-lock-btn').onclick = () => socket.emit('stream:toggle_chat_lock');

document.querySelectorAll('.quick-msg-btn').forEach((btn) => {
  btn.onclick = () => {
    const emoji = btn.dataset.emoji;
    if (emoji) {
      // Yayın ekranında da uçan emoji olarak göster
      const el = document.createElement('div');
      el.className = 'floating-emoji';
      el.textContent = emoji;
      el.style.left = `${15 + Math.random() * 70}%`;
      $('reaction-layer')?.appendChild(el);
      setTimeout(() => el.remove(), 2200);
      socket.emit('stream:react', { emoji });
    }
    socket.emit('chat:send', { content: btn.textContent, isDonation: false }, (res) => {
      if (res?.error) showToast(res.error);
    });
  };
});

// ==================== KİTAPLIK MODU (SUNUCU DEPOLAMA) ====================
async function fetchLibrary() {
  if (!token) return;
  const sId = currentStream?.id || 0;
  const res = await fetch(`/api/library?streamId=${sId}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) return;
  const data = await res.json();
  const items = data.items || [];
  const pending = data.pending || [];

  const pendSec = $('library-pending-section');
  const pendBox = $('library-pending-list');
  if (pendSec && pendBox) {
    pendSec.classList.toggle('hidden', !pending.length);
    pendBox.innerHTML = pending
      .map(
        (p) => `
      <div class="playlist-item" style="border:1px solid var(--gold);">
        <div>
          <strong>📩 ${escapeHtml(p.original_name)}</strong>
          <div class="muted">Gönderen: @${escapeHtml(p.sender_name || 'İzleyici')}</div>
        </div>
        <div class="inline-group">
          <button class="btn small success" onclick="decideLibraryItem(${p.id}, true)">✅ Kitaplığa Ekle</button>
          <button class="btn small danger" onclick="decideLibraryItem(${p.id}, false)">❌ Reddet</button>
        </div>
      </div>`
      )
      .join('');
  }

  const box = $('library-list');
  if (!items.length) {
    box.innerHTML = '<div class="muted">Kitaplığınız şu an boş. Yukarıdan dosya yükleyebilirsiniz.</div>';
    return;
  }
  box.innerHTML = items
    .map((it) => {
      const kb = it.file_size ? `${(it.file_size / (1024 * 1024)).toFixed(2)} MB` : '';
      return `
      <div class="playlist-item">
        <div>
          <strong>📄 ${escapeHtml(it.original_name)}</strong>
          <div class="muted">${kb} • ${escapeHtml(it.created_at || '')}</div>
        </div>
        <div class="inline-group">
          <button class="btn small primary" onclick="publishLibraryItem('${escapeHtml(it.url)}', '${escapeHtml(it.original_name)}')">▶ Yayınla</button>
          <button class="btn small danger" onclick="deleteLibraryItem(${it.id})">Sil</button>
        </div>
      </div>`;
    })
    .join('');
}

window.publishLibraryItem = (url, name) => {
  socket.emit('song:streamer_add', {
    artist: '📚 Kitaplık',
    title: name,
    videoId: `url:${url}`,
    playNow: true
  });
  // Sohbet kısmında da Görüntüle / İndir kartı paylaş
  socket.emit('chat:send', { content: `[FILE]${url}|${name}`, isDonation: false });
  showToast(`📚 "${name}" yayında ve sohbette paylaşıldı!`);
};

window.deleteLibraryItem = async (id) => {
  if (!confirm('Bu dosyayı kitaplıktan silmek istediğinize emin misiniz?')) return;
  const res = await fetch(`/api/library/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (res.ok) {
    showToast('Dosya kitaplıktan silindi.');
    fetchLibrary();
  }
};

$('library-upload-btn').onclick = async () => {
  const input = $('library-file-input');
  const file = input?.files?.[0];
  if (!file) return showToast('Lütfen bir dosya seçin.');
  const fd = new FormData();
  fd.append('file', file);
  $('library-upload-btn').disabled = true;
  $('library-upload-btn').textContent = 'Yükleniyor...';
  try {
    const res = await fetch('/api/library/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: fd
    });
    const data = await res.json();
    if (!res.ok) showToast(data.error || 'Yükleme başarısız.');
    else {
      input.value = '';
      showToast(`✅ "${data.item.original_name}" kitaplığa eklendi!`);
      fetchLibrary();
    }
  } catch (_) {
    showToast('Yükleme sırasında hata oluştu.');
  } finally {
    $('library-upload-btn').disabled = false;
    $('library-upload-btn').textContent = '⬆️ Yükle';
  }
};

let avatarTrimNeeded = false;
if ($('avatar-file-input')) {
  $('avatar-file-input').onchange = () => {
    const file = $('avatar-file-input')?.files?.[0];
    avatarTrimNeeded = false;
    $('avatar-trim-box')?.classList.add('hidden');
    if (!file) return;
    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      showToast('Profile sadece resim veya 3 saniyelik kısa video yükleyebilirsiniz.');
      $('avatar-file-input').value = '';
      return;
    }
    if (file.type.startsWith('video/')) {
      const preview = $('avatar-trim-preview');
      preview.src = URL.createObjectURL(file);
      preview.onloadedmetadata = () => {
        if (preview.duration > 3.1) {
          avatarTrimNeeded = true;
          const maxStart = Math.max(0, preview.duration - 3);
          $('avatar-trim-start').max = maxStart.toFixed(1);
          $('avatar-trim-start').value = '0';
          $('avatar-trim-start-val').textContent = '0.0 sn';
          $('avatar-trim-box').classList.remove('hidden');
          preview.currentTime = 0;
          preview.play().catch(() => {});
        }
      };
    }
  };
}
if ($('avatar-trim-start')) {
  $('avatar-trim-start').oninput = (e) => {
    const t = Number(e.target.value);
    $('avatar-trim-start-val').textContent = `${t.toFixed(1)} sn`;
    const preview = $('avatar-trim-preview');
    if (preview) { preview.currentTime = t; preview.play().catch(() => {}); }
  };
}

async function trimVideoTo3Seconds(file, startSec) {
  return new Promise((resolve, reject) => {
    const vid = document.createElement('video');
    vid.muted = true;
    vid.playsInline = true;
    vid.src = URL.createObjectURL(file);
    vid.onloadedmetadata = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const stream = canvas.captureStream(24);
      const rec = new MediaRecorder(stream, { mimeType: 'video/webm' });
      const chunks = [];
      rec.ondataavailable = (ev) => ev.data.size && chunks.push(ev.data);
      rec.onstop = () => resolve(new File([new Blob(chunks, { type: 'video/webm' })], 'avatar.webm', { type: 'video/webm' }));
      vid.currentTime = startSec;
      vid.onseeked = () => {
        rec.start();
        vid.play().catch(() => {});
        const draw = () => {
          if (rec.state !== 'recording') return;
          ctx.drawImage(vid, 0, 0, 256, 256);
          requestAnimationFrame(draw);
        };
        draw();
        setTimeout(() => {
          vid.pause();
          if (rec.state === 'recording') rec.stop();
        }, 3000);
      };
    };
    vid.onerror = reject;
  });
}

$('upload-avatar-btn').onclick = async () => {
  let file = $('avatar-file-input')?.files?.[0];
  if (!file) return showToast('Lütfen bir resim veya kısa video seçin.');
  if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
    return showToast('Sadece resim veya 3 saniyelik video yükleyebilirsiniz.');
  }
  $('upload-avatar-btn').disabled = true;
  $('upload-avatar-btn').textContent = avatarTrimNeeded ? 'Kırpılıyor...' : 'Yükleniyor...';
  try {
    if (file.type.startsWith('video/') && avatarTrimNeeded) {
      const startSec = Number($('avatar-trim-start')?.value || 0);
      file = await trimVideoTo3Seconds(file, startSec);
    }
    const fd = new FormData();
    fd.append('avatar', file);
    const res = await fetch('/api/user/avatar', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: fd
    });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || 'Yüklenemedi.');
    currentUser = data.user;
    $('avatar-trim-box')?.classList.add('hidden');
    if ($('set-avatar-preview-wrap')) {
      $('set-avatar-preview-wrap').innerHTML = renderAvatarTag(data.avatar_url, 48);
    }
    if (currentStream && currentStream.streamer_id === currentUser.id) {
      currentStream.streamer_avatar_url = data.avatar_url;
      renderStreamMeta();
    }
    const idx = allUsers.findIndex((x) => x.id === currentUser.id);
    if (idx >= 0) allUsers[idx].avatar_url = data.avatar_url;
    renderMessages();
    showToast('✅ Profil fotoğrafınız / 3 sn videonuz güncellendi!');
  } catch (_) {
    showToast('Video kırpma veya yükleme sırasında hata oluştu.');
  } finally {
    $('upload-avatar-btn').disabled = false;
    $('upload-avatar-btn').textContent = 'Yükle';
  }
};

// Özel Günler / Tarihler Banner'ı (Türkiye)
(function renderSpecialDayBanner() {
  const d = new Date();
  const key = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const specialDays = {
    '01-01': '🎉 Yeni Yılınız Kutlu Olsun! Sağlık, mutluluk ve müzik dolu bir yıl dileriz.',
    '03-18': '🇹🇷 18 Mart Çanakkale Zaferi ve Şehitleri Anma Günü — Rahmet ve minnetle anıyoruz.',
    '04-23': '🇹🇷 23 Nisan Ulusal Egemenlik ve Çocuk Bayramı Kutlu Olsun!',
    '05-01': '🛠️ 1 Mayıs Emek ve Dayanışma Günü Kutlu Olsun!',
    '05-19': '🇹🇷 19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı Kutlu Olsun!',
    '07-15': '🇹🇷 15 Temmuz Demokrasi ve Millî Birlik Günü — Şehitlerimizi rahmetle anıyoruz.',
    '08-30': '🇹🇷 30 Ağustos Zafer Bayramı Kutlu Olsun!',
    '10-29': '🇹🇷 29 Ekim Cumhuriyet Bayramı Kutlu Olsun! Yaşasın Cumhuriyet!',
    '11-10': '🇹🇷 10 Kasım — Ulu Önder Gazi Mustafa Kemal Atatürk’ü saygı, sevgi ve özlemle anıyoruz.',
    '11-24': '📚 24 Kasım Öğretmenler Günü Kutlu Olsun!',
    '12-05': '🇹🇷 5 Aralık Türk Kadınına Seçme ve Seçilme Hakkı Verilmesinin Yıldönümü Kutlu Olsun!'
  };
  const banner = $('special-day-banner');
  if (banner && specialDays[key]) {
    banner.innerHTML = `<strong style="font-size:1.05rem;">${specialDays[key]}</strong>`;
    banner.classList.remove('hidden');
  }
})();

if ($('library-folder-btn')) {
  $('library-folder-btn').onclick = async () => {
    const files = Array.from($('library-folder-input')?.files || []);
    if (!files.length) return showToast('Lütfen bir klasör seçin.');
    $('library-folder-btn').disabled = true;
    $('library-folder-btn').textContent = `Yükleniyor (0/${files.length})...`;
    let okCount = 0;
    for (let i = 0; i < files.length; i++) {
      const fd = new FormData();
      fd.append('file', files[i]);
      try {
        const res = await fetch('/api/library/upload', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: fd
        });
        if (res.ok) okCount++;
      } catch (_) {}
      $('library-folder-btn').textContent = `Yükleniyor (${i + 1}/${files.length})...`;
    }
    $('library-folder-input').value = '';
    $('library-folder-btn').disabled = false;
    $('library-folder-btn').textContent = '📁 Klasör Paylaş';
    showToast(`📁 Klasörden ${okCount} dosya kitaplığa eklendi!`);
    fetchLibrary();
  };
}

window.decideLibraryItem = async (id, approve) => {
  const res = await fetch(`/api/library/${id}/decide`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ approve })
  });
  if (res.ok) {
    showToast(approve ? '✅ Dosya kitaplığınıza eklendi!' : 'Dosya reddedildi.');
    fetchLibrary();
  }
};

if ($('viewer-submit-btn')) {
  $('viewer-submit-btn').onclick = async () => {
    const file = $('viewer-submit-file')?.files?.[0];
    if (!file) return showToast('Lütfen bir dosya seçin.');
    if (!currentStream) return showToast('Önce bir yayına katılın.');
    const fd = new FormData();
    fd.append('file', file);
    fd.append('streamId', String(currentStream.id));
    $('viewer-submit-btn').disabled = true;
    $('viewer-submit-btn').textContent = 'Gönderiliyor...';
    try {
      const res = await fetch('/api/library/submit', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd
      });
      const data = await res.json();
      if (!res.ok) showToast(data.error || 'Gönderilemedi.');
      else {
        $('viewer-submit-file').value = '';
        showToast('📤 Dosyanız sadece yayıncıya gönderildi! Onaylarsa kitaplığına eklenecek.');
      }
    } finally {
      $('viewer-submit-btn').disabled = false;
      $('viewer-submit-btn').textContent = '📤 Yayıncıya Gönder';
    }
  };
}

// ==================== ARKADAŞLIK & AKTİF KULLANICILAR ====================
window.openFriendsModal = () => {
  if (!currentUser || currentUser.role === 'guest') {
    return showToast('Arkadaşlık sistemi için üye girişi yapmalısınız.');
  }
  if ($('friends-my-username')) $('friends-my-username').textContent = `Kullanıcı Adın: @${currentUser.username}`;
  if ($('friend-search-input') && !$('friend-search-input').value.startsWith('@')) {
    $('friend-search-input').value = '@';
  }
  $('friends-modal').classList.remove('hidden');
  loadFriendsData();
};

window.loadFriendsData = async () => {
  if (!token) return;
  const res = await fetch('/api/friends', { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) return;
  const { friends, incoming, onlineUsers } = await res.json();

  $('friends-incoming-list').innerHTML = incoming.length
    ? incoming
        .map(
          (r) => `
        <div class="user-admin-row">
          <div><strong>${escapeHtml(r.user.display_name)}</strong> <span class="muted">(@${escapeHtml(r.user.username)})</span></div>
          <div class="inline-group">
            <button class="btn small success" onclick="respondFriend(${r.request_id}, true)">✅ Kabul Et</button>
            <button class="btn small danger" onclick="respondFriend(${r.request_id}, false)">❌ Reddet</button>
          </div>
        </div>`
        )
        .join('')
    : '<div class="muted">Bekleyen arkadaşlık isteği yok.</div>';

  const friendIdSet = new Set(friends.map((f) => f.id));

  $('friends-online-list').innerHTML = onlineUsers.length
    ? onlineUsers
        .map(
          (u) => `
        <div class="user-admin-row">
          <div>🟢 <strong>${escapeHtml(u.display_name)}</strong> <span class="muted">(@${escapeHtml(u.username)})${u.city ? ` • 📍 ${escapeHtml(u.city)}` : ''}</span></div>
          <div class="inline-group">
            <button class="btn small" onclick="openUserProfileModal(${u.id}, '${escapeHtml(u.username)}', '${escapeHtml(u.display_name)}')">Profil</button>
            ${
              friendIdSet.has(u.id)
                ? `<button class="btn small danger" onclick="removeFriend(${u.id})">❌ Arkadaşlıktan Çıkar</button>`
                : `<button class="btn small primary" onclick="sendFriendRequest(${u.id})">➕ Arkadaş Ekle</button>`
            }
            ${currentStream ? `<button class="btn small success" onclick="inviteUserToStream(${u.id})">🎙️ Yayına Çağır</button>` : ''}
          </div>
        </div>`
        )
        .join('')
    : '<div class="muted">Şu an başka aktif kullanıcı yok.</div>';

  $('friends-accepted-list').innerHTML = friends.length
    ? friends
        .map(
          (u) => `
        <div class="user-admin-row">
          <div><strong>${escapeHtml(u.display_name)}</strong> <span class="muted">(@${escapeHtml(u.username)})${u.city ? ` • 📍 ${escapeHtml(u.city)}` : ''}</span></div>
          <div class="inline-group">
            <button class="btn small" onclick="openUserProfileModal(${u.id}, '${escapeHtml(u.username)}', '${escapeHtml(u.display_name)}')">Profil</button>
            <button class="btn small primary" onclick="openDmModal(${u.id}, '${escapeHtml(u.username)}')">💬 Mesaj</button>
            ${currentStream ? `<button class="btn small success" onclick="inviteUserToStream(${u.id})">🎙️ Yayına Çağır</button>` : ''}
            <button class="btn small danger" onclick="removeFriend(${u.id})">❌ Arkadaşlıktan Çıkar</button>
          </div>
        </div>`
        )
        .join('')
    : '<div class="muted">Henüz arkadaş eklenmedi.</div>';
};

window.sendFriendRequest = async (targetUserId) => {
  const res = await fetch('/api/friends/request', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ targetUserId })
  });
  const data = await res.json();
  showToast(res.ok ? '✅ Arkadaşlık isteği gönderildi!' : (data.error || 'İstek gönderilemedi.'));
};

window.respondFriend = async (requestId, accept) => {
  await fetch('/api/friends/respond', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ requestId, accept })
  });
  showToast(accept ? '✅ Arkadaşlık isteği kabul edildi!' : 'İstek reddedildi.');
  loadFriendsData();
};

window.removeFriend = async (targetUserId) => {
  if (!confirm('Bu kişiyi arkadaşlıktan çıkarmak istediğinize emin misiniz?')) return;
  const res = await fetch(`/api/friends/${targetUserId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (res.ok) {
    showToast('Arkadaşlıktan çıkarıldı.');
    loadFriendsData();
  }
};

window.inviteUserToStream = (targetUserId) => {
  if (!socket || !currentStream) return showToast('Davet etmek için önce bir yayında olmalısınız.');
  socket.emit('stream:invite_user', { targetUserId }, (res) => {
    showToast(res?.ok ? '🎙️ Yayın daveti gönderildi!' : (res?.error || 'Davet gönderilemedi.'));
  });
};

$('friend-search-btn').onclick = async () => {
  const q = $('friend-search-input').value.trim().replace(/^@+/, '');
  if (!q) return;
  const res = await fetch(`/api/users/search?q=${encodeURIComponent(q)}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  const list = data.users || [];
  $('friend-search-results').innerHTML = list.length
    ? list
        .map(
          (u) => `
        <div class="user-admin-row">
          <div><strong>${escapeHtml(u.display_name)}</strong> <span class="muted">(@${escapeHtml(u.username)})${u.city ? ` • 📍 ${escapeHtml(u.city)}` : ''}</span></div>
          <div class="inline-group">
            <button class="btn small" onclick="openUserProfileModal(${u.id}, '${escapeHtml(u.username)}', '${escapeHtml(u.display_name)}')">Profil</button>
            <button class="btn small primary" onclick="sendFriendRequest(${u.id})">➕ Arkadaş Ekle</button>
            ${currentStream ? `<button class="btn small success" onclick="inviteUserToStream(${u.id})">🎙️ Yayına Çağır</button>` : ''}
          </div>
        </div>`
        )
        .join('')
    : '<div class="muted">Kullanıcı bulunamadı.</div>';
};

$('share-my-profile-btn').onclick = async () => {
  const text = `MüzikCanlı TR Profilim: @${currentUser?.username} — ${window.location.origin}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast('📋 Profil linkiniz kopyalandı!');
  } catch (_) {
    showToast(text);
  }
};

// ==================== GIF & STICKER MERKEZİ + YAPICI ====================
const PRESET_STICKERS = [
  ['🔥', 'EFSANE'], ['👑', 'KRAL'], ['💃', 'DANS'], ['😂', 'KAHKAHA'],
  ['🚀', 'UÇUŞ'], ['❤️', 'AŞK'], ['🎵', 'MÜZİK'], ['💎', 'VIP']
];
const PRESET_GIFS = [
  { label: '🎉 Kutlama', url: 'https://media.giphy.com/media/26tOZ42Mg6pbTUPHW/giphy.gif' },
  { label: '🔥 Ateş', url: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif' },
  { label: '👏 Alkış', url: 'https://media.giphy.com/media/l3q2XhfQ8oCkm1Ts4/giphy.gif' },
  { label: '😂 Gülme', url: 'https://media.giphy.com/media/10JhviFuU2gWD6/giphy.gif' }
];

document.querySelectorAll('.gs-tab-btn').forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll('.gs-tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.gs-pane').forEach((p) => p.classList.add('hidden'));
    btn.classList.add('active');
    $(btn.dataset.gstab).classList.remove('hidden');
  };
});

if ($('open-gif-sticker-btn')) {
  $('open-gif-sticker-btn').onclick = () => {
    $('preset-stickers-grid').innerHTML = PRESET_STICKERS.map(
      ([ic, lbl]) => `<button type="button" class="btn" style="display:flex;flex-direction:column;align-items:center;padding:10px;" onclick="sendChatSticker('${ic}','${lbl}')"><span style="font-size:1.8rem;">${ic}</span><span style="font-size:0.72rem;margin-top:4px;">${lbl}</span></button>`
    ).join('');
    $('preset-gifs-grid').innerHTML = PRESET_GIFS.map(
      (g) => `<div style="cursor:pointer;background:#121212;border:1px solid var(--border);border-radius:10px;overflow:hidden;text-align:center;" onclick="sendChatGif('${g.url}','none')"><img src="${g.url}" style="width:100%;height:96px;object-fit:cover;display:block;" /><div style="padding:4px;font-size:0.78rem;">${g.label}</div></div>`
    ).join('');
    drawMakerCanvas();
    $('gif-sticker-modal').classList.remove('hidden');
  };
}

window.sendChatSticker = (ic, lbl) => {
  socket.emit('chat:send', { content: `[STICKER]${ic}|${lbl}`, isDonation: false }, (res) => {
    if (res?.error) showToast(res.error);
    else $('gif-sticker-modal').classList.add('hidden');
  });
};

window.sendChatGif = (url, anim = 'none') => {
  if (!url) return;
  socket.emit('chat:send', { content: `[GIF]${url}|${anim}`, isDonation: false }, (res) => {
    if (res?.error) showToast(res.error);
    else $('gif-sticker-modal').classList.add('hidden');
  });
};

if ($('send-custom-gif-btn')) {
  $('send-custom-gif-btn').onclick = () => {
    const u = $('custom-gif-url').value.trim();
    if (!u) return showToast('Lütfen bir GIF linki yapıştırın.');
    sendChatGif(u, 'none');
    $('custom-gif-url').value = '';
  };
}

let makerImgObj = null;
function drawMakerCanvas() {
  const c = $('sticker-maker-canvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  ctx.fillStyle = $('maker-bg-color')?.value || '#6c5ce7';
  ctx.fillRect(0, 0, c.width, c.height);
  if (makerImgObj) {
    ctx.drawImage(makerImgObj, 0, 0, c.width, c.height);
  }
  ctx.font = 'bold 26px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#000';
  ctx.fillStyle = '#fff';
  const top = ($('maker-top-text')?.value || '').trim().toUpperCase();
  const bot = ($('maker-bot-text')?.value || '').trim().toUpperCase();
  if (top) { ctx.strokeText(top, 120, 38); ctx.fillText(top, 120, 38); }
  if (bot) { ctx.strokeText(bot, 120, 222); ctx.fillText(bot, 120, 222); }
}

['maker-top-text', 'maker-bot-text', 'maker-bg-color'].forEach((id) => {
  if ($(id)) $(id).oninput = drawMakerCanvas;
});
if ($('maker-img-input')) {
  $('maker-img-input').onchange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const img = new Image();
    img.onload = () => { makerImgObj = img; drawMakerCanvas(); };
    img.src = URL.createObjectURL(f);
  };
}
if ($('maker-send-btn')) {
  $('maker-send-btn').onclick = () => {
    const c = $('sticker-maker-canvas');
    if (!c) return;
    c.toBlob(async (blob) => {
      if (!blob) return;
      const fd = new FormData();
      fd.append('file', new File([blob], `sticker_${Date.now()}.png`, { type: 'image/png' }));
      const res = await fetch('/api/library/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd
      });
      const data = await res.json();
      if (!res.ok) return showToast(data.error || 'Sticker yüklenemedi (üye girişi gerekir).');
      const anim = $('maker-anim')?.value || 'bounce';
      sendChatGif(data.item.url, anim);
    }, 'image/png');
  };
}

// ==================== TAKİP, ÖZEL MESAJ (DM) & YAYIN KAYITLARI ====================
if ($('follow-streamer-btn')) {
  $('follow-streamer-btn').onclick = async () => {
    if (!currentStream) return;
    const res = await fetch('/api/follow/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ targetUserId: currentStream.streamer_id })
    });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || 'Takip edilemedi.');
    currentStream.isFollowing = data.following;
    currentStream.followerCount = data.count;
    renderStreamMeta();
    showToast(data.following ? '⭐ Yayıncıyı takip ettiniz!' : 'Takipten çıkıldı.');
  };
}
if ($('addfriend-streamer-btn')) {
  $('addfriend-streamer-btn').onclick = () => {
    if (currentStream) sendFriendRequest(currentStream.streamer_id);
  };
}

let activeDmFriendId = null;
function appendDmMessage(m) {
  const box = $('dm-messages');
  if (!box) return;
  const isMe = m.sender_id === currentUser?.id;
  const div = document.createElement('div');
  div.style.cssText = `padding:7px 10px;border-radius:8px;max-width:85%;font-size:0.86rem;align-self:${isMe ? 'flex-end' : 'flex-start'};background:${isMe ? '#2979ff' : '#272727'};`;
  div.innerHTML = `<div style="font-size:0.72rem;opacity:0.8;">@${escapeHtml(m.sender_username)}</div><div>${escapeHtml(m.content)}</div>`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

window.openDmModal = async (friendId, username) => {
  activeDmFriendId = friendId;
  $('dm-title').textContent = `💌 @${username} ile Özel Mesaj`;
  $('dm-messages').innerHTML = '';
  $('dm-modal').classList.remove('hidden');
  const res = await fetch(`/api/dm/${friendId}`, { headers: { Authorization: `Bearer ${token}` } });
  if (res.ok) {
    const data = await res.json();
    (data.messages || []).forEach(appendDmMessage);
  }
};

if ($('dm-form')) {
  $('dm-form').onsubmit = (e) => {
    e.preventDefault();
    const content = $('dm-input').value.trim();
    if (!content || !activeDmFriendId) return;
    socket.emit('dm:send', { toUserId: activeDmFriendId, content }, (res) => {
      if (res?.ok) $('dm-input').value = '';
      else if (res?.error) showToast(res.error);
    });
  };
}

// Yayını Kaydetme (Son 3 Yayın)
let streamRecorder = null;
let streamRecChunks = [];
if ($('ctrl-record-btn')) {
  $('ctrl-record-btn').onclick = async () => {
    if (streamRecorder && streamRecorder.state === 'recording') {
      streamRecorder.stop();
      $('ctrl-record-btn').textContent = '⏺️ Yayını Kaydet';
      return;
    }
    try {
      const cap = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      streamRecChunks = [];
      streamRecorder = new MediaRecorder(cap, { mimeType: 'video/webm' });
      streamRecorder.ondataavailable = (ev) => ev.data.size && streamRecChunks.push(ev.data);
      streamRecorder.onstop = async () => {
        cap.getTracks().forEach((t) => t.stop());
        const blob = new Blob(streamRecChunks, { type: 'video/webm' });
        const fd = new FormData();
        fd.append('recording', new File([blob], `yayin_${Date.now()}.webm`, { type: 'video/webm' }));
        fd.append('title', currentStream?.title || 'Yayın Kaydı');
        const res = await fetch('/api/recordings', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: fd
        });
        if (res.ok) {
          showToast('📼 Yayın kaydı kaydedildi (Son 3 yayın saklanır)!');
          fetchRecordings();
        }
      };
      streamRecorder.start();
      $('ctrl-record-btn').textContent = '⏹ Kaydı Durdur';
      showToast('⏺️ Yayın kaydı başladı!');
    } catch (_) {
      showToast('Kayıt iptal edildi.');
    }
  };
}

async function fetchRecordings() {
  if (!token || !$('recordings-list')) return;
  const res = await fetch('/api/recordings', { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) return;
  const data = await res.json();
  const list = data.recordings || [];
  $('recordings-list').innerHTML = list.length
    ? list
        .map(
          (r) => `
        <div class="playlist-item">
          <div><strong>📼 ${escapeHtml(r.title)}</strong><div class="muted">${escapeHtml(r.created_at || '')}</div></div>
          <div class="inline-group">
            <a href="${escapeHtml(r.url)}" target="_blank" class="btn small">▶️ Tekrar İzle</a>
            <button class="btn small primary" onclick="publishLibraryItem('${escapeHtml(r.url)}', 'Tekrar Yayın: ${escapeHtml(r.title)}')">📡 Tekrar Yayınla</button>
          </div>
        </div>`
        )
        .join('')
    : '<div class="muted">Henüz kaydedilmiş yayın yok.</div>';
}

// ==================== DESTEK MERKEZİ (YAPAY ZEKA & E-POSTA) ====================
document.querySelectorAll('.sup-tab-btn').forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll('.sup-tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.sup-pane').forEach((p) => p.classList.add('hidden'));
    btn.classList.add('active');
    $(btn.dataset.suptab).classList.remove('hidden');
  };
});

if ($('sup-ai-form')) {
  $('sup-ai-form').onsubmit = async (e) => {
    e.preventDefault();
    const q = $('sup-ai-input').value.trim();
    if (!q) return;
    const chat = $('sup-ai-chat');
    chat.innerHTML += `<div style="background:#2979ff;padding:8px 10px;border-radius:8px;font-size:0.86rem;align-self:flex-end;max-width:85%;">${escapeHtml(q)}</div>`;
    $('sup-ai-input').value = '';
    chat.scrollTop = chat.scrollHeight;
    const res = await fetch('/api/support/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ question: q })
    });
    const data = await res.json();
    chat.innerHTML += `<div style="background:#272727;padding:8px 10px;border-radius:8px;font-size:0.86rem;align-self:flex-start;max-width:90%;">${escapeHtml(data.reply || 'Yanıt alınamadı.')}</div>`;
    chat.scrollTop = chat.scrollHeight;
  };
}

if ($('sup-email-form')) {
  $('sup-email-form').onsubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/support/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        subject: $('sup-email-subject').value.trim(),
        email: $('sup-email-from').value.trim(),
        message: $('sup-email-msg').value.trim()
      })
    });
    if (res.ok) {
      $('sup-email-subject').value = '';
      $('sup-email-msg').value = '';
      $('support-modal').classList.add('hidden');
      showToast('✅ Destek talebiniz yöneticiye e-posta olarak iletildi!');
    } else {
      showToast('Destek e-postası gönderilemedi.');
    }
  };
}

// Otomatik oturum kontrolü
(async () => {
  if (!token) return;
  const res = await fetch('/api/me', { headers: { Authorization: `Bearer ${token}` } });
  if (res.ok) {
    const data = await res.json();
    currentUser = data.user;
    connectSocketAndShowLobby();
  } else {
    localStorage.removeItem('platform_token');
    token = '';
  }
})();
