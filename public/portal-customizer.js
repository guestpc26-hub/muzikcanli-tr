/* ==========================================================================
   Portal & Clock Customizer — Session-Gated Studio (muzikcanli-tr)
   Requires login in MüzikCanlı TR (platform_token -> /api/me) OR
   Kitabım Burada (kitabim_burada_user_v1). Per-user isolated storage under:
   localStorage['portal_custom_v1:' + userKey]
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_PREFIX = 'portal_custom_v1:';

  const SECTION_META = [
    { id: 'special', label: 'Özel Gün', icon: '🇹🇷' },
    { id: 'clock',   label: 'Saat', icon: '🕒' },
    { id: 'moon',    label: 'Ay Evreleri', icon: '🌕' },
    { id: 'fact',    label: 'Biliyor muydunuz', icon: '💡' },
    { id: 'cards',   label: 'Uygulama Kartları', icon: '🚀' }
  ];

  const CLOCK_STYLES = [
    { id: 'flip',         label: 'Klasik Siyah Flip' },
    { id: 'flip-light',   label: 'Beyaz Flip' },
    { id: 'flip-red',     label: 'Metalik Kırmızı' },
    { id: 'analog-dark',  label: 'Siyah Analog' },
    { id: 'analog-light', label: 'Beyaz Analog' },
    { id: 'world',        label: 'Dünya Saatleri' },
    { id: 'neon',         label: 'Dijital Neon' },
    { id: 'glass',        label: 'Minimal Cam' },
    { id: 'retro',        label: 'Retro Kehribar' }
  ];

  const VALID_CLOCK_STYLES = CLOCK_STYLES.map(function (s) { return s.id; });

  const HOME_WIDGETS = [
    { id: 'weather',    icon: '🌤️', label: 'Hava Durumu' },
    { id: 'todo',       icon: '✅', label: 'Hızlı Görevler' },
    { id: 'worldclock', icon: '🌍', label: 'Dünya Saatleri' },
    { id: 'sysinfo',    icon: '💻', label: 'Sistem / Pil' },
    { id: 'quote',      icon: '✨', label: 'Günün Sözü' }
  ];

  const VALID_HOME_WIDGETS = HOME_WIDGETS.map(function (w) { return w.id; });

  const WORLD_CLOCK_4 = [
    { id: 'istanbul', name: 'İstanbul', flag: '🇹🇷', tz: 'Europe/Istanbul' },
    { id: 'london',   name: 'Londra',   flag: '🇬🇧', tz: 'Europe/London' },
    { id: 'newyork',  name: 'New York', flag: '🇺🇸', tz: 'America/New_York' },
    { id: 'tokyo',    name: 'Tokyo',    flag: '🇯🇵', tz: 'Asia/Tokyo' }
  ];

  const CLOCK_ACCENTS = [
    { hex: '#facc15', name: 'Sarı' },
    { hex: '#38bdf8', name: 'Camgöbeği' },
    { hex: '#c084fc', name: 'Mor' },
    { hex: '#34d399', name: 'Yeşil' },
    { hex: '#f472b6', name: 'Pembe' },
    { hex: '#ffffff', name: 'Beyaz' }
  ];

  const FALLBACK_TOOLS = [
    { id: 'calculator', label: 'Hesap',    title: 'Hesap Makinesi',       icon: '🧮' },
    { id: 'calendar',   label: 'Takvim',   title: 'Takvim',               icon: '📅' },
    { id: 'notes',      label: 'Notlar',   title: 'Not Defteri',          icon: '📝' },
    { id: 'stopwatch',  label: 'Sayaç',    title: 'Kronometre & Sayaç',   icon: '⏱️' },
    { id: 'pomodoro',   label: 'Odak',     title: 'Pomodoro Sayacı',      icon: '🍅' },
    { id: 'converter',  label: 'Çevir',    title: 'Birim Çevirici',       icon: '🔄' },
    { id: 'password',   label: 'Şifre',    title: 'Şifre Üretici',        icon: '🔐' },
    { id: 'dice',       label: 'Zar',      title: 'Zar & Yazı-Tura',      icon: '🎲' },
    { id: 'netwatch',   label: 'Ağ İzle',  title: 'Ağ İzleyici',          icon: '📡', href: '/ag-izleyici/' },
    { id: 'bus-sim',    label: 'Otobüs',   title: 'OMSI 2 Modern Otobüs Simülatörü', icon: '🚌', href: '/otobus-oyunu/' },
    { id: 'weather',    label: 'Hava',     title: 'Hava Durumu',          icon: '🌤️' },
    { id: 'todo',       label: 'Görevler', title: 'Yapılacaklar Listesi', icon: '✅' },
    { id: 'worldclock', label: 'Dünya',    title: 'Dünya Saatleri',       icon: '🌍' },
    { id: 'sysinfo',    label: 'Sistem',   title: 'PC & Bağlantı Durumu', icon: '💻' },
    { id: 'quote',      label: 'Sözler',   title: 'Günün Sözü',           icon: '✨' }
  ];

  const DEFAULT_PINNED_TOOLS = [
    'calculator',
    'calendar',
    'notes',
    'stopwatch',
    'pomodoro',
    'converter',
    'password',
    'dice',
    'netwatch',
    'bus-sim'
  ];

  function cloneDefaultPrefs() {
    return {
      clock: {
        scale: 100,
        style: 'flip',
        format12h: false,
        showSeconds: false,
        accent: '#facc15'
      },
      sections: {
        order: ['special', 'clock', 'moon', 'fact', 'cards'],
        visible: {
          special: true,
          clock: true,
          moon: true,
          fact: true,
          cards: true
        }
      },
      dock: {
        position: 'left',
        size: 58,
        gap: 6,
        pinned: DEFAULT_PINNED_TOOLS.slice()
      },
      design: {
        width: 1120,
        radius: 24,
        surface: 'light',
        fontScale: 100,
        widgetGap: 10
      },
      widgets: []
    };
  }

  let currentSession = null; // { source: 'music'|'book', userKey: string, displayName: string }
  let currentPrefs = cloneDefaultPrefs();
  let drawerOpen = false;
  let gateOpen = false;
  let sessionReqSeq = 0;

  let gateEl = null;
  let drawerBackdropEl = null;
  let drawerEl = null;

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function getToolRegistry() {
    const reg = window.PortalTools && window.PortalTools.REGISTRY;
    let list = [];
    if (Array.isArray(reg) && reg.length) {
      list = reg.map(function (item) {
        return {
          id: item.id,
          label: item.shortLabel || item.dockLabel || item.label || item.title || item.id,
          title: item.title || item.label || item.id,
          icon: item.icon || '🧰',
          href: item.href || (item.id === 'netwatch' ? '/ag-izleyici/' : (item.id === 'bus-sim' ? '/otobus-oyunu/' : ''))
        };
      });
    } else if (reg && typeof reg === 'object') {
      list = Object.keys(reg).map(function (key) {
        const item = reg[key] || {};
        const id = item.id || key;
        return {
          id: id,
          label: item.shortLabel || item.dockLabel || item.label || item.title || id,
          title: item.title || item.label || id,
          icon: item.icon || '🧰',
          href: item.href || (id === 'netwatch' ? '/ag-izleyici/' : (id === 'bus-sim' ? '/otobus-oyunu/' : ''))
        };
      });
    }

    if (!list.length) {
      return FALLBACK_TOOLS.slice();
    }

    // Filter out the launcher meta-tool itself from pinnable items
    return list.filter(function (t) { return t.id && t.id !== 'all-tools'; });
  }

  function mergePrefs(raw) {
    const def = cloneDefaultPrefs();
    if (!raw || typeof raw !== 'object') return def;

    if (raw.clock && typeof raw.clock === 'object') {
      const sc = Number(raw.clock.scale);
      if (!isNaN(sc)) def.clock.scale = Math.max(75, Math.min(130, Math.round(sc)));
      if (VALID_CLOCK_STYLES.indexOf(raw.clock.style) >= 0) {
        def.clock.style = raw.clock.style;
      }
      def.clock.format12h = Boolean(raw.clock.format12h);
      def.clock.showSeconds = Boolean(raw.clock.showSeconds);
      if (typeof raw.clock.accent === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(raw.clock.accent)) {
        def.clock.accent = raw.clock.accent;
      }
    }

    if (raw.sections && typeof raw.sections === 'object') {
      const validIds = SECTION_META.map(function (s) { return s.id; });
      if (Array.isArray(raw.sections.order)) {
        const cleaned = [];
        raw.sections.order.forEach(function (id) {
          if (validIds.indexOf(id) >= 0 && cleaned.indexOf(id) < 0) cleaned.push(id);
        });
        validIds.forEach(function (id) {
          if (cleaned.indexOf(id) < 0) cleaned.push(id);
        });
        def.sections.order = cleaned;
      }
      if (raw.sections.visible && typeof raw.sections.visible === 'object') {
        validIds.forEach(function (id) {
          if (typeof raw.sections.visible[id] === 'boolean') {
            def.sections.visible[id] = raw.sections.visible[id];
          }
        });
      }
    }

    if (raw.dock && typeof raw.dock === 'object') {
      if (['left', 'right', 'hidden'].indexOf(raw.dock.position) >= 0) {
        def.dock.position = raw.dock.position;
      }
      const sz = Number(raw.dock.size);
      if ([48, 58, 68].indexOf(sz) >= 0) {
        def.dock.size = sz;
      }
      const dg = Number(raw.dock.gap);
      if (!isNaN(dg)) {
        def.dock.gap = Math.max(2, Math.min(22, Math.round(dg)));
      }
      if (Array.isArray(raw.dock.pinned)) {
        const seen = {};
        def.dock.pinned = raw.dock.pinned.filter(function (id) {
          if (typeof id !== 'string' || !id || id === 'all-tools' || seen[id]) return false;
          seen[id] = true;
          return true;
        });
      }
    }

    if (raw.design && typeof raw.design === 'object') {
      const w = Number(raw.design.width);
      if ([940, 1120, 1280].indexOf(w) >= 0) def.design.width = w;
      const r = Number(raw.design.radius);
      if ([10, 24, 36].indexOf(r) >= 0) def.design.radius = r;
      if (['light', 'dark', 'glass'].indexOf(raw.design.surface) >= 0) {
        def.design.surface = raw.design.surface;
      }
      const fs = Number(raw.design.fontScale);
      if (!isNaN(fs)) def.design.fontScale = Math.max(90, Math.min(115, Math.round(fs)));
      const wg = Number(raw.design.widgetGap);
      if (!isNaN(wg)) def.design.widgetGap = Math.max(2, Math.min(32, Math.round(wg)));
    }

    if (Array.isArray(raw.widgets)) {
      const seenW = {};
      def.widgets = raw.widgets.filter(function (id) {
        if (VALID_HOME_WIDGETS.indexOf(id) < 0 || seenW[id]) return false;
        seenW[id] = true;
        return true;
      });
    }

    return def;
  }

  function loadUserPrefs(userKey) {
    if (!userKey) return cloneDefaultPrefs();
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + userKey);
      if (!raw) return cloneDefaultPrefs();
      return mergePrefs(JSON.parse(raw));
    } catch (_) {
      return cloneDefaultPrefs();
    }
  }

  let serverSyncTimer = null;

  function getAuthToken() {
    if (window.PortalAuth && typeof window.PortalAuth.getToken === 'function') {
      return window.PortalAuth.getToken() || '';
    }
    try { return localStorage.getItem('platform_token') || ''; } catch (_) { return ''; }
  }

  function pushPrefsToServer(prefsSnapshot) {
    const token = getAuthToken();
    if (!token) return;
    fetch('/api/me/portal-prefs', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify({ prefs: prefsSnapshot })
    }).catch(function () {});
  }

  function fetchServerPrefs(expectedUserKey) {
    const token = getAuthToken();
    if (!token) return;
    fetch('/api/me/portal-prefs', {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!currentSession || currentSession.userKey !== expectedUserKey) return;
        const remote = data && (data.prefs !== undefined ? data.prefs : data);
        if (remote && typeof remote === 'object' && Object.keys(remote).length > 0) {
          currentPrefs = mergePrefs(remote);
          try {
            localStorage.setItem(STORAGE_PREFIX + currentSession.userKey, JSON.stringify(currentPrefs));
          } catch (_) {}
          applyPrefs(currentPrefs);
          if (drawerOpen) renderDrawerBody();
        }
      })
      .catch(function () {});
  }

  function saveUserPrefs(debounceRemote) {
    if (!currentSession || !currentSession.userKey) return;
    try {
      localStorage.setItem(STORAGE_PREFIX + currentSession.userKey, JSON.stringify(currentPrefs));
    } catch (_) {}
    if (getAuthToken()) {
      const snapshot = JSON.parse(JSON.stringify(currentPrefs));
      if (serverSyncTimer) {
        clearTimeout(serverSyncTimer);
        serverSyncTimer = null;
      }
      if (debounceRemote) {
        serverSyncTimer = setTimeout(function () {
          serverSyncTimer = null;
          pushPrefsToServer(snapshot);
        }, 160);
      } else {
        pushPrefsToServer(snapshot);
      }
    }
  }

  /* ==================== SESSION DETECTION ==================== */
  function readBookUser() {
    try {
      const raw = localStorage.getItem('kitabim_burada_user_v1');
      if (!raw) return null;
      const u = JSON.parse(raw);
      if (!u || typeof u !== 'object') return null;
      const uid = u.id || u.email || u.username || u.name;
      if (uid === undefined || uid === null || String(uid).trim() === '') return null;
      return {
        source: 'book',
        userKey: 'book:' + String(uid).trim(),
        displayName: String(u.name || u.username || u.email || u.id).trim()
      };
    } catch (_) {
      return null;
    }
  }

  function readMusicUserAsync() {
    let token = '';
    try { token = localStorage.getItem('platform_token') || ''; } catch (_) {}
    if (!token) return Promise.resolve(null);

    return fetch('/api/me', {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        const u = data && (data.user || data);
        if (!u || !u.id) return null;
        if (
          u.role === 'guest' ||
          u.is_guest ||
          u.isGuest ||
          String(u.id).toLowerCase().indexOf('guest') === 0
        ) {
          return null;
        }
        return {
          source: 'music',
          userKey: 'music:' + String(u.id),
          displayName: String(u.display_name || u.username || u.id).trim()
        };
      })
      .catch(function () {
        return null;
      });
  }

  function setSession(nextSession) {
    const prevKey = currentSession ? currentSession.userKey : null;
    const nextKey = nextSession ? nextSession.userKey : null;
    currentSession = nextSession;

    if (!currentSession) {
      currentPrefs = cloneDefaultPrefs();
      if (drawerOpen) closeDrawer();
    } else if (prevKey !== nextKey) {
      currentPrefs = loadUserPrefs(currentSession.userKey);
      if (currentSession.source === 'music' && getAuthToken()) {
        fetchServerPrefs(currentSession.userKey);
      }
    }

    updateTopbarButton();
    applyPrefs(currentPrefs);
    if (drawerOpen) renderDrawerBody();
  }

  function refreshSession() {
    const seq = ++sessionReqSeq;
    const bookUser = readBookUser();
    let hasMusicToken = false;
    try { hasMusicToken = Boolean(localStorage.getItem('platform_token')); } catch (_) {}

    if (!hasMusicToken) {
      setSession(bookUser);
      return Promise.resolve(bookUser);
    }

    // Apply bookUser immediately if present so there is no flicker while /api/me verifies
    if (bookUser && (!currentSession || currentSession.userKey !== bookUser.userKey)) {
      setSession(bookUser);
    }

    return readMusicUserAsync().then(function (musicUser) {
      if (seq !== sessionReqSeq) return currentSession;
      const resolved = musicUser || readBookUser() || null;
      setSession(resolved);
      return resolved;
    });
  }

  /* ==================== APPLY PREFERENCES TO DOM ==================== */
  function renderDock(prefs) {
    const dockEl = document.getElementById('portal-left-dock');
    if (!dockEl) return;

    const registry = getToolRegistry();
    const byId = {};
    registry.forEach(function (t) { byId[t.id] = t; });

    const pinnedRaw = Array.isArray(prefs.dock.pinned) ? prefs.dock.pinned.slice() : DEFAULT_PINNED_TOOLS.slice();
    const pinned = pinnedRaw.indexOf('bus-sim') === -1 && byId['bus-sim']
      ? pinnedRaw.concat(['bus-sim'])
      : pinnedRaw;
    let html = '';

    pinned.forEach(function (toolId) {
      const tool = byId[toolId];
      if (!tool) return;
      if (tool.href) {
        const extraClass = tool.id === 'netwatch'
          ? ' portal-dock-btn--netwatch'
          : (tool.id === 'bus-sim' ? ' portal-dock-btn--bus' : '');
        html +=
          '<a href="' + esc(tool.href) + '" target="_blank" rel="noopener" ' +
            'class="portal-dock-btn' + extraClass + '" data-tool="' + esc(tool.id) + '" ' +
            'title="' + esc(tool.title) + ' — Ayrı Sekmede Aç">' +
            '<span class="portal-dock-icon" aria-hidden="true">' + esc(tool.icon) + '</span>' +
            '<span class="portal-dock-label">' + esc(tool.label) + '</span>' +
          '</a>';
      } else {
        html +=
          '<button type="button" class="portal-dock-btn" data-tool="' + esc(tool.id) + '" ' +
            'title="' + esc(tool.title) + '">' +
            '<span class="portal-dock-icon" aria-hidden="true">' + esc(tool.icon) + '</span>' +
            '<span class="portal-dock-label">' + esc(tool.label) + '</span>' +
          '</button>';
      }
    });

    // Always append compact "+" (Widget) button at the bottom of the left dock
    html +=
      '<button type="button" class="portal-dock-btn portal-dock-btn--all" data-tool="all-tools" ' +
        'title="Widget &amp; Araç Galerisi (14 Araç)">' +
        '<span class="portal-dock-icon" aria-hidden="true">＋</span>' +
        '<span class="portal-dock-label">Widget</span>' +
      '</button>';

    dockEl.innerHTML = html;

    // Bind clicks for non-link dock buttons
    dockEl.querySelectorAll('button.portal-dock-btn[data-tool]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-tool');
        if (window.PortalTools && typeof window.PortalTools.open === 'function') {
          window.PortalTools.open(id);
        }
      });
    });
  }

  /* ==================== EXTRA CLOCK FACES (ANALOG / WORLD / FLIP-RED) ==================== */
  let clockHooked = false;
  let customClockInterval = null;
  let inlineQuoteIdx = 0;

  function ensureExtraClockFaces(clockPanel) {
    if (!clockPanel) return;

    if (!clockPanel.querySelector('#pc-clock-analog')) {
      const analogWrap = document.createElement('div');
      analogWrap.id = 'pc-clock-analog';
      analogWrap.className = 'pc-clock-analog';

      let ticks = '';
      for (let i = 0; i < 60; i++) {
        const isHour = i % 5 === 0;
        const angle = i * 6;
        ticks += '<line x1="100" y1="' + (isHour ? '14' : '18') + '" x2="100" y2="' + (isHour ? '26' : '23') + '" ' +
          'class="' + (isHour ? 'pc-tick-hour' : 'pc-tick-min') + '" transform="rotate(' + angle + ' 100 100)" />';
      }

      analogWrap.innerHTML =
        '<svg class="pc-analog-svg" viewBox="0 0 200 200" aria-label="Analog Saat">' +
          '<circle cx="100" cy="100" r="94" class="pc-analog-rim" />' +
          '<circle cx="100" cy="100" r="88" class="pc-analog-dial" />' +
          ticks +
          '<text x="100" y="42" class="pc-analog-num" text-anchor="middle">12</text>' +
          '<text x="160" y="105" class="pc-analog-num" text-anchor="middle">3</text>' +
          '<text x="100" y="168" class="pc-analog-num" text-anchor="middle">6</text>' +
          '<text x="40" y="105" class="pc-analog-num" text-anchor="middle">9</text>' +
          '<line id="pc-hand-hour" class="pc-hand-hour" x1="100" y1="106" x2="100" y2="52" stroke-linecap="round" />' +
          '<line id="pc-hand-minute" class="pc-hand-minute" x1="100" y1="110" x2="100" y2="34" stroke-linecap="round" />' +
          '<line id="pc-hand-second" class="pc-hand-second" x1="100" y1="116" x2="100" y2="26" stroke-linecap="round" />' +
          '<circle cx="100" cy="100" r="5.5" class="pc-analog-pin" />' +
        '</svg>' +
        '<div id="pc-analog-digital" class="pc-analog-digital">00:00:00</div>';

      const dateEl = clockPanel.querySelector('#portal-live-date');
      clockPanel.insertBefore(analogWrap, dateEl || null);
    }

    if (!clockPanel.querySelector('#pc-clock-world')) {
      const worldWrap = document.createElement('div');
      worldWrap.id = 'pc-clock-world';
      worldWrap.className = 'pc-clock-world';
      worldWrap.innerHTML = WORLD_CLOCK_4.map(function (c) {
        return (
          '<div class="pc-world-card" data-world-tz="' + esc(c.tz) + '">' +
            '<div class="pc-world-head"><span class="pc-world-flag">' + c.flag + '</span><span class="pc-world-city">' + esc(c.name) + '</span></div>' +
            '<div class="pc-world-time" data-world-time>00:00</div>' +
            '<div class="pc-world-date" data-world-date>--</div>' +
          '</div>'
        );
      }).join('');
      const dateEl = clockPanel.querySelector('#portal-live-date');
      clockPanel.insertBefore(worldWrap, dateEl || null);
    }

    if (!clockPanel.querySelector('#pc-clock-red-strip')) {
      const strip = document.createElement('div');
      strip.id = 'pc-clock-red-strip';
      strip.className = 'pc-clock-red-strip';
      strip.innerHTML =
        '<span id="pc-red-day-pill" class="pc-red-pill pc-red-pill--day">PAZARTESİ</span>' +
        '<span id="pc-red-date-pill" class="pc-red-pill">01 OCAK 2026</span>';
      clockPanel.appendChild(strip);
    }
  }

  function updateCustomClockFaces() {
    const now = new Date();
    const style = (currentPrefs && currentPrefs.clock && currentPrefs.clock.style) || 'flip';
    const cfg = window.__portalClockConfig || {};

    if (style === 'analog-dark' || style === 'analog-light') {
      const h = now.getHours();
      const m = now.getMinutes();
      const s = now.getSeconds();
      const hourDeg = ((h % 12) + m / 60) * 30;
      const minDeg = (m + s / 60) * 6;
      const secDeg = s * 6;

      const hHand = document.getElementById('pc-hand-hour');
      const mHand = document.getElementById('pc-hand-minute');
      const sHand = document.getElementById('pc-hand-second');
      const digEl = document.getElementById('pc-analog-digital');
      if (hHand) hHand.setAttribute('transform', 'rotate(' + hourDeg.toFixed(2) + ' 100 100)');
      if (mHand) mHand.setAttribute('transform', 'rotate(' + minDeg.toFixed(2) + ' 100 100)');
      if (sHand) sHand.setAttribute('transform', 'rotate(' + secDeg.toFixed(2) + ' 100 100)');
      if (digEl) {
        const dispH = cfg.format12h ? ((h % 12) || 12) : h;
        const p2 = function (n) { return n < 10 ? '0' + n : String(n); };
        digEl.textContent = p2(dispH) + ':' + p2(m) + ':' + p2(s) + (cfg.format12h ? (h >= 12 ? ' PM' : ' AM') : '');
      }
    }

    if (style === 'world') {
      const worldWrap = document.getElementById('pc-clock-world');
      if (worldWrap) {
        worldWrap.querySelectorAll('.pc-world-card').forEach(function (card) {
          const tz = card.getAttribute('data-world-tz');
          try {
            const tStr = new Intl.DateTimeFormat('tr-TR', {
              timeZone: tz,
              hour: '2-digit',
              minute: '2-digit',
              second: cfg.showSeconds ? '2-digit' : undefined,
              hour12: Boolean(cfg.format12h)
            }).format(now);
            const dStr = new Intl.DateTimeFormat('tr-TR', {
              timeZone: tz,
              weekday: 'short',
              day: 'numeric',
              month: 'short'
            }).format(now);
            const tEl = card.querySelector('[data-world-time]');
            const dEl = card.querySelector('[data-world-date]');
            if (tEl) tEl.textContent = tStr;
            if (dEl) dEl.textContent = dStr;
          } catch (_) {}
        });
      }
    }

    if (style === 'flip-red') {
      const dayPill = document.getElementById('pc-red-day-pill');
      const datePill = document.getElementById('pc-red-date-pill');
      try {
        if (dayPill) {
          dayPill.textContent = now.toLocaleDateString('tr-TR', { weekday: 'long' }).toUpperCase();
        }
        if (datePill) {
          datePill.textContent = now.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();
        }
      } catch (_) {}
    }

    // Also tick inline worldclock widget if mounted
    const inlineWc = document.querySelector('#portal-extra-widgets [data-inline-widget="worldclock"]');
    if (inlineWc) {
      inlineWc.querySelectorAll('[data-iw-tz]').forEach(function (el) {
        const tz = el.getAttribute('data-iw-tz');
        try {
          el.textContent = new Intl.DateTimeFormat('tr-TR', {
            timeZone: tz,
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }).format(now);
        } catch (_) {}
      });
    }
  }

  function hookPortalClockUpdater() {
    if (!clockHooked && typeof window.__portalUpdateClock === 'function') {
      clockHooked = true;
      const orig = window.__portalUpdateClock;
      window.__portalUpdateClock = function () {
        orig();
        updateCustomClockFaces();
      };
    }
    if (!customClockInterval) {
      customClockInterval = setInterval(updateCustomClockFaces, 1000);
    }
  }

  /* ==================== INLINE HOME SCREEN WIDGETS (#portal-extra-widgets) ==================== */
  function ensureExtraWidgetsContainer() {
    let el = document.getElementById('portal-extra-widgets');
    if (el) return el;
    const shell = document.getElementById('portal-shell');
    if (!shell) return null;
    el = document.createElement('div');
    el.id = 'portal-extra-widgets';
    el.className = 'portal-extra-widgets';
    const cards = document.getElementById('portal-cards-grid') || shell.querySelector('.portal-cards-grid');
    shell.insertBefore(el, cards || null);
    return el;
  }

  function renderInlineWidgets(prefs) {
    const container = ensureExtraWidgetsContainer();
    if (!container) return;
    const list = Array.isArray(prefs.widgets) ? prefs.widgets : [];
    if (!list.length) {
      container.innerHTML = '';
      container.style.display = 'none';
      return;
    }

    container.style.display = 'grid';
    const tools = window.PortalTools || {};

    container.innerHTML = list.map(function (wId) {
      if (wId === 'weather') {
        return (
          '<div class="pc-iw-card pc-iw-weather" data-inline-widget="weather">' +
            '<div class="pc-iw-head">' +
              '<span class="pc-iw-title">🌤️ Hava Durumu</span>' +
              '<button type="button" class="pc-iw-open" data-iw-open="weather" title="Detaylı Görünüm">↗</button>' +
            '</div>' +
            '<div class="pc-iw-wx-body" id="pc-iw-wx-body">Yükleniyor...</div>' +
          '</div>'
        );
      }
      if (wId === 'todo') {
        return (
          '<div class="pc-iw-card pc-iw-todo" data-inline-widget="todo">' +
            '<div class="pc-iw-head">' +
              '<span class="pc-iw-title">✅ Hızlı Görevler</span>' +
              '<button type="button" class="pc-iw-open" data-iw-open="todo" title="Tüm Görevler">↗</button>' +
            '</div>' +
            '<form class="pc-iw-todo-form" id="pc-iw-todo-form">' +
              '<input type="text" class="pc-iw-input" id="pc-iw-todo-input" placeholder="Görev ekle..." maxlength="120" />' +
              '<button type="submit" class="pc-iw-add-btn">+</button>' +
            '</form>' +
            '<div class="pc-iw-todo-list" id="pc-iw-todo-list"></div>' +
          '</div>'
        );
      }
      if (wId === 'worldclock') {
        const cities = (tools.WORLD_CITIES || WORLD_CLOCK_4).slice(0, 4);
        return (
          '<div class="pc-iw-card pc-iw-world" data-inline-widget="worldclock">' +
            '<div class="pc-iw-head">' +
              '<span class="pc-iw-title">🌍 Dünya Saatleri</span>' +
              '<button type="button" class="pc-iw-open" data-iw-open="worldclock" title="Tüm Şehirler">↗</button>' +
            '</div>' +
            '<div class="pc-iw-wc-grid">' +
              cities.map(function (c) {
                return '<div class="pc-iw-wc-item"><span>' + c.flag + ' ' + esc(c.name) + '</span><strong data-iw-tz="' + esc(c.tz) + '">--:--</strong></div>';
              }).join('') +
            '</div>' +
          '</div>'
        );
      }
      if (wId === 'sysinfo') {
        const snap = typeof tools.readSysSnapshot === 'function' ? tools.readSysSnapshot() : { online: navigator.onLine, netType: 'Aktif', screenRes: window.screen.width + '×' + window.screen.height };
        return (
          '<div class="pc-iw-card pc-iw-sys" data-inline-widget="sysinfo">' +
            '<div class="pc-iw-head">' +
              '<span class="pc-iw-title">💻 Sistem / Pil</span>' +
              '<button type="button" class="pc-iw-open" data-iw-open="sysinfo" title="Sistem Detayı">↗</button>' +
            '</div>' +
            '<div class="pc-iw-sys-rows">' +
              '<div class="pc-iw-sys-row"><span>Pil</span><strong id="pc-iw-sys-bat">AC / Masaüstü</strong></div>' +
              '<div class="pc-iw-sys-row"><span>Ağ</span><strong>' + (snap.online ? '🟢 ' + esc(snap.netType) : '🔴 Çevrimdışı') + '</strong></div>' +
              '<div class="pc-iw-sys-row"><span>Ekran</span><strong>' + esc(snap.screenRes) + '</strong></div>' +
            '</div>' +
          '</div>'
        );
      }
      if (wId === 'quote') {
        const quotes = tools.QUOTES || [{ text: 'Hayatta en hakiki mürşit ilimdir, fendir.', author: 'Mustafa Kemal Atatürk' }];
        const q = quotes[inlineQuoteIdx % quotes.length];
        return (
          '<div class="pc-iw-card pc-iw-quote" data-inline-widget="quote">' +
            '<div class="pc-iw-head">' +
              '<span class="pc-iw-title">✨ Günün Sözü</span>' +
              '<div class="pc-iw-head-acts">' +
                '<button type="button" class="pc-iw-open" id="pc-iw-quote-next" title="Sonraki Söz">↻</button>' +
                '<button type="button" class="pc-iw-open" data-iw-open="quote" title="Büyüt">↗</button>' +
              '</div>' +
            '</div>' +
            '<div class="pc-iw-quote-text" id="pc-iw-quote-text">“' + esc(q.text) + '”</div>' +
            '<div class="pc-iw-quote-author" id="pc-iw-quote-author">— ' + esc(q.author) + '</div>' +
          '</div>'
        );
      }
      return '';
    }).join('');

    // Open full modal buttons
    container.querySelectorAll('[data-iw-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-iw-open');
        if (window.PortalTools && typeof window.PortalTools.open === 'function') {
          window.PortalTools.open(id);
        }
      });
    });

    // Hydrate weather inline
    if (list.indexOf('weather') >= 0 && typeof tools.fetchWeather === 'function') {
      const cityId = typeof tools.getSelectedWeatherCity === 'function' ? tools.getSelectedWeatherCity() : 'istanbul';
      tools.fetchWeather(cityId, false).then(function (w) {
        const wxEl = document.getElementById('pc-iw-wx-body');
        if (!wxEl) return;
        wxEl.innerHTML =
          '<div class="pc-iw-wx-main">' +
            '<span class="pc-iw-wx-icon">' + w.icon + '</span>' +
            '<div>' +
              '<div class="pc-iw-wx-temp">' + w.temp + '°C <span>' + esc(w.cityName) + '</span></div>' +
              '<div class="pc-iw-wx-meta">' + esc(w.desc) + ' • Nem %' + w.humidity + ' • ' + w.wind + ' km/s</div>' +
            '</div>' +
          '</div>';
      });
    }

    // Hydrate todo inline
    if (list.indexOf('todo') >= 0) {
      const todoForm = container.querySelector('#pc-iw-todo-form');
      const todoInput = container.querySelector('#pc-iw-todo-input');
      const todoListEl = container.querySelector('#pc-iw-todo-list');

      function drawInlineTodos() {
        if (!todoListEl || typeof tools.getTodos !== 'function') return;
        const items = tools.getTodos().slice(0, 4);
        if (!items.length) {
          todoListEl.innerHTML = '<div class="pc-iw-empty">Görev yok — yukarıdan ekle</div>';
          return;
        }
        todoListEl.innerHTML = items.map(function (it) {
          return (
            '<label class="pc-iw-todo-row' + (it.done ? ' pc-done' : '') + '">' +
              '<input type="checkbox" data-iw-todo="' + esc(it.id) + '"' + (it.done ? ' checked' : '') + ' />' +
              '<span>' + esc(it.text) + '</span>' +
            '</label>'
          );
        }).join('');
      }

      if (todoForm && todoInput && typeof tools.getTodos === 'function' && typeof tools.saveTodos === 'function') {
        todoForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const txt = (todoInput.value || '').trim();
          if (!txt) return;
          const items = tools.getTodos();
          items.unshift({ id: 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), text: txt, done: false });
          tools.saveTodos(items);
          todoInput.value = '';
          drawInlineTodos();
        });
      }
      if (todoListEl && typeof tools.getTodos === 'function' && typeof tools.saveTodos === 'function') {
        todoListEl.addEventListener('change', function (e) {
          const id = e.target && e.target.getAttribute('data-iw-todo');
          if (!id) return;
          const items = tools.getTodos().map(function (it) {
            if (it.id === id) it.done = e.target.checked;
            return it;
          });
          tools.saveTodos(items);
          drawInlineTodos();
        });
      }
      drawInlineTodos();
    }

    // Hydrate battery inline
    if (list.indexOf('sysinfo') >= 0 && navigator.getBattery) {
      navigator.getBattery().then(function (bat) {
        const bEl = document.getElementById('pc-iw-sys-bat');
        if (bEl) {
          bEl.textContent = (bat.charging ? '⚡ ' : '🔋 ') + '%' + Math.round(bat.level * 100);
        }
      }).catch(function () {});
    }

    // Hydrate quote next button
    const qNextBtn = container.querySelector('#pc-iw-quote-next');
    if (qNextBtn) {
      qNextBtn.addEventListener('click', function () {
        const quotes = tools.QUOTES || [];
        if (!quotes.length) return;
        inlineQuoteIdx = (inlineQuoteIdx + 1) % quotes.length;
        const q = quotes[inlineQuoteIdx];
        const tEl = document.getElementById('pc-iw-quote-text');
        const aEl = document.getElementById('pc-iw-quote-author');
        if (tEl) tEl.textContent = '“' + q.text + '”';
        if (aEl) aEl.textContent = '— ' + q.author;
      });
    }

    updateCustomClockFaces();
  }

  function applyPrefs(prefs) {
    const portalEl = document.getElementById('welcome-portal');
    const shellEl = document.getElementById('portal-shell');
    const clockPanel = document.getElementById('portal-clock-panel');

    // 1. Clock widget config & styles
    window.__portalClockConfig = {
      format12h: Boolean(prefs.clock.format12h),
      showSeconds: Boolean(prefs.clock.showSeconds)
    };

    if (clockPanel) {
      ensureExtraClockFaces(clockPanel);
      const isCustomClock =
        prefs.clock.scale !== 100 ||
        prefs.clock.style !== 'flip' ||
        prefs.clock.accent.toLowerCase() !== '#facc15' ||
        prefs.clock.format12h ||
        prefs.clock.showSeconds;

      clockPanel.setAttribute('data-clock-style', prefs.clock.style);
      if (isCustomClock) {
        clockPanel.classList.add('pc-clock-custom');
        clockPanel.style.setProperty('--pc-clock-scale', String(prefs.clock.scale / 100));
        clockPanel.style.setProperty('--pc-clock-accent', prefs.clock.accent);
      } else {
        clockPanel.classList.remove('pc-clock-custom');
        clockPanel.style.removeProperty('--pc-clock-scale');
        clockPanel.style.removeProperty('--pc-clock-accent');
      }
    }

    const forceSec = prefs.clock.style === 'flip-red';
    const showSecNow = forceSec || Boolean(prefs.clock.showSeconds);
    const secSep = document.getElementById('flip-second-sep');
    const secTile = document.getElementById('flip-second-tile');
    const ampmEl = document.getElementById('flip-ampm');
    if (secSep) secSep.style.display = showSecNow ? 'inline-block' : 'none';
    if (secTile) secTile.style.display = showSecNow ? 'flex' : 'none';
    if (ampmEl) ampmEl.style.display = prefs.clock.format12h ? 'inline-flex' : 'none';

    hookPortalClockUpdater();
    if (typeof window.__portalUpdateClock === 'function') {
      window.__portalUpdateClock();
    } else {
      updateCustomClockFaces();
    }

    // 2. Section order & visibility inside #portal-shell
    const sectionMap = {
      special: document.getElementById('portal-today-special'),
      clock: document.getElementById('portal-clock-panel'),
      moon: document.getElementById('portal-moon-widget'),
      fact: document.getElementById('portal-facts-card'),
      cards: document.getElementById('portal-cards-grid') || document.querySelector('.portal-cards-grid')
    };

    let cardsOrderVal = 50;
    prefs.sections.order.forEach(function (secId, idx) {
      const el = sectionMap[secId];
      if (!el) return;
      const ord = (idx + 1) * 10;
      if (secId === 'cards') cardsOrderVal = ord;
      el.style.order = String(ord);
      const isVisible = prefs.sections.visible[secId] !== false;
      el.classList.toggle('pc-section-hidden', !isVisible);
    });

    // 2b. Inline Home Screen Widgets right above .portal-cards-grid
    const extraEl = ensureExtraWidgetsContainer();
    if (extraEl) {
      extraEl.style.order = String(cardsOrderVal - 5);
    }
    renderInlineWidgets(prefs);

    // 3. Dock position, size, gap, and pinned tools
    const dockEl = document.getElementById('portal-left-dock');
    const dockGapVal = typeof prefs.dock.gap === 'number' ? prefs.dock.gap : 6;
    if (dockEl) {
      dockEl.classList.toggle('portal-dock--right', prefs.dock.position === 'right');
      if (dockGapVal !== 6) {
        dockEl.style.setProperty('--pc-dock-gap', dockGapVal + 'px');
      } else {
        dockEl.style.removeProperty('--pc-dock-gap');
      }
    }
    if (portalEl) {
      if (prefs.dock.position && prefs.dock.position !== 'left') {
        portalEl.setAttribute('data-dock-pos', prefs.dock.position);
      } else {
        portalEl.removeAttribute('data-dock-pos');
      }

      if (prefs.dock.size && prefs.dock.size !== 58) {
        portalEl.setAttribute('data-dock-size', String(prefs.dock.size));
      } else {
        portalEl.removeAttribute('data-dock-size');
      }
    }
    renderDock(prefs);

    // 4. Design settings (width, radius, surface, fontScale)
    if (shellEl) {
      if (prefs.design.width && prefs.design.width !== 1120) {
        shellEl.classList.add('pc-has-custom-width');
        shellEl.style.setProperty('--pc-shell-max-width', prefs.design.width + 'px');
      } else {
        shellEl.classList.remove('pc-has-custom-width');
        shellEl.style.removeProperty('--pc-shell-max-width');
      }

      if (prefs.design.radius && prefs.design.radius !== 24) {
        shellEl.classList.add('pc-has-custom-radius');
        shellEl.style.setProperty('--pc-shell-radius', prefs.design.radius + 'px');
      } else {
        shellEl.classList.remove('pc-has-custom-radius');
        shellEl.style.removeProperty('--pc-shell-radius');
      }

      if (prefs.design.surface && prefs.design.surface !== 'light') {
        shellEl.setAttribute('data-portal-surface', prefs.design.surface);
      } else {
        shellEl.removeAttribute('data-portal-surface');
      }

      if (prefs.design.fontScale && prefs.design.fontScale !== 100) {
        shellEl.classList.add('pc-has-custom-font');
        shellEl.style.setProperty('--pc-font-scale', String(prefs.design.fontScale / 100));
      } else {
        shellEl.classList.remove('pc-has-custom-font');
        shellEl.style.removeProperty('--pc-font-scale');
      }

      const widgetGapVal = typeof prefs.design.widgetGap === 'number' ? prefs.design.widgetGap : 10;
      const hasExtraWidgets = Array.isArray(prefs.widgets) && prefs.widgets.length > 0;
      const hasCustomGap = widgetGapVal !== 10;
      if (hasCustomGap || hasExtraWidgets) {
        shellEl.classList.add('pc-has-custom-gap');
        shellEl.style.setProperty('--pc-widget-gap', widgetGapVal + 'px');
        if (portalEl) portalEl.style.setProperty('--pc-widget-gap', widgetGapVal + 'px');
      } else {
        shellEl.classList.remove('pc-has-custom-gap');
        shellEl.style.removeProperty('--pc-widget-gap');
        if (portalEl) portalEl.style.removeProperty('--pc-widget-gap');
      }

      if (portalEl) {
        const allowScroll = hasExtraWidgets || widgetGapVal > 12;
        portalEl.classList.toggle('pc-allow-scroll', allowScroll);
      }
    }
  }

  /* ==================== TOPBAR BUTTON ==================== */
  function updateTopbarButton() {
    const btn = document.getElementById('portal-customizer-btn');
    if (!btn) return;
    if (currentSession) {
      btn.classList.add('pc-unlocked');
      btn.setAttribute('data-unlocked', 'true');
      btn.title = 'Oturum açık: ' + currentSession.displayName + ' — Özelleştirme Stüdyosunu Aç';
      btn.innerHTML =
        '<span>🎨 Düzenle</span>' +
        '<span class="pc-user-pill">' + esc(currentSession.displayName) + '</span>';
    } else {
      btn.classList.remove('pc-unlocked');
      btn.setAttribute('data-unlocked', 'false');
      btn.title = 'Özelleştirmek için Müzik veya Kitap girişi yapın';
      btn.innerHTML = '<span>🔒 Özelleştir</span>';
    }
  }

  /* ==================== GATE MODAL (LOGGED OUT) ==================== */
  function ensureGateModal() {
    if (gateEl) return;
    gateEl = document.createElement('div');
    gateEl.id = 'pc-gate-modal';
    gateEl.className = 'pc-gate-backdrop';
    gateEl.setAttribute('role', 'dialog');
    gateEl.setAttribute('aria-modal', 'true');
    gateEl.setAttribute('aria-labelledby', 'pc-gate-title');
    gateEl.innerHTML =
      '<div class="pc-gate-card">' +
        '<button type="button" class="pc-gate-close" id="pc-gate-close" aria-label="Kapat">✕</button>' +
        '<div class="pc-gate-icon">🔒</div>' +
        '<h3 class="pc-gate-title" id="pc-gate-title">Oturum Gerekli</h3>' +
        '<p class="pc-gate-desc">Ana ekranı, saat widgetını ve araçları düzenlemek için tek hesapla giriş yapın veya kayıt olun.</p>' +
        '<div class="pc-gate-actions">' +
          '<button type="button" class="pc-gate-btn pc-gate-btn--music" id="pc-gate-sso-btn">👤 Giriş Yap / Kayıt Ol</button>' +
          '<button type="button" class="pc-gate-btn" id="pc-gate-music-btn">🎵 Müzik Girişi</button>' +
          '<a href="/kitabim/" target="_blank" rel="noopener" class="pc-gate-btn pc-gate-btn--book" id="pc-gate-book-btn">📚 Kitap Girişi</a>' +
        '</div>' +
        '<div class="pc-gate-note">Ayarlarınız hesabınıza bağlı olarak tüm cihazlarda saklanır.</div>' +
      '</div>';
    document.body.appendChild(gateEl);

    gateEl.querySelector('#pc-gate-close').addEventListener('click', closeGateModal);
    gateEl.addEventListener('click', function (e) {
      if (e.target === gateEl) closeGateModal();
    });
    gateEl.querySelector('#pc-gate-sso-btn').addEventListener('click', function () {
      closeGateModal();
      if (window.PortalAuth && typeof window.PortalAuth.openModal === 'function') {
        window.PortalAuth.openModal('login');
      }
    });
    gateEl.querySelector('#pc-gate-music-btn').addEventListener('click', function () {
      closeGateModal();
      if (typeof window.enterPortalToApp === 'function') {
        window.enterPortalToApp();
        return;
      }
      const musicBtn =
        document.getElementById('portal-enter-music-btn') ||
        document.getElementById('portal-i18n-live-btn');
      if (musicBtn) {
        musicBtn.click();
        return;
      }
      const portal = document.getElementById('welcome-portal');
      const auth = document.getElementById('auth-screen');
      if (portal) portal.style.display = 'none';
      if (auth) auth.classList.remove('hidden');
    });
  }

  function openGateModal() {
    ensureGateModal();
    gateOpen = true;
    gateEl.classList.add('pc-open');
  }

  function closeGateModal() {
    if (!gateEl) return;
    gateOpen = false;
    gateEl.classList.remove('pc-open');
  }

  /* ==================== CUSTOMIZER DRAWER (LOGGED IN) ==================== */
  function ensureDrawer() {
    if (drawerEl) return;

    drawerBackdropEl = document.createElement('div');
    drawerBackdropEl.id = 'pc-drawer-backdrop';
    drawerBackdropEl.className = 'pc-drawer-backdrop';
    drawerBackdropEl.addEventListener('click', closeDrawer);

    drawerEl = document.createElement('aside');
    drawerEl.id = 'pc-drawer';
    drawerEl.className = 'pc-drawer';
    drawerEl.setAttribute('role', 'dialog');
    drawerEl.setAttribute('aria-label', 'Özelleştirme Stüdyosu');
    drawerEl.innerHTML =
      '<div class="pc-drawer-head">' +
        '<div>' +
          '<h3 class="pc-drawer-title">🎨 Özelleştirme Stüdyosu</h3>' +
          '<div class="pc-drawer-sub" id="pc-drawer-user"></div>' +
        '</div>' +
        '<button type="button" class="pc-drawer-close" id="pc-drawer-close" aria-label="Kapat">✕</button>' +
      '</div>' +
      '<div class="pc-drawer-body" id="pc-drawer-body"></div>' +
      '<div class="pc-drawer-foot">' +
        '<button type="button" class="pc-reset-btn" id="pc-reset-defaults-btn">↺ Varsayılana Dön</button>' +
        '<button type="button" class="pc-done-btn" id="pc-done-btn">Tamam</button>' +
      '</div>';

    document.body.appendChild(drawerBackdropEl);
    document.body.appendChild(drawerEl);

    drawerEl.querySelector('#pc-drawer-close').addEventListener('click', closeDrawer);
    drawerEl.querySelector('#pc-done-btn').addEventListener('click', closeDrawer);
    drawerEl.querySelector('#pc-reset-defaults-btn').addEventListener('click', resetDefaults);
  }

  function openDrawer() {
    if (!currentSession) {
      openGateModal();
      return;
    }
    ensureDrawer();
    renderDrawerBody();
    drawerOpen = true;
    drawerBackdropEl.classList.add('pc-open');
    drawerEl.classList.add('pc-open');
  }

  function closeDrawer() {
    if (!drawerEl) return;
    drawerOpen = false;
    drawerBackdropEl.classList.remove('pc-open');
    drawerEl.classList.remove('pc-open');
  }

  function commitChange(rerenderDrawer, debounceRemote) {
    saveUserPrefs(Boolean(debounceRemote));
    applyPrefs(currentPrefs);
    if (rerenderDrawer && drawerOpen) {
      renderDrawerBody();
    }
  }

  function resetDefaults() {
    if (currentSession && currentSession.userKey) {
      try { localStorage.removeItem(STORAGE_PREFIX + currentSession.userKey); } catch (_) {}
    }
    currentPrefs = cloneDefaultPrefs();
    if (getAuthToken()) {
      pushPrefsToServer(currentPrefs);
    }
    applyPrefs(currentPrefs);
    if (drawerOpen) renderDrawerBody();
  }

  function renderDrawerBody() {
    if (!drawerEl) return;
    const userSub = drawerEl.querySelector('#pc-drawer-user');
    if (userSub && currentSession) {
      const srcLabel = currentSession.source === 'music' ? '🎵 Müzik Hesabı' : '📚 Kitap Hesabı';
      userSub.textContent = srcLabel + ': ' + currentSession.displayName;
    }

    const body = drawerEl.querySelector('#pc-drawer-body');
    if (!body) return;

    const p = currentPrefs;
    const registry = getToolRegistry();
    const byId = {};
    registry.forEach(function (t) { byId[t.id] = t; });

    // Order tools in drawer: pinned first (in order), then unpinned
    const orderedTools = [];
    p.dock.pinned.forEach(function (id) {
      if (byId[id]) orderedTools.push({ tool: byId[id], pinned: true });
    });
    registry.forEach(function (t) {
      if (p.dock.pinned.indexOf(t.id) < 0) orderedTools.push({ tool: t, pinned: false });
    });

    const secById = {};
    SECTION_META.forEach(function (s) { secById[s.id] = s; });

    body.innerHTML =
      // 1. SAAT WIDGETI
      '<section class="pc-group">' +
        '<div class="pc-group-title">🕒 Saat Widgetı</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Boyut</span><span class="pc-field-val" id="pc-clock-scale-val">' + p.clock.scale + '%</span></div>' +
          '<input type="range" class="pc-range" id="pc-clock-scale" min="75" max="130" step="1" value="' + p.clock.scale + '" />' +
        '</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Saat Stili</span></div>' +
          '<div class="pc-seg-group">' +
            CLOCK_STYLES.map(function (st) {
              return '<button type="button" class="pc-seg-btn' + (p.clock.style === st.id ? ' pc-active' : '') + '" data-clock-style="' + st.id + '">' + st.label + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Saat Formatı</span></div>' +
          '<div class="pc-seg-group">' +
            '<button type="button" class="pc-seg-btn' + (!p.clock.format12h ? ' pc-active' : '') + '" data-clock-format="24">24 Saat</button>' +
            '<button type="button" class="pc-seg-btn' + (p.clock.format12h ? ' pc-active' : '') + '" data-clock-format="12">12 Saat (AM/PM)</button>' +
          '</div>' +
        '</div>' +
        '<label class="pc-toggle-row">' +
          '<span>Saniye Göster (:SS)</span>' +
          '<input type="checkbox" id="pc-clock-seconds"' + (p.clock.showSeconds ? ' checked' : '') + ' />' +
        '</label>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Saat Vurgu Rengi</span></div>' +
          '<div class="pc-swatches">' +
            CLOCK_ACCENTS.map(function (sw) {
              const active = p.clock.accent.toLowerCase() === sw.hex.toLowerCase();
              return '<button type="button" class="pc-swatch' + (active ? ' pc-active' : '') + '" data-clock-accent="' + sw.hex + '" title="' + sw.name + '" style="background:' + sw.hex + ';"></button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      // 1b. ANA EKRAN WIDGETLARI (Inline Widgets)
      '<section class="pc-group">' +
        '<div class="pc-group-title">🧩 Ana Ekran Widgetları</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Widget &amp; Kartlar Arası Mesafe</span><span class="pc-field-val" id="pc-widget-gap-val">' + (typeof p.design.widgetGap === 'number' ? p.design.widgetGap : 10) + 'px</span></div>' +
          '<input type="range" class="pc-range" id="pc-widget-gap" min="2" max="32" step="1" value="' + (typeof p.design.widgetGap === 'number' ? p.design.widgetGap : 10) + '" />' +
        '</div>' +
        '<div class="pc-order-list" id="pc-home-widgets-list">' +
          HOME_WIDGETS.map(function (w) {
            const enabled = Array.isArray(p.widgets) && p.widgets.indexOf(w.id) >= 0;
            return (
              '<div class="pc-order-row">' +
                '<label class="pc-order-check">' +
                  '<input type="checkbox" data-home-widget="' + esc(w.id) + '"' + (enabled ? ' checked' : '') + ' />' +
                  '<span>' + w.icon + ' ' + esc(w.label) + '</span>' +
                '</label>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</section>' +

      // 2. BÖLÜM SIRASI & GÖRÜNÜRLÜK
      '<section class="pc-group">' +
        '<div class="pc-group-title">📐 Bölüm Sırası &amp; Görünürlük</div>' +
        '<div class="pc-order-list" id="pc-sections-list">' +
          p.sections.order.map(function (secId, idx) {
            const meta = secById[secId] || { id: secId, label: secId, icon: '▪' };
            const checked = p.sections.visible[secId] !== false;
            return (
              '<div class="pc-order-row" data-sec-id="' + secId + '">' +
                '<label class="pc-order-check">' +
                  '<input type="checkbox" data-sec-toggle="' + secId + '"' + (checked ? ' checked' : '') + ' />' +
                  '<span>' + meta.icon + ' ' + esc(meta.label) + '</span>' +
                '</label>' +
                '<div class="pc-order-btns">' +
                  '<button type="button" class="pc-move-btn" data-sec-move="up" data-sec-id="' + secId + '" title="Yukarı Taşı"' + (idx === 0 ? ' disabled' : '') + '>↑</button>' +
                  '<button type="button" class="pc-move-btn" data-sec-move="down" data-sec-id="' + secId + '" title="Aşağı Taşı"' + (idx === p.sections.order.length - 1 ? ' disabled' : '') + '>↓</button>' +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</section>' +

      // 3. ARAÇ ÇUBUĞU (DOCK) AYARLARI
      '<section class="pc-group">' +
        '<div class="pc-group-title">🧰 Araç Çubuğu (Dock)</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Konum</span></div>' +
          '<div class="pc-seg-group">' +
            '<button type="button" class="pc-seg-btn' + (p.dock.position === 'left' ? ' pc-active' : '') + '" data-dock-pos="left">Sol</button>' +
            '<button type="button" class="pc-seg-btn' + (p.dock.position === 'right' ? ' pc-active' : '') + '" data-dock-pos="right">Sağ</button>' +
            '<button type="button" class="pc-seg-btn' + (p.dock.position === 'hidden' ? ' pc-active' : '') + '" data-dock-pos="hidden">Gizle</button>' +
          '</div>' +
        '</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Kutu Boyutu</span></div>' +
          '<div class="pc-seg-group">' +
            '<button type="button" class="pc-seg-btn' + (p.dock.size === 48 ? ' pc-active' : '') + '" data-dock-size="48">Küçük (48px)</button>' +
            '<button type="button" class="pc-seg-btn' + (p.dock.size === 58 ? ' pc-active' : '') + '" data-dock-size="58">Normal (58px)</button>' +
            '<button type="button" class="pc-seg-btn' + (p.dock.size === 68 ? ' pc-active' : '') + '" data-dock-size="68">Büyük (68px)</button>' +
          '</div>' +
        '</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Araç Çubuğu İkon Mesafesi</span><span class="pc-field-val" id="pc-dock-gap-val">' + (typeof p.dock.gap === 'number' ? p.dock.gap : 6) + 'px</span></div>' +
          '<input type="range" class="pc-range" id="pc-dock-gap" min="2" max="22" step="1" value="' + (typeof p.dock.gap === 'number' ? p.dock.gap : 6) + '" />' +
        '</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Sabitlenen Araçlar</span><span class="pc-field-val">' + p.dock.pinned.length + ' / ' + registry.length + '</span></div>' +
          '<div class="pc-order-list" id="pc-dock-tools-list">' +
            orderedTools.map(function (entry) {
              const t = entry.tool;
              const pinIdx = p.dock.pinned.indexOf(t.id);
              const isPinned = pinIdx >= 0;
              return (
                '<div class="pc-order-row" data-tool-row="' + esc(t.id) + '">' +
                  '<label class="pc-order-check">' +
                    '<input type="checkbox" data-tool-pin="' + esc(t.id) + '"' + (isPinned ? ' checked' : '') + ' />' +
                    '<span>' + esc(t.icon) + ' ' + esc(t.label) + '</span>' +
                  '</label>' +
                  '<div class="pc-order-btns">' +
                    '<button type="button" class="pc-move-btn" data-tool-move="up" data-tool-id="' + esc(t.id) + '" title="Yukarı Taşı"' + (!isPinned || pinIdx === 0 ? ' disabled' : '') + '>↑</button>' +
                    '<button type="button" class="pc-move-btn" data-tool-move="down" data-tool-id="' + esc(t.id) + '" title="Aşağı Taşı"' + (!isPinned || pinIdx === p.dock.pinned.length - 1 ? ' disabled' : '') + '>↓</button>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      // 4. TASARIM AYARLARI
      '<section class="pc-group">' +
        '<div class="pc-group-title">✨ Tasarım Ayarları</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Kart Genişliği</span></div>' +
          '<div class="pc-seg-group">' +
            '<button type="button" class="pc-seg-btn' + (p.design.width === 940 ? ' pc-active' : '') + '" data-design-width="940">Dar (940px)</button>' +
            '<button type="button" class="pc-seg-btn' + (p.design.width === 1120 ? ' pc-active' : '') + '" data-design-width="1120">Normal (1120px)</button>' +
            '<button type="button" class="pc-seg-btn' + (p.design.width === 1280 ? ' pc-active' : '') + '" data-design-width="1280">Geniş (1280px)</button>' +
          '</div>' +
        '</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Köşe Yuvarlaklığı</span></div>' +
          '<div class="pc-seg-group">' +
            '<button type="button" class="pc-seg-btn' + (p.design.radius === 10 ? ' pc-active' : '') + '" data-design-radius="10">Keskin (10px)</button>' +
            '<button type="button" class="pc-seg-btn' + (p.design.radius === 24 ? ' pc-active' : '') + '" data-design-radius="24">Normal (24px)</button>' +
            '<button type="button" class="pc-seg-btn' + (p.design.radius === 36 ? ' pc-active' : '') + '" data-design-radius="36">Çok Yuvarlak (36px)</button>' +
          '</div>' +
        '</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Ana Kart Teması</span></div>' +
          '<div class="pc-seg-group">' +
            '<button type="button" class="pc-seg-btn' + (p.design.surface === 'light' ? ' pc-active' : '') + '" data-design-surface="light">Beyaz Klasik</button>' +
            '<button type="button" class="pc-seg-btn' + (p.design.surface === 'dark' ? ' pc-active' : '') + '" data-design-surface="dark">Koyu Gece</button>' +
            '<button type="button" class="pc-seg-btn' + (p.design.surface === 'glass' ? ' pc-active' : '') + '" data-design-surface="glass">Cam Efekti</button>' +
          '</div>' +
        '</div>' +
        '<div class="pc-field">' +
          '<div class="pc-field-head"><span>Yazı Ölçeği</span><span class="pc-field-val" id="pc-font-scale-val">' + p.design.fontScale + '%</span></div>' +
          '<input type="range" class="pc-range" id="pc-font-scale" min="90" max="115" step="1" value="' + p.design.fontScale + '" />' +
        '</div>' +
      '</section>';

    bindDrawerEvents(body);
  }

  function bindDrawerEvents(body) {
    // Clock scale slider
    const clockScale = body.querySelector('#pc-clock-scale');
    const clockScaleVal = body.querySelector('#pc-clock-scale-val');
    if (clockScale) {
      clockScale.addEventListener('input', function () {
        currentPrefs.clock.scale = Number(clockScale.value);
        if (clockScaleVal) clockScaleVal.textContent = currentPrefs.clock.scale + '%';
        commitChange(false, true);
      });
    }

    // Clock style buttons
    body.querySelectorAll('[data-clock-style]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPrefs.clock.style = btn.getAttribute('data-clock-style');
        commitChange(true);
      });
    });

    // Clock format buttons
    body.querySelectorAll('[data-clock-format]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPrefs.clock.format12h = btn.getAttribute('data-clock-format') === '12';
        commitChange(true);
      });
    });

    // Clock seconds toggle
    const secCb = body.querySelector('#pc-clock-seconds');
    if (secCb) {
      secCb.addEventListener('change', function () {
        currentPrefs.clock.showSeconds = secCb.checked;
        commitChange(false);
      });
    }

    // Clock accent swatches
    body.querySelectorAll('[data-clock-accent]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPrefs.clock.accent = btn.getAttribute('data-clock-accent');
        commitChange(true);
      });
    });

    // Widget & cards gap slider
    const widgetGap = body.querySelector('#pc-widget-gap');
    const widgetGapVal = body.querySelector('#pc-widget-gap-val');
    if (widgetGap) {
      widgetGap.addEventListener('input', function () {
        currentPrefs.design.widgetGap = Number(widgetGap.value);
        if (widgetGapVal) widgetGapVal.textContent = currentPrefs.design.widgetGap + 'px';
        commitChange(false, true);
      });
    }

    // Home screen inline widgets toggles
    body.querySelectorAll('[data-home-widget]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const id = cb.getAttribute('data-home-widget');
        if (!Array.isArray(currentPrefs.widgets)) currentPrefs.widgets = [];
        const idx = currentPrefs.widgets.indexOf(id);
        if (cb.checked && idx < 0) {
          currentPrefs.widgets.push(id);
        } else if (!cb.checked && idx >= 0) {
          currentPrefs.widgets.splice(idx, 1);
        }
        commitChange(false);
      });
    });

    // Section visibility checkboxes
    body.querySelectorAll('[data-sec-toggle]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const id = cb.getAttribute('data-sec-toggle');
        currentPrefs.sections.visible[id] = cb.checked;
        commitChange(false);
      });
    });

    // Section reorder buttons
    body.querySelectorAll('[data-sec-move]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dir = btn.getAttribute('data-sec-move');
        const id = btn.getAttribute('data-sec-id');
        const arr = currentPrefs.sections.order;
        const idx = arr.indexOf(id);
        if (idx < 0) return;
        const target = dir === 'up' ? idx - 1 : idx + 1;
        if (target < 0 || target >= arr.length) return;
        const tmp = arr[idx];
        arr[idx] = arr[target];
        arr[target] = tmp;
        commitChange(true);
      });
    });

    // Dock position
    body.querySelectorAll('[data-dock-pos]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPrefs.dock.position = btn.getAttribute('data-dock-pos');
        commitChange(true);
      });
    });

    // Dock size
    body.querySelectorAll('[data-dock-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPrefs.dock.size = Number(btn.getAttribute('data-dock-size'));
        commitChange(true);
      });
    });

    // Dock icon gap slider
    const dockGap = body.querySelector('#pc-dock-gap');
    const dockGapVal = body.querySelector('#pc-dock-gap-val');
    if (dockGap) {
      dockGap.addEventListener('input', function () {
        currentPrefs.dock.gap = Number(dockGap.value);
        if (dockGapVal) dockGapVal.textContent = currentPrefs.dock.gap + 'px';
        commitChange(false, true);
      });
    }

    // Dock tool pin/unpin
    body.querySelectorAll('[data-tool-pin]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const id = cb.getAttribute('data-tool-pin');
        const pinned = currentPrefs.dock.pinned;
        const idx = pinned.indexOf(id);
        if (cb.checked && idx < 0) {
          pinned.push(id);
        } else if (!cb.checked && idx >= 0) {
          pinned.splice(idx, 1);
        }
        commitChange(true);
      });
    });

    // Dock tool reorder
    body.querySelectorAll('[data-tool-move]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dir = btn.getAttribute('data-tool-move');
        const id = btn.getAttribute('data-tool-id');
        const arr = currentPrefs.dock.pinned;
        const idx = arr.indexOf(id);
        if (idx < 0) return;
        const target = dir === 'up' ? idx - 1 : idx + 1;
        if (target < 0 || target >= arr.length) return;
        const tmp = arr[idx];
        arr[idx] = arr[target];
        arr[target] = tmp;
        commitChange(true);
      });
    });

    // Design width
    body.querySelectorAll('[data-design-width]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPrefs.design.width = Number(btn.getAttribute('data-design-width'));
        commitChange(true);
      });
    });

    // Design radius
    body.querySelectorAll('[data-design-radius]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPrefs.design.radius = Number(btn.getAttribute('data-design-radius'));
        commitChange(true);
      });
    });

    // Design surface
    body.querySelectorAll('[data-design-surface]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPrefs.design.surface = btn.getAttribute('data-design-surface');
        commitChange(true);
      });
    });

    // Design font scale
    const fontScale = body.querySelector('#pc-font-scale');
    const fontScaleVal = body.querySelector('#pc-font-scale-val');
    if (fontScale) {
      fontScale.addEventListener('input', function () {
        currentPrefs.design.fontScale = Number(fontScale.value);
        if (fontScaleVal) fontScaleVal.textContent = currentPrefs.design.fontScale + '%';
        commitChange(false, true);
      });
    }
  }

  /* ==================== INIT & GLOBAL LISTENERS ==================== */
  function init() {
    const btn = document.getElementById('portal-customizer-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        if (currentSession) {
          openDrawer();
        } else {
          openGateModal();
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (gateOpen) closeGateModal();
        if (drawerOpen) closeDrawer();
      }
    });

    // React to login/logout or preference changes from other tabs (e.g. /kitabim/)
    window.addEventListener('storage', function (e) {
      if (!e || !e.key) {
        refreshSession();
        return;
      }
      if (e.key === 'platform_token' || e.key === 'kitabim_burada_user_v1') {
        refreshSession();
      } else if (currentSession && e.key === STORAGE_PREFIX + currentSession.userKey) {
        currentPrefs = loadUserPrefs(currentSession.userKey);
        applyPrefs(currentPrefs);
        if (drawerOpen) renderDrawerBody();
      }
    });

    window.addEventListener('portal-auth-changed', function () {
      refreshSession();
    });

    window.addEventListener('pt-todos-changed', function () {
      if (Array.isArray(currentPrefs.widgets) && currentPrefs.widgets.indexOf('todo') >= 0) {
        renderInlineWidgets(currentPrefs);
      }
    });

    window.addEventListener('pt-weather-city-changed', function () {
      if (Array.isArray(currentPrefs.widgets) && currentPrefs.widgets.indexOf('weather') >= 0) {
        renderInlineWidgets(currentPrefs);
      }
    });

    window.addEventListener('focus', function () {
      refreshSession();
    });

    // Initial session check & apply
    refreshSession();
  }

  function isDockPinned(toolId) {
    return Array.isArray(currentPrefs.dock.pinned) && currentPrefs.dock.pinned.indexOf(toolId) >= 0;
  }

  function toggleDockPin(toolId) {
    if (!currentSession || !toolId || toolId === 'all-tools') return false;
    const pinned = currentPrefs.dock.pinned;
    const idx = pinned.indexOf(toolId);
    let nowPinned = false;
    if (idx >= 0) {
      pinned.splice(idx, 1);
      nowPinned = false;
    } else {
      pinned.push(toolId);
      nowPinned = true;
    }
    commitChange(true);
    return nowPinned;
  }

  window.PortalCustomizer = {
    refreshSession: refreshSession,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    openGateModal: openGateModal,
    resetDefaults: resetDefaults,
    isDockPinned: isDockPinned,
    toggleDockPin: toggleDockPin,
    getPrefs: function () { return JSON.parse(JSON.stringify(currentPrefs)); },
    getSession: function () { return currentSession ? Object.assign({}, currentSession) : null; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
