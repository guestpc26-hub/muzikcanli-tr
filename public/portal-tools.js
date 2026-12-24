/* ==========================================================================
   Portal Tools — Mini-Apps Module (muzikcanli-tr)
   Exposes window.PortalTools = { open(toolId), close(), REGISTRY }
   Supported toolIds: 'calculator', 'calendar', 'notes', 'stopwatch',
                      'pomodoro', 'converter', 'password', 'dice',
                      'all-tools', 'netwatch'
   ========================================================================== */
(function () {
  'use strict';

  const NOTES_KEY = 'pt_notes_v1';
  const TODO_KEY = 'pt_todo_v1';
  const WEATHER_CACHE_KEY = 'pt_weather_cache_v1';
  const WEATHER_CITY_KEY = 'pt_weather_city_v1';
  const NETWATCH_URL_KEY = 'pt_netwatch_url_v1';
  const DEFAULT_AGENT_URL = 'http://127.0.0.1:5050';

  const WEATHER_CITIES = [
    { id: 'istanbul',  name: 'İstanbul',  lat: 41.0082, lon: 28.9784, fallbackTemp: 18 },
    { id: 'ankara',    name: 'Ankara',    lat: 39.9334, lon: 32.8597, fallbackTemp: 14 },
    { id: 'izmir',     name: 'İzmir',     lat: 38.4237, lon: 27.1428, fallbackTemp: 21 },
    { id: 'eskisehir', name: 'Eskişehir', lat: 39.7767, lon: 30.5206, fallbackTemp: 13 },
    { id: 'antalya',   name: 'Antalya',   lat: 36.8969, lon: 30.7133, fallbackTemp: 24 },
    { id: 'bursa',     name: 'Bursa',     lat: 40.1885, lon: 29.0610, fallbackTemp: 17 },
    { id: 'trabzon',   name: 'Trabzon',   lat: 41.0027, lon: 39.7168, fallbackTemp: 16 },
    { id: 'adana',     name: 'Adana',     lat: 37.0000, lon: 35.3213, fallbackTemp: 23 }
  ];

  const WORLD_CITIES = [
    { id: 'istanbul', name: 'İstanbul', flag: '🇹🇷', tz: 'Europe/Istanbul' },
    { id: 'london',   name: 'Londra',   flag: '🇬🇧', tz: 'Europe/London' },
    { id: 'newyork',  name: 'New York', flag: '🇺🇸', tz: 'America/New_York' },
    { id: 'tokyo',    name: 'Tokyo',    flag: '🇯🇵', tz: 'Asia/Tokyo' },
    { id: 'berlin',   name: 'Berlin',   flag: '🇩🇪', tz: 'Europe/Berlin' }
  ];

  const QUOTES = [
    { text: 'Hayatta en hakiki mürşit ilimdir, fendir.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Büyük işler, küçük adımlarla ve kararlılıkla başarılır.', author: 'Anonim' },
    { text: 'Dün geçti, yarın henüz gelmedi; bugün sana verilmiş en değerli armağandır.', author: 'Mevlana' },
    { text: 'İlim ilim bilmektir, ilim kendin bilmektir.', author: 'Yunus Emre' },
    { text: 'Umutsuz durumlar yoktur, umutsuz insanlar vardır. Ben hiçbir zaman umudumu yitirmedim.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Ya olduğun gibi görün, ya göründüğün gibi ol.', author: 'Mevlana' },
    { text: 'İnsan, hayal ettiği müddetçe yaşar.', author: 'Yahya Kemal Beyatlı' },
    { text: 'Başarı, her gün tekrarlanan küçük çabaların toplamıdır.', author: 'Robert Collier' },
    { text: 'Okumak, başka dünyaların kapılarını tek bir nefesle aralamaktır.', author: 'Anonim' },
    { text: 'Müzik, ruhun kelimelerle anlatamadığı en saf dilidir.', author: 'Anonim' },
    { text: 'Kendini fetheden insan, dünyayı fethetmiş sayılır.', author: 'Farabi' },
    { text: 'Her zorluğun ortasında bir fırsat gizlidir.', author: 'Albert Einstein' },
    { text: 'Yaratıcılık, zekânın eğleniyor olmasıdır.', author: 'Albert Einstein' },
    { text: 'Güzel gören güzel düşünür, güzel düşünen hayatından lezzet alır.', author: 'Anonim' },
    { text: 'Bir mum diğer bir mumu tutuşturmakla ışığından bir şey kaybetmez.', author: 'Mevlana' },
    { text: 'İyi bir başlangıç, yarı yarıya başarı demektir.', author: 'Aristoteles' },
    { text: 'Zamanını yöneten, hayatını yönetir.', author: 'Anonim' },
    { text: 'Bildiğini paylaşmak, bilginin ölümsüzleşmesidir.', author: 'Anonim' },
    { text: 'Sabır, acıdır ama meyvesi tatlıdır.', author: 'Jean-Jacques Rousseau' },
    { text: 'Sevgi, emeğin ve anlayışın en güzel meyvesidir.', author: 'Anonim' }
  ];

  const TR_MONTHS = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];
  const TR_WEEKDAYS_SHORT = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const TR_WEEKDAYS_LONG = [
    'Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'
  ];

  const REGISTRY = [
    { id: 'calculator', icon: '🧮', label: 'Hesap',    title: 'Hesap Makinesi' },
    { id: 'calendar',   icon: '📅', label: 'Takvim',   title: 'Takvim' },
    { id: 'notes',      icon: '📝', label: 'Notlar',   title: 'Not Defteri' },
    { id: 'stopwatch',  icon: '⏱️', label: 'Sayaç',    title: 'Kronometre' },
    { id: 'pomodoro',   icon: '🍅', label: 'Odak',     title: 'Pomodoro Sayacı' },
    { id: 'converter',  icon: '🔄', label: 'Çevir',    title: 'Birim Çevirici' },
    { id: 'password',   icon: '🔐', label: 'Şifre',    title: 'Şifre Üretici' },
    { id: 'dice',       icon: '🎲', label: 'Zar',      title: 'Zar & Yazı-Tura' },
    { id: 'netwatch',   icon: '📡', label: 'Ağ İzle',  title: 'Ağ İzleyici (Yeni Sekme)', isLink: true, href: '/ag-izleyici/' },
    { id: 'bus-sim',    icon: '🚌', label: 'Otobüs',   title: 'OMSI 2 Modern Otobüs Simülatörü (Yeni Sekme)', isLink: true, href: '/otobus-oyunu/' },
    { id: 'weather',    icon: '🌤️', label: 'Hava',     title: 'Hava Durumu' },
    { id: 'todo',       icon: '✅', label: 'Görevler', title: 'Yapılacaklar Listesi' },
    { id: 'worldclock', icon: '🌍', label: 'Dünya',    title: 'Dünya Saatleri' },
    { id: 'sysinfo',    icon: '💻', label: 'Sistem',   title: 'PC & Bağlantı Durumu' },
    { id: 'quote',      icon: '✨', label: 'Sözler',   title: 'Günün Sözü' }
  ];

  const TOOL_META = {
    calculator:  { title: 'Hesap Makinesi', subtitle: 'Klavye destekli hızlı hesaplama', icon: '🧮', size: 'pt-size-sm' },
    calendar:    { title: 'Takvim', subtitle: 'Aylık takvim ve bugün görünümü', icon: '📅', size: 'pt-size-md' },
    notes:       { title: 'Not Defteri', subtitle: 'Tarayıcıda otomatik kaydedilir', icon: '📝', size: 'pt-size-lg' },
    stopwatch:   { title: 'Kronometre & Sayaç', subtitle: 'Milisaniye hassasiyetli tur ölçümü', icon: '⏱️', size: 'pt-size-md' },
    pomodoro:    { title: 'Pomodoro Sayacı', subtitle: 'Odaklanma ve mola zamanlayıcısı', icon: '🍅', size: 'pt-size-sm' },
    converter:   { title: 'Birim Çevirici', subtitle: 'Anlık çevrimdışı ölçü dönüştürücü', icon: '🔄', size: 'pt-size-md' },
    password:    { title: 'Şifre Üretici', subtitle: 'Güçlü ve rastgele parola oluşturucu', icon: '🔐', size: 'pt-size-sm' },
    dice:        { title: 'Zar & Yazı-Tura', subtitle: 'Hızlı karar verme aracı', icon: '🎲', size: 'pt-size-sm' },
    weather:     { title: 'Hava Durumu', subtitle: 'Türkiye şehirleri canlı hava tahmini', icon: '🌤️', size: 'pt-size-md' },
    todo:        { title: 'Yapılacaklar Listesi', subtitle: 'Görev ekle, işaretle, otomatik kaydet', icon: '✅', size: 'pt-size-md' },
    worldclock:  { title: 'Dünya Saatleri', subtitle: '5 büyük şehir için canlı saatler', icon: '🌍', size: 'pt-size-md' },
    sysinfo:     { title: 'PC & Bağlantı Durumu', subtitle: 'Pil, ağ hızı, ekran ve sistem bilgileri', icon: '💻', size: 'pt-size-md' },
    quote:       { title: 'Günün Sözü', subtitle: 'İlham veren seçme Türkçe sözler', icon: '✨', size: 'pt-size-md' },
    'all-tools': { title: 'Widget & Araç Galerisi', subtitle: '14 araç & widget — aç veya sol çubuğa sabitle', icon: '🧩', size: 'pt-size-lg' },
    netwatch:    { title: 'Ağ İzleyici', subtitle: 'Cihaz Tespit & Kontrol (Ana Modem + Router)', icon: '📡', size: 'pt-size-xl' }
  };

  let overlayEl = null;
  let modalEl = null;
  let iconEl = null;
  let titleEl = null;
  let subtitleEl = null;
  let bodyEl = null;
  let toastEl = null;
  let toastTimer = null;

  let activeTool = null;
  let prevBodyOverflow = '';

  // Calculator state
  const calc = {
    current: '0',
    previous: '',
    operator: null,
    resetNext: false,
    expr: ''
  };

  // Calendar state
  const nowInit = new Date();
  const cal = {
    year: nowInit.getFullYear(),
    month: nowInit.getMonth()
  };

  // Stopwatch state
  const sw = {
    running: false,
    startTime: 0,
    elapsed: 0,
    rafId: null,
    laps: []
  };

  // Netwatch state
  const nw = {
    agentUrl: loadAgentUrl(),
    tab: 'online', // 'online' | 'all' | 'blocked'
    pollTimer: null,
    connected: false,
    loading: false,
    lastData: null,
    lastError: '',
    editingDevice: null // { mac, custom_name, bluetooth_name, ap_source }
  };

  // Pomodoro state
  const POMO_PRESETS = {
    focus: { label: '25 dk Odak', shortLabel: 'Odak Süresi', minutes: 25, color: '#ff6b6b' },
    short: { label: '5 dk Kısa Mola', shortLabel: 'Kısa Mola', minutes: 5, color: '#34d399' },
    long:  { label: '15 dk Uzun Mola', shortLabel: 'Uzun Mola', minutes: 15, color: '#3ea6ff' }
  };
  const pomo = {
    mode: 'focus',
    totalMs: 25 * 60 * 1000,
    remainingMs: 25 * 60 * 1000,
    running: false,
    endTime: 0,
    timerId: null,
    completed: false
  };

  // Converter state
  const conv = {
    category: 'length',
    from: 'm',
    to: 'km',
    value: '100'
  };

  // Password generator state
  const pwd = {
    length: 16,
    upper: true,
    lower: true,
    digits: true,
    symbols: true,
    value: ''
  };

  // Dice & Coin state
  const dice = {
    mode: 'dice', // 'dice' | 'coin'
    dieValue: 6,
    coinValue: 'YAZI',
    rolling: false,
    animTimer: null,
    history: [] // last 5 items: { type, label, value, time }
  };

  // New widgets state
  let worldClockTimer = null;
  let sysInfoCleanup = null;
  let quoteIdx = Math.floor(Math.random() * QUOTES.length);

  function loadAgentUrl() {
    try {
      const saved = localStorage.getItem(NETWATCH_URL_KEY);
      return (saved && saved.trim()) ? saved.trim().replace(/\/+$/, '') : DEFAULT_AGENT_URL;
    } catch (_) {
      return DEFAULT_AGENT_URL;
    }
  }

  function saveAgentUrl(url) {
    const clean = String(url || DEFAULT_AGENT_URL).trim().replace(/\/+$/, '') || DEFAULT_AGENT_URL;
    nw.agentUrl = clean;
    try { localStorage.setItem(NETWATCH_URL_KEY, clean); } catch (_) {}
    return clean;
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('pt-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toastEl) toastEl.classList.remove('pt-show');
    }, 3400);
  }

  function ensureDOM() {
    if (overlayEl) return;

    overlayEl = document.createElement('div');
    overlayEl.id = 'pt-overlay';
    overlayEl.className = 'pt-overlay';
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');

    overlayEl.innerHTML =
      '<div class="pt-modal pt-size-md" id="pt-modal">' +
        '<div class="pt-header">' +
          '<div class="pt-header-left">' +
            '<div class="pt-header-icon" id="pt-icon"></div>' +
            '<div style="min-width:0;">' +
              '<h3 class="pt-title" id="pt-title"></h3>' +
              '<div class="pt-subtitle" id="pt-subtitle"></div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="pt-close-btn" id="pt-close" aria-label="Kapat" title="Kapat (ESC)">✕</button>' +
        '</div>' +
        '<div class="pt-body" id="pt-body"></div>' +
        '<div class="pt-toast" id="pt-toast"></div>' +
      '</div>';

    document.body.appendChild(overlayEl);

    modalEl = overlayEl.querySelector('#pt-modal');
    iconEl = overlayEl.querySelector('#pt-icon');
    titleEl = overlayEl.querySelector('#pt-title');
    subtitleEl = overlayEl.querySelector('#pt-subtitle');
    bodyEl = overlayEl.querySelector('#pt-body');
    toastEl = overlayEl.querySelector('#pt-toast');

    overlayEl.querySelector('#pt-close').addEventListener('click', close);
    overlayEl.addEventListener('click', function (e) {
      if (e.target === overlayEl) close();
    });

    document.addEventListener('keydown', handleGlobalKeydown);
  }

  function handleGlobalKeydown(e) {
    if (!activeTool) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (activeTool === 'calculator') {
      handleCalcKey(e);
    }
  }

  function cleanupActiveTool() {
    if (sw.rafId) {
      cancelAnimationFrame(sw.rafId);
      sw.rafId = null;
    }
    if (nw.pollTimer) {
      clearInterval(nw.pollTimer);
      nw.pollTimer = null;
    }
    if (pomo.timerId) {
      clearInterval(pomo.timerId);
      pomo.timerId = null;
    }
    if (dice.animTimer) {
      clearTimeout(dice.animTimer);
      dice.animTimer = null;
      dice.rolling = false;
    }
    if (worldClockTimer) {
      clearInterval(worldClockTimer);
      worldClockTimer = null;
    }
    if (typeof sysInfoCleanup === 'function') {
      try { sysInfoCleanup(); } catch (_) {}
      sysInfoCleanup = null;
    }
  }

  function open(toolId) {
    if (!TOOL_META[toolId]) return;
    ensureDOM();
    cleanupActiveTool();

    const wasOpen = !!activeTool;
    activeTool = toolId;

    const meta = TOOL_META[toolId];
    modalEl.className = 'pt-modal ' + meta.size;
    iconEl.textContent = meta.icon;
    titleEl.textContent = meta.title;
    subtitleEl.textContent = meta.subtitle;

    if (!wasOpen) {
      prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      overlayEl.classList.add('pt-open');
    }

    if (toolId === 'calculator') renderCalculator();
    else if (toolId === 'calendar') renderCalendar();
    else if (toolId === 'notes') renderNotes();
    else if (toolId === 'stopwatch') renderStopwatch();
    else if (toolId === 'pomodoro') renderPomodoro();
    else if (toolId === 'converter') renderConverter();
    else if (toolId === 'password') renderPassword();
    else if (toolId === 'dice') renderDice();
    else if (toolId === 'weather') renderWeather();
    else if (toolId === 'todo') renderTodo();
    else if (toolId === 'worldclock') renderWorldClock();
    else if (toolId === 'sysinfo') renderSysInfo();
    else if (toolId === 'quote') renderQuote();
    else if (toolId === 'all-tools') renderAllTools();
    else if (toolId === 'netwatch') renderNetwatch();
  }

  function close() {
    if (!activeTool) return;
    cleanupActiveTool();
    activeTool = null;
    if (overlayEl) overlayEl.classList.remove('pt-open');
    document.body.style.overflow = prevBodyOverflow || '';
  }

  /* ========================================================================
     1. CALCULATOR (Hesap Makinesi)
     ======================================================================== */
  function calcFormatNum(numStr) {
    if (numStr === 'Hata') return 'Hata';
    return String(numStr);
  }

  function calcUpdateDisplay() {
    const exprEl = bodyEl.querySelector('#pt-calc-expr');
    const valEl = bodyEl.querySelector('#pt-calc-val');
    if (exprEl) exprEl.textContent = calc.expr;
    if (valEl) valEl.textContent = calcFormatNum(calc.current);
  }

  function calcCompute(a, b, op) {
    const x = parseFloat(a);
    const y = parseFloat(b);
    if (isNaN(x) || isNaN(y)) return 'Hata';
    let res = 0;
    if (op === '+') res = x + y;
    else if (op === '-') res = x - y;
    else if (op === '×') res = x * y;
    else if (op === '÷') {
      if (y === 0) return 'Hata';
      res = x / y;
    }
    // Avoid floating point noise like 0.30000000000000004
    const rounded = Math.round(res * 1e10) / 1e10;
    return String(rounded);
  }

  function calcInput(action, val) {
    if (calc.current === 'Hata' && action !== 'clear') {
      calc.current = '0';
      calc.previous = '';
      calc.operator = null;
      calc.expr = '';
      calc.resetNext = false;
    }

    if (action === 'digit') {
      if (calc.resetNext) {
        calc.current = val;
        calc.resetNext = false;
      } else {
        calc.current = (calc.current === '0') ? val : (calc.current.length < 16 ? calc.current + val : calc.current);
      }
    } else if (action === 'dot') {
      if (calc.resetNext) {
        calc.current = '0.';
        calc.resetNext = false;
      } else if (calc.current.indexOf('.') === -1) {
        calc.current += '.';
      }
    } else if (action === 'clear') {
      calc.current = '0';
      calc.previous = '';
      calc.operator = null;
      calc.expr = '';
      calc.resetNext = false;
    } else if (action === 'back') {
      if (calc.resetNext) return;
      calc.current = calc.current.length > 1 ? calc.current.slice(0, -1) : '0';
      if (calc.current === '-') calc.current = '0';
    } else if (action === 'percent') {
      const n = parseFloat(calc.current);
      if (!isNaN(n)) {
        calc.current = String(Math.round((n / 100) * 1e10) / 1e10);
      }
    } else if (action === 'op') {
      if (calc.operator && !calc.resetNext && calc.previous !== '') {
        const res = calcCompute(calc.previous, calc.current, calc.operator);
        calc.current = res;
        calc.previous = res === 'Hata' ? '' : res;
      } else {
        calc.previous = calc.current;
      }
      if (calc.current !== 'Hata') {
        calc.operator = val;
        calc.expr = calc.previous + ' ' + val;
        calc.resetNext = true;
      } else {
        calc.operator = null;
        calc.expr = '';
      }
    } else if (action === 'equals') {
      if (!calc.operator || calc.previous === '') return;
      const right = calc.current;
      calc.expr = calc.previous + ' ' + calc.operator + ' ' + right + ' =';
      calc.current = calcCompute(calc.previous, right, calc.operator);
      calc.previous = '';
      calc.operator = null;
      calc.resetNext = true;
    }
    calcUpdateDisplay();
  }

  function handleCalcKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k >= '0' && k <= '9') { e.preventDefault(); calcInput('digit', k); }
    else if (k === '.' || k === ',') { e.preventDefault(); calcInput('dot'); }
    else if (k === '+') { e.preventDefault(); calcInput('op', '+'); }
    else if (k === '-') { e.preventDefault(); calcInput('op', '-'); }
    else if (k === '*') { e.preventDefault(); calcInput('op', '×'); }
    else if (k === '/') { e.preventDefault(); calcInput('op', '÷'); }
    else if (k === '%') { e.preventDefault(); calcInput('percent'); }
    else if (k === 'Enter' || k === '=') { e.preventDefault(); calcInput('equals'); }
    else if (k === 'Backspace') { e.preventDefault(); calcInput('back'); }
    else if (k === 'Delete' || k === 'c' || k === 'C') { e.preventDefault(); calcInput('clear'); }
  }

  function renderCalculator() {
    bodyEl.innerHTML =
      '<div class="pt-calc-screen">' +
        '<div class="pt-calc-expr" id="pt-calc-expr"></div>' +
        '<div class="pt-calc-val" id="pt-calc-val">0</div>' +
      '</div>' +
      '<div class="pt-calc-grid">' +
        '<button type="button" class="pt-calc-btn pt-fn pt-clear" data-act="clear">C</button>' +
        '<button type="button" class="pt-calc-btn pt-fn" data-act="back">⌫</button>' +
        '<button type="button" class="pt-calc-btn pt-fn" data-act="percent">%</button>' +
        '<button type="button" class="pt-calc-btn pt-op" data-act="op" data-val="÷">÷</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="7">7</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="8">8</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="9">9</button>' +
        '<button type="button" class="pt-calc-btn pt-op" data-act="op" data-val="×">×</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="4">4</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="5">5</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="6">6</button>' +
        '<button type="button" class="pt-calc-btn pt-op" data-act="op" data-val="-">−</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="1">1</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="2">2</button>' +
        '<button type="button" class="pt-calc-btn" data-act="digit" data-val="3">3</button>' +
        '<button type="button" class="pt-calc-btn pt-op" data-act="op" data-val="+">+</button>' +
        '<button type="button" class="pt-calc-btn pt-span-2" data-act="digit" data-val="0">0</button>' +
        '<button type="button" class="pt-calc-btn" data-act="dot">.</button>' +
        '<button type="button" class="pt-calc-btn pt-eq" data-act="equals">=</button>' +
      '</div>' +
      '<div class="pt-calc-hint">Klavye kısayolları: 0–9, + − * /, %, Enter, Backspace, C</div>';

    bodyEl.querySelector('.pt-calc-grid').addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      calcInput(btn.dataset.act, btn.dataset.val);
    });
    calcUpdateDisplay();
  }

  /* ========================================================================
     2. CALENDAR (Takvim)
     ======================================================================== */
  function renderCalendar() {
    const today = new Date();
    const tY = today.getFullYear();
    const tM = today.getMonth();
    const tD = today.getDate();

    const firstDay = new Date(cal.year, cal.month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(cal.year, cal.month + 1, 0).getDate();
    const daysInPrev = new Date(cal.year, cal.month, 0).getDate();

    let cellsHtml = '';
    for (let i = startOffset - 1; i >= 0; i--) {
      cellsHtml += '<div class="pt-cal-day pt-other">' + (daysInPrev - i) + '</div>';
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dow = (startOffset + d - 1) % 7;
      const isToday = (cal.year === tY && cal.month === tM && d === tD);
      const cls = ['pt-cal-day'];
      if (dow === 5 || dow === 6) cls.push('pt-weekend');
      if (isToday) cls.push('pt-today');
      cellsHtml += '<div class="' + cls.join(' ') + '">' + d + '</div>';
    }
    const totalCells = startOffset + daysInMonth;
    const trailing = (7 - (totalCells % 7)) % 7;
    for (let n = 1; n <= trailing; n++) {
      cellsHtml += '<div class="pt-cal-day pt-other">' + n + '</div>';
    }

    const todayStr = tD + ' ' + TR_MONTHS[tM] + ' ' + tY + ', ' + TR_WEEKDAYS_LONG[today.getDay()];

    bodyEl.innerHTML =
      '<div class="pt-cal-bar">' +
        '<button type="button" class="pt-btn" id="pt-cal-prev" title="Önceki Ay">◀</button>' +
        '<div class="pt-cal-month">' + TR_MONTHS[cal.month] + ' ' + cal.year + '</div>' +
        '<button type="button" class="pt-btn" id="pt-cal-next" title="Sonraki Ay">▶</button>' +
        '<button type="button" class="pt-btn pt-btn-primary" id="pt-cal-today">Bugün</button>' +
      '</div>' +
      '<div class="pt-cal-weekdays">' +
        TR_WEEKDAYS_SHORT.map(function (w) { return '<span>' + w + '</span>'; }).join('') +
      '</div>' +
      '<div class="pt-cal-grid">' + cellsHtml + '</div>' +
      '<div class="pt-cal-footer">' +
        '<span>Bugün</span>' +
        '<strong style="color:#fff;">' + todayStr + '</strong>' +
      '</div>';

    bodyEl.querySelector('#pt-cal-prev').addEventListener('click', function () {
      cal.month--;
      if (cal.month < 0) { cal.month = 11; cal.year--; }
      renderCalendar();
    });
    bodyEl.querySelector('#pt-cal-next').addEventListener('click', function () {
      cal.month++;
      if (cal.month > 11) { cal.month = 0; cal.year++; }
      renderCalendar();
    });
    bodyEl.querySelector('#pt-cal-today').addEventListener('click', function () {
      const now = new Date();
      cal.year = now.getFullYear();
      cal.month = now.getMonth();
      renderCalendar();
    });
  }

  /* ========================================================================
     3. NOTES (Not Defteri)
     ======================================================================== */
  function renderNotes() {
    let savedText = '';
    try { savedText = localStorage.getItem(NOTES_KEY) || ''; } catch (_) {}

    bodyEl.innerHTML =
      '<textarea class="pt-notes-area" id="pt-notes-area" placeholder="Hızlı notlarınızı buraya yazın... Otomatik olarak kaydedilir."></textarea>' +
      '<div class="pt-notes-bar">' +
        '<div class="pt-notes-meta">' +
          '<span id="pt-notes-count">0 karakter</span>' +
          '<span class="pt-notes-saved" id="pt-notes-status">Kaydedildi</span>' +
        '</div>' +
        '<div class="pt-notes-actions">' +
          '<button type="button" class="pt-btn" id="pt-notes-copy">Kopyala</button>' +
          '<button type="button" class="pt-btn pt-btn-danger" id="pt-notes-clear">Temizle</button>' +
        '</div>' +
      '</div>';

    const area = bodyEl.querySelector('#pt-notes-area');
    const countEl = bodyEl.querySelector('#pt-notes-count');
    const statusEl = bodyEl.querySelector('#pt-notes-status');
    area.value = savedText;

    function updateCount() {
      const txt = area.value;
      const chars = txt.length;
      const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      countEl.textContent = chars + ' karakter • ' + words + ' kelime';
    }
    updateCount();

    let saveDebounce = null;
    area.addEventListener('input', function () {
      updateCount();
      statusEl.textContent = 'Kaydediliyor...';
      clearTimeout(saveDebounce);
      saveDebounce = setTimeout(function () {
        try { localStorage.setItem(NOTES_KEY, area.value); } catch (_) {}
        statusEl.textContent = 'Kaydedildi';
      }, 220);
    });

    bodyEl.querySelector('#pt-notes-copy').addEventListener('click', function () {
      if (!area.value) { showToast('Kopyalanacak not yok.'); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(area.value)
          .then(function () { showToast('Not panoya kopyalandı.'); })
          .catch(function () { area.select(); document.execCommand('copy'); showToast('Not panoya kopyalandı.'); });
      } else {
        area.select();
        document.execCommand('copy');
        showToast('Not panoya kopyalandı.');
      }
    });

    bodyEl.querySelector('#pt-notes-clear').addEventListener('click', function () {
      if (!area.value) return;
      area.value = '';
      try { localStorage.removeItem(NOTES_KEY); } catch (_) {}
      updateCount();
      statusEl.textContent = 'Temizlendi';
      showToast('Not defteri temizlendi.');
      area.focus();
    });

    area.focus();
  }

  /* ========================================================================
     4. STOPWATCH (Kronometre & Sayaç)
     ======================================================================== */
  function fmtSw(ms) {
    const total = Math.max(0, Math.floor(ms));
    const hours = Math.floor(total / 3600000);
    const mins = Math.floor((total % 3600000) / 60000);
    const secs = Math.floor((total % 60000) / 1000);
    const millis = total % 1000;
    const p2 = function (n) { return n < 10 ? '0' + n : String(n); };
    const p3 = function (n) { return n < 10 ? '00' + n : (n < 100 ? '0' + n : String(n)); };
    const main = (hours > 0 ? p2(hours) + ':' : '') + p2(mins) + ':' + p2(secs);
    return { main: main, ms: '.' + p3(millis) };
  }

  function swCurrentMs() {
    return sw.running ? (sw.elapsed + (performance.now() - sw.startTime)) : sw.elapsed;
  }

  function swUpdateDom() {
    const mainEl = bodyEl.querySelector('#pt-sw-main');
    const msEl = bodyEl.querySelector('#pt-sw-ms');
    if (!mainEl || !msEl) return;
    const f = fmtSw(swCurrentMs());
    mainEl.textContent = f.main;
    msEl.textContent = f.ms;
  }

  function swTick() {
    if (!sw.running || activeTool !== 'stopwatch') {
      sw.rafId = null;
      return;
    }
    swUpdateDom();
    sw.rafId = requestAnimationFrame(swTick);
  }

  function renderSwLaps() {
    const box = bodyEl.querySelector('#pt-sw-laps');
    if (!box) return;
    if (!sw.laps.length) {
      box.innerHTML = '<div style="padding:14px;text-align:center;color:#7f8899;font-size:0.8rem;">Henüz tur kaydı yok.</div>';
      return;
    }
    box.innerHTML = sw.laps.slice().reverse().map(function (lap) {
      const fDiff = fmtSw(lap.diff);
      const fTot = fmtSw(lap.total);
      return (
        '<div class="pt-sw-lap-row">' +
          '<span class="pt-sw-lap-num">Tur #' + lap.num + '</span>' +
          '<span class="pt-sw-lap-diff">+' + fDiff.main + fDiff.ms + '</span>' +
          '<span class="pt-sw-lap-total">' + fTot.main + fTot.ms + '</span>' +
        '</div>'
      );
    }).join('');
  }

  function renderStopwatch() {
    bodyEl.innerHTML =
      '<div class="pt-sw-display">' +
        '<div class="pt-sw-time"><span id="pt-sw-main">00:00</span><span class="pt-sw-ms" id="pt-sw-ms">.000</span></div>' +
      '</div>' +
      '<div class="pt-sw-controls">' +
        '<button type="button" class="pt-btn ' + (sw.running ? 'pt-btn-warning' : 'pt-btn-primary') + '" id="pt-sw-toggle">' + (sw.running ? 'Duraklat' : 'Başlat') + '</button>' +
        '<button type="button" class="pt-btn" id="pt-sw-lap"' + (sw.running ? '' : ' disabled') + '>Tur</button>' +
        '<button type="button" class="pt-btn pt-btn-danger" id="pt-sw-reset">Sıfırla</button>' +
      '</div>' +
      '<div class="pt-sw-laps" id="pt-sw-laps"></div>';

    const toggleBtn = bodyEl.querySelector('#pt-sw-toggle');
    const lapBtn = bodyEl.querySelector('#pt-sw-lap');
    const resetBtn = bodyEl.querySelector('#pt-sw-reset');

    toggleBtn.addEventListener('click', function () {
      if (sw.running) {
        sw.elapsed += performance.now() - sw.startTime;
        sw.running = false;
        if (sw.rafId) { cancelAnimationFrame(sw.rafId); sw.rafId = null; }
        toggleBtn.textContent = 'Devam Et';
        toggleBtn.className = 'pt-btn pt-btn-primary';
        lapBtn.disabled = true;
        swUpdateDom();
      } else {
        sw.startTime = performance.now();
        sw.running = true;
        toggleBtn.textContent = 'Duraklat';
        toggleBtn.className = 'pt-btn pt-btn-warning';
        lapBtn.disabled = false;
        swTick();
      }
    });

    lapBtn.addEventListener('click', function () {
      if (!sw.running) return;
      const total = swCurrentMs();
      const prevTotal = sw.laps.length ? sw.laps[sw.laps.length - 1].total : 0;
      sw.laps.push({ num: sw.laps.length + 1, total: total, diff: total - prevTotal });
      renderSwLaps();
    });

    resetBtn.addEventListener('click', function () {
      sw.running = false;
      sw.elapsed = 0;
      sw.startTime = 0;
      sw.laps = [];
      if (sw.rafId) { cancelAnimationFrame(sw.rafId); sw.rafId = null; }
      toggleBtn.textContent = 'Başlat';
      toggleBtn.className = 'pt-btn pt-btn-primary';
      lapBtn.disabled = true;
      swUpdateDom();
      renderSwLaps();
    });

    swUpdateDom();
    renderSwLaps();
    if (sw.running) swTick();
  }

  /* ========================================================================
     5. NETWATCH (Ağ İzleyici — Cihaz Tespit & Kontrol)
     ======================================================================== */
  function fmtBytes(bytes) {
    if (!bytes || bytes <= 0) return null;
    const gb = bytes / (1024 * 1024 * 1024);
    if (gb >= 1) return gb.toFixed(2) + ' GB';
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(1) + ' MB';
  }

  function fmtDuration(sec) {
    sec = Number(sec || 0);
    if (sec < 60) return sec + ' sn';
    const mins = Math.floor(sec / 60);
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return hrs > 0 ? (hrs + ' sa ' + rem + ' dk') : (mins + ' dk');
  }

  async function nwFetch(path, options) {
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 3500);
    try {
      const opts = Object.assign({}, options || {}, { signal: controller.signal });
      const res = await fetch(nw.agentUrl + path, opts);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function renderNetwatch() {
    bodyEl.innerHTML =
      '<div class="pt-nw-top">' +
        '<div class="pt-nw-url-group">' +
          '<span id="pt-nw-conn-pill" class="pt-pill pt-pill-offline"><span class="pt-dot"></span>Bağlanıyor...</span>' +
          '<input type="text" class="pt-input" id="pt-nw-url" value="' + esc(nw.agentUrl) + '" placeholder="http://127.0.0.1:5050" />' +
          '<button type="button" class="pt-btn pt-btn-primary" id="pt-nw-connect">Bağlan</button>' +
        '</div>' +
        '<div class="pt-nw-actions" id="pt-nw-actions">' +
          '<button type="button" class="pt-btn pt-btn-primary" id="pt-nw-scan">Şimdi Tara</button>' +
          '<button type="button" class="pt-btn" id="pt-nw-report">Mail Raporu Gönder</button>' +
          '<button type="button" class="pt-btn pt-btn-warning" id="pt-nw-test-notif">! Bildirim Testi</button>' +
        '</div>' +
      '</div>' +
      '<div id="pt-nw-content"></div>';

    const urlInput = bodyEl.querySelector('#pt-nw-url');
    bodyEl.querySelector('#pt-nw-connect').addEventListener('click', function () {
      saveAgentUrl(urlInput.value);
      nw.editingDevice = null;
      nwPoll(true);
    });
    urlInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveAgentUrl(urlInput.value);
        nw.editingDevice = null;
        nwPoll(true);
      }
    });

    bodyEl.querySelector('#pt-nw-scan').addEventListener('click', async function () {
      const btn = this;
      btn.disabled = true;
      try {
        await nwFetch('/api/scan', { method: 'POST' });
        showToast('Ağ ve Bluetooth taraması başlatıldı...');
        setTimeout(function () { nwPoll(false); }, 2000);
      } catch (_) {
        showToast('Yerel ajan erişilemedi.');
      } finally {
        setTimeout(function () { btn.disabled = false; }, 1800);
      }
    });

    bodyEl.querySelector('#pt-nw-report').addEventListener('click', async function () {
      const btn = this;
      btn.disabled = true;
      showToast('Cihaz listesi e-posta ile gönderiliyor...');
      try {
        const res = await nwFetch('/api/send-report', { method: 'POST' });
        showToast(res.message || (res.ok ? 'Mail raporu gönderildi!' : 'Gönderim başarısız.'));
      } catch (_) {
        showToast('Mail raporu gönderilemedi (yerel ajan erişilemedi).');
      } finally {
        btn.disabled = false;
      }
    });

    bodyEl.querySelector('#pt-nw-test-notif').addEventListener('click', async function () {
      try {
        const res = await nwFetch('/api/test-notification', { method: 'POST' });
        showToast(res.message || '! Bildirimi gönderildi.');
      } catch (_) {
        showToast('Bildirim testi başarısız (yerel ajan erişilemedi).');
      }
    });

    nwPoll(true);
    nw.pollTimer = setInterval(function () {
      if (activeTool === 'netwatch' && !nw.editingDevice) nwPoll(false);
    }, 4000);
  }

  async function nwPoll(showLoading) {
    if (activeTool !== 'netwatch') return;
    if (showLoading) {
      nw.loading = true;
      renderNwContent();
    }
    try {
      const data = await nwFetch('/api/status', { method: 'GET' });
      nw.connected = true;
      nw.lastData = data;
      nw.lastError = '';
    } catch (err) {
      nw.connected = false;
      nw.lastError = (err && err.name === 'AbortError') ? 'Zaman aşımı' : 'Bağlantı kurulamadı';
    } finally {
      nw.loading = false;
      if (activeTool === 'netwatch') renderNwContent();
    }
  }

  function renderBrowserNetInfo() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
    const online = navigator.onLine;
    const typeText = conn ? (conn.type || conn.effectiveType || 'Bilinmiyor') : 'Desteklenmiyor';
    const effText = conn && conn.effectiveType ? conn.effectiveType.toUpperCase() : '-';
    const downlink = conn && typeof conn.downlink === 'number' ? conn.downlink + ' Mbps' : '-';
    const rtt = conn && typeof conn.rtt === 'number' ? conn.rtt + ' ms' : '-';

    return (
      '<div class="pt-nw-browser-grid">' +
        '<div class="pt-nw-stat-card">' +
          '<div class="pt-nw-stat-label">Tarayıcı Bağlantısı</div>' +
          '<div class="pt-nw-stat-val" style="color:' + (online ? '#34d399' : '#fca5a5') + ';">' + (online ? 'Çevrimiçi' : 'Çevrimdışı') + '</div>' +
        '</div>' +
        '<div class="pt-nw-stat-card">' +
          '<div class="pt-nw-stat-label">Bağlantı Türü</div>' +
          '<div class="pt-nw-stat-val">' + esc(typeText) + (effText !== '-' && effText !== typeText.toUpperCase() ? ' (' + esc(effText) + ')' : '') + '</div>' +
        '</div>' +
        '<div class="pt-nw-stat-card">' +
          '<div class="pt-nw-stat-label">Tahmini Hız (Downlink)</div>' +
          '<div class="pt-nw-stat-val" style="color:#7cc4ff;">' + esc(downlink) + '</div>' +
        '</div>' +
        '<div class="pt-nw-stat-card">' +
          '<div class="pt-nw-stat-label">Gecikme (RTT)</div>' +
          '<div class="pt-nw-stat-val" style="color:#fcd34d;">' + esc(rtt) + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderNwContent() {
    const connPill = bodyEl.querySelector('#pt-nw-conn-pill');
    const actionsEl = bodyEl.querySelector('#pt-nw-actions');
    const contentEl = bodyEl.querySelector('#pt-nw-content');
    if (!contentEl) return;

    if (nw.connected && nw.lastData) {
      const scan = nw.lastData.scanner || {};
      connPill.className = 'pt-pill pt-pill-online';
      connPill.innerHTML = '<span class="pt-dot"></span>Bağlı' + (scan.last_scan ? ' • ' + esc(scan.last_scan.slice(11)) : '');
      if (actionsEl) actionsEl.style.display = 'flex';
      renderNwConnected(contentEl, nw.lastData);
    } else if (nw.loading) {
      connPill.className = 'pt-pill pt-pill-warn';
      connPill.innerHTML = '<span class="pt-dot"></span>Bağlanıyor...';
      if (actionsEl) actionsEl.style.display = 'none';
      contentEl.innerHTML = '<div style="padding:28px;text-align:center;color:#9aa3b2;">Yerel Ağ İzleyici aranıyor (' + esc(nw.agentUrl) + ')...</div>';
    } else {
      connPill.className = 'pt-pill pt-pill-offline';
      connPill.innerHTML = '<span class="pt-dot"></span>Ajan Çevrimdışı';
      if (actionsEl) actionsEl.style.display = 'none';
      contentEl.innerHTML =
        '<div class="pt-nw-offline-banner">' +
          '<h4 class="pt-nw-offline-title">Yerel Ağ İzleyici Ajanına Erişilemedi</h4>' +
          '<p class="pt-nw-offline-text">' +
            'Yerel ağda ARP taraması, Ana Modem (<code>192.168.0.1</code>) ve Salon Router (<code>192.168.0.14</code>) cihaz tespiti için bilgisayarınızda <code>Baslat.bat</code> dosyasının çalışıyor olması gerekir. ' +
            'Çalıştırdıktan sonra yukarıdaki alana <code>http://127.0.0.1:5050</code> veya yerel IP adresinizi (örn. <code>http://192.168.0.97:5050</code>) yazıp <strong>Bağlan</strong> butonuna tıklayın.' +
          '</p>' +
        '</div>' +
        '<div style="font-size:0.78rem;font-weight:700;color:#9aa3b2;text-transform:uppercase;margin-bottom:8px;letter-spacing:0.04em;">Canlı Tarayıcı Ağ Bilgisi</div>' +
        renderBrowserNetInfo();
    }
  }

  function nwGetInfraInfo(d, cfg) {
    const c = cfg || {};
    const ap = d.ap_source || '';
    const isMainModem = (!!c.main_modem_ip && d.ip === c.main_modem_ip) || d.ip === '192.168.0.1' || ap.indexOf('Ana Modem (Kendisi)') !== -1;
    const isRouter = !isMainModem && ((!!c.router_ip && d.ip === c.router_ip) || d.ip === '192.168.0.14' || ap.indexOf('Salon Router (Kendisi)') !== -1);
    const isInfra = isMainModem || isRouter;
    const rank = isMainModem ? 0 : (isRouter ? 1 : 2);
    return { isMainModem: isMainModem, isRouter: isRouter, isInfra: isInfra, rank: rank };
  }

  function renderNwConnected(container, data) {
    const aps = (data.scanner && data.scanner.wifi_topology && data.scanner.wifi_topology.aps) || [];
    const counts = data.counts || { online: 0, total: 0, blocked: 0 };
    const cfg = data.config || {};

    // AP status pills (Ana Modem 192.168.0.1 + Salon Router 192.168.0.14)
    let apHtml = '';
    if (aps.length) {
      apHtml = '<div class="pt-nw-aps">' + aps.map(function (ap) {
        const stPill = ap.online
          ? '<span class="pt-pill pt-pill-online"><span class="pt-dot"></span>Çevrimiçi (' + esc(ap.latency_ms) + ' ms)</span>'
          : '<span class="pt-pill pt-pill-offline"><span class="pt-dot"></span>Erişilemiyor</span>';
        const herePill = ap.is_connected_here ? '<span class="pt-pill pt-pill-pc">Bağlı</span>' : '';
        return (
          '<div class="pt-nw-ap-card' + (ap.is_connected_here ? ' pt-ap-here' : '') + '">' +
            '<div>' +
              '<div class="pt-nw-ap-title">' + esc(ap.name) + ' ' + stPill + ' ' + herePill + '</div>' +
              '<div class="pt-nw-ap-meta">' +
                esc(ap.role || '') + ' • <span class="pt-mono">' + esc(ap.ip) + '</span>' +
                (ap.signal ? ' • Sinyal: <strong>' + esc(ap.signal) + '</strong>' : '') +
              '</div>' +
            '</div>' +
            '<a class="pt-btn pt-btn-xs" href="http://' + esc(ap.ip) + '" target="_blank" rel="noopener">Panel</a>' +
          '</div>'
        );
      }).join('') + '</div>';
    }

    // Inline rename form if editing
    let renameHtml = '';
    if (nw.editingDevice) {
      const ed = nw.editingDevice;
      renameHtml =
        '<form class="pt-nw-rename-box" id="pt-nw-rename-form">' +
          '<div class="pt-nw-rename-field">' +
            '<label>Özel Cihaz Adı (' + esc(ed.mac) + ')</label>' +
            '<input type="text" class="pt-input" id="pt-nw-ed-name" value="' + esc(ed.custom_name || '') + '" placeholder="Örn: Salon TV, Ahmet Telefon" />' +
          '</div>' +
          '<div class="pt-nw-rename-field">' +
            '<label>Bluetooth Adı (İsteğe bağlı)</label>' +
            '<input type="text" class="pt-input" id="pt-nw-ed-bt" value="' + esc(ed.bluetooth_name || '') + '" placeholder="Bluetooth cihaz adı" />' +
          '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="submit" class="pt-btn pt-btn-primary">Kaydet</button>' +
            '<button type="button" class="pt-btn" id="pt-nw-ed-cancel">İptal</button>' +
          '</div>' +
        '</form>';
    }

    // Sub-tabs
    const tabsHtml =
      '<div class="pt-nw-tabs">' +
        '<button type="button" class="pt-nw-tab' + (nw.tab === 'online' ? ' pt-active' : '') + '" data-tab="online">Anlık Bağlı (' + (counts.online || 0) + ')</button>' +
        '<button type="button" class="pt-nw-tab' + (nw.tab === 'all' ? ' pt-active' : '') + '" data-tab="all">Tüm Cihazlar (' + (counts.total || 0) + ')</button>' +
        '<button type="button" class="pt-nw-tab' + (nw.tab === 'blocked' ? ' pt-active' : '') + '" data-tab="blocked">Engellenenler (' + (counts.blocked || 0) + ')</button>' +
      '</div>';

    let list = [];
    if (nw.tab === 'online') list = data.online_devices || [];
    else if (nw.tab === 'all') list = data.all_devices || [];
    else if (nw.tab === 'blocked') list = data.blocked_devices || [];

    list = list.slice().sort(function (a, b) {
      return nwGetInfraInfo(a, cfg).rank - nwGetInfraInfo(b, cfg).rank;
    });

    const rowsHtml = list.length ? list.map(function (d) {
      const infra = nwGetInfraInfo(d, cfg);
      const rowCls = infra.isMainModem
        ? ' class="infra-row infra-modem"'
        : (infra.isRouter ? ' class="infra-row infra-router"' : '');
      const infraBadge = infra.isMainModem
        ? ' <span class="pt-pill pt-pill-modem">ANA MODEM</span>'
        : (infra.isRouter ? ' <span class="pt-pill pt-pill-router">ROUTER</span>' : '');

      const stBadge = d.is_online
        ? '<span class="pt-pill pt-pill-online"><span class="pt-dot"></span>Aktif</span>'
        : '<span class="pt-pill pt-pill-offline"><span class="pt-dot"></span>Çevrimdışı</span>';
      const pcBadge = d.is_this_pc ? ' <span class="pt-pill pt-pill-pc">Bu PC</span>' : '';
      const accBadge = infra.isInfra
        ? ''
        : (d.access_status === 'allowed'
            ? ' <span class="pt-pill pt-pill-allowed">İzinli</span>'
            : (d.access_status === 'blocked' ? ' <span class="pt-pill pt-pill-blocked">Engelli</span>' : ''));

      const mainName = d.custom_name || d.detailed_name || d.hostname || 'İsimsiz Cihaz';
      const subName = (d.custom_name && d.detailed_name)
        ? '<div class="pt-muted" style="font-size:0.71rem;">' + esc(d.detailed_name) + '</div>' : '';
      const btBadge = d.bluetooth_name
        ? '<div style="margin-top:3px;"><span class="pt-pill pt-pill-bt">BT: ' + esc(d.bluetooth_name) + '</span></div>' : '';

      const sStart = d.last_session_start || d.first_seen || '';
      const sStartShort = sStart.length >= 16 ? sStart.slice(11, 16) : sStart;
      const sEndShort = d.last_session_end ? d.last_session_end.slice(11, 16) : 'Devam ediyor';
      const durText = fmtDuration(d.total_online_sec || d.last_session_sec || 0);

      const totBytes = (d.bytes_rx || 0) + (d.bytes_tx || 0);
      const gbHtml = totBytes > 0
        ? '<strong>' + esc(fmtBytes(totBytes)) + '</strong><div class="pt-muted" style="font-size:0.69rem;">↓ ' + esc(fmtBytes(d.bytes_rx) || '0 MB') + ' • ↑ ' + esc(fmtBytes(d.bytes_tx) || '0 MB') + '</div>'
        : '<span class="pt-muted" style="font-size:0.72rem;">—</span>';

      let actBtns = '<button type="button" class="pt-btn pt-btn-xs" data-nw-act="rename" data-mac="' + esc(d.mac) + '">Adlandır</button> ';
      if (infra.isInfra) {
        actBtns += '<a class="pt-btn pt-btn-xs pt-btn-infra" href="http://' + esc(d.ip) + '" target="_blank" rel="noopener">Panel</a>';
      } else if (!d.is_this_pc) {
        if (d.access_status !== 'allowed') {
          actBtns += '<button type="button" class="pt-btn pt-btn-xs pt-btn-success" data-nw-act="allow" data-mac="' + esc(d.mac) + '">İzin Ver</button> ';
        }
        if (d.access_status !== 'blocked') {
          actBtns += '<button type="button" class="pt-btn pt-btn-xs pt-btn-danger" data-nw-act="block" data-mac="' + esc(d.mac) + '">Engelle</button>';
        } else {
          actBtns += '<button type="button" class="pt-btn pt-btn-xs pt-btn-warning" data-nw-act="unblock" data-mac="' + esc(d.mac) + '">Engeli Kaldır</button>';
        }
      }

      return (
        '<tr' + rowCls + '>' +
          '<td>' + stBadge + '</td>' +
          '<td>' +
            '<div class="pt-mono" style="font-weight:700;color:#fff;">' + esc(d.ip) + '</div>' +
            '<div class="pt-mono pt-muted" style="font-size:0.71rem;">' + esc(d.mac) + '</div>' +
          '</td>' +
          '<td>' +
            '<div><strong style="color:#fff;">' + esc(mainName) + '</strong>' + infraBadge + pcBadge + accBadge + '</div>' +
            subName +
            '<div class="pt-muted" style="font-size:0.71rem;">' + esc(d.vendor || '') + '</div>' +
            btBadge +
          '</td>' +
          '<td>' +
            '<div><strong>' + esc(sStartShort) + ' – ' + esc(sEndShort) + '</strong></div>' +
            '<div class="pt-muted" style="font-size:0.71rem;">Toplam: ' + esc(durText) + '</div>' +
          '</td>' +
          '<td>' + gbHtml + '</td>' +
          '<td style="white-space:nowrap;">' + actBtns + '</td>' +
        '</tr>'
      );
    }).join('') : '<tr><td colspan="6" style="text-align:center;padding:22px;color:#8b95a5;">Bu listede cihaz bulunamadı.</td></tr>';

    container.innerHTML =
      apHtml +
      renameHtml +
      tabsHtml +
      '<div class="pt-nw-table-wrap">' +
        '<table class="pt-nw-table">' +
          '<thead><tr>' +
            '<th>Durum</th>' +
            '<th>IP &amp; MAC</th>' +
            '<th>Cihaz / Bluetooth / Marka</th>' +
            '<th>Saat Kaçtan Kaça</th>' +
            '<th>Veri (GB)</th>' +
            '<th>İşlem</th>' +
          '</tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table>' +
      '</div>';

    // Tab listeners
    container.querySelectorAll('.pt-nw-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        nw.tab = btn.dataset.tab;
        renderNwConnected(container, data);
      });
    });

    // Rename form listeners
    const renameForm = container.querySelector('#pt-nw-rename-form');
    if (renameForm) {
      container.querySelector('#pt-nw-ed-cancel').addEventListener('click', function () {
        nw.editingDevice = null;
        renderNwConnected(container, data);
      });
      renameForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const ed = nw.editingDevice;
        const customName = container.querySelector('#pt-nw-ed-name').value.trim();
        const btName = container.querySelector('#pt-nw-ed-bt').value.trim();
        try {
          await nwFetch('/api/device/update', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              mac: ed.mac,
              custom_name: customName,
              bluetooth_name: btName,
              ap_source: ed.ap_source || ''
            })
          });
          nw.editingDevice = null;
          showToast('Cihaz adı güncellendi.');
          nwPoll(false);
        } catch (_) {
          showToast('Güncelleme başarısız.');
        }
      });
    }

    // Device action button listeners
    container.querySelectorAll('button[data-nw-act]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const act = btn.dataset.nwAct;
        const mac = btn.dataset.mac;
        if (act === 'rename') {
          const all = (data.all_devices || []);
          const found = all.find(function (x) { return x.mac === mac; }) || { mac: mac };
          nw.editingDevice = {
            mac: found.mac,
            custom_name: found.custom_name || '',
            bluetooth_name: found.bluetooth_name || '',
            ap_source: found.ap_source || ''
          };
          renderNwConnected(container, data);
          const inp = container.querySelector('#pt-nw-ed-name');
          if (inp) inp.focus();
          return;
        }
        const status = (act === 'block') ? 'blocked' : 'allowed';
        try {
          await nwFetch('/api/device/access', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mac: mac, status: status })
          });
          if (act === 'block') showToast('Cihaz engellenenler listesine eklendi.');
          else if (act === 'unblock') showToast('Cihazın engeli kaldırıldı.');
          else showToast('Cihaza izin verildi.');
          nwPoll(false);
        } catch (_) {
          showToast('İşlem gönderilemedi.');
        }
      });
    });
  }

  /* ========================================================================
     6. POMODORO (Pomodoro Sayacı)
     ======================================================================== */
  function playGentleBeep() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 gentle chord chime
      notes.forEach(function (freq, idx) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = ctx.currentTime + idx * 0.18;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.14, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.45);
      });
      setTimeout(function () {
        if (ctx.state !== 'closed' && ctx.close) ctx.close().catch(function () {});
      }, 1500);
    } catch (_) {}
  }

  function pomoFormatMs(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return (m < 10 ? '0' + m : String(m)) + ':' + (s < 10 ? '0' + s : String(s));
  }

  function pomoCurrentRemaining() {
    if (!pomo.running) return pomo.remainingMs;
    return Math.max(0, pomo.endTime - Date.now());
  }

  function pomoUpdateDom() {
    const timeEl = bodyEl.querySelector('#pt-pomo-time');
    const ringEl = bodyEl.querySelector('#pt-pomo-ring');
    const statusEl = bodyEl.querySelector('#pt-pomo-status');
    const toggleBtn = bodyEl.querySelector('#pt-pomo-toggle');
    if (!timeEl || !ringEl) return;

    const rem = pomoCurrentRemaining();
    timeEl.textContent = pomoFormatMs(rem);

    const circumference = 2 * Math.PI * 84;
    const progress = pomo.totalMs > 0 ? Math.max(0, Math.min(1, rem / pomo.totalMs)) : 0;
    ringEl.style.strokeDashoffset = String(circumference * (1 - progress));
    ringEl.style.stroke = POMO_PRESETS[pomo.mode].color;

    if (statusEl) {
      if (pomo.completed) statusEl.textContent = 'Süre tamamlandı!';
      else if (pomo.running) statusEl.textContent = POMO_PRESETS[pomo.mode].shortLabel + ' • Çalışıyor';
      else if (rem < pomo.totalMs && rem > 0) statusEl.textContent = 'Duraklatıldı';
      else statusEl.textContent = POMO_PRESETS[pomo.mode].shortLabel;
    }

    if (toggleBtn) {
      if (pomo.running) {
        toggleBtn.textContent = 'Duraklat';
        toggleBtn.className = 'pt-btn pt-btn-warning';
      } else {
        toggleBtn.textContent = (rem < pomo.totalMs && rem > 0) ? 'Devam Et' : 'Başlat';
        toggleBtn.className = 'pt-btn pt-btn-primary';
      }
    }
  }

  function pomoStartInterval() {
    if (pomo.timerId) clearInterval(pomo.timerId);
    pomo.timerId = setInterval(function () {
      if (!pomo.running || activeTool !== 'pomodoro') {
        clearInterval(pomo.timerId);
        pomo.timerId = null;
        return;
      }
      const rem = pomoCurrentRemaining();
      if (rem <= 0) {
        pomo.remainingMs = 0;
        pomo.running = false;
        pomo.completed = true;
        clearInterval(pomo.timerId);
        pomo.timerId = null;
        pomoUpdateDom();
        playGentleBeep();
        showToast(POMO_PRESETS[pomo.mode].shortLabel + ' tamamlandı!');
      } else {
        pomoUpdateDom();
      }
    }, 200);
  }

  function renderPomodoro() {
    if (pomo.running) {
      const rem = pomoCurrentRemaining();
      if (rem <= 0) {
        pomo.remainingMs = 0;
        pomo.running = false;
        pomo.completed = true;
      }
    }

    const circumference = (2 * Math.PI * 84).toFixed(2);
    const presetsHtml = Object.keys(POMO_PRESETS).map(function (key) {
      const p = POMO_PRESETS[key];
      return '<button type="button" class="pt-pomo-preset' + (pomo.mode === key ? ' pt-active' : '') + '" data-pomo-mode="' + key + '">' + esc(p.label) + '</button>';
    }).join('');

    bodyEl.innerHTML =
      '<div class="pt-pomo-presets">' + presetsHtml + '</div>' +
      '<div class="pt-pomo-ring-wrap">' +
        '<svg class="pt-pomo-svg" viewBox="0 0 192 192" aria-hidden="true">' +
          '<circle class="pt-pomo-track" cx="96" cy="96" r="84" />' +
          '<circle class="pt-pomo-progress" id="pt-pomo-ring" cx="96" cy="96" r="84" stroke-dasharray="' + circumference + '" stroke-dashoffset="0" />' +
        '</svg>' +
        '<div class="pt-pomo-center">' +
          '<div class="pt-pomo-time" id="pt-pomo-time">25:00</div>' +
          '<div class="pt-pomo-status" id="pt-pomo-status">Odak Süresi</div>' +
        '</div>' +
      '</div>' +
      '<div class="pt-pomo-controls">' +
        '<button type="button" class="pt-btn pt-btn-primary" id="pt-pomo-toggle">Başlat</button>' +
        '<button type="button" class="pt-btn pt-btn-danger" id="pt-pomo-reset">Sıfırla</button>' +
      '</div>';

    bodyEl.querySelectorAll('button[data-pomo-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mode = btn.dataset.pomoMode;
        if (!POMO_PRESETS[mode]) return;
        pomo.mode = mode;
        pomo.running = false;
        pomo.completed = false;
        if (pomo.timerId) { clearInterval(pomo.timerId); pomo.timerId = null; }
        pomo.totalMs = POMO_PRESETS[mode].minutes * 60 * 1000;
        pomo.remainingMs = pomo.totalMs;
        bodyEl.querySelectorAll('button[data-pomo-mode]').forEach(function (b) {
          b.classList.toggle('pt-active', b.dataset.pomoMode === mode);
        });
        pomoUpdateDom();
      });
    });

    bodyEl.querySelector('#pt-pomo-toggle').addEventListener('click', function () {
      if (pomo.running) {
        pomo.remainingMs = pomoCurrentRemaining();
        pomo.running = false;
        if (pomo.timerId) { clearInterval(pomo.timerId); pomo.timerId = null; }
        pomoUpdateDom();
      } else {
        if (pomo.remainingMs <= 0) {
          pomo.remainingMs = pomo.totalMs;
        }
        pomo.completed = false;
        pomo.endTime = Date.now() + pomo.remainingMs;
        pomo.running = true;
        pomoUpdateDom();
        pomoStartInterval();
      }
    });

    bodyEl.querySelector('#pt-pomo-reset').addEventListener('click', function () {
      pomo.running = false;
      pomo.completed = false;
      if (pomo.timerId) { clearInterval(pomo.timerId); pomo.timerId = null; }
      pomo.totalMs = POMO_PRESETS[pomo.mode].minutes * 60 * 1000;
      pomo.remainingMs = pomo.totalMs;
      pomoUpdateDom();
    });

    pomoUpdateDom();
    if (pomo.running) pomoStartInterval();
  }

  /* ========================================================================
     7. CONVERTER (Birim Çevirici)
     ======================================================================== */
  const CONV_DEFS = {
    length: {
      label: 'Uzunluk',
      defaultFrom: 'm',
      defaultTo: 'km',
      units: {
        m:    { name: 'Metre (m)', factor: 1 },
        km:   { name: 'Kilometre (km)', factor: 1000 },
        cm:   { name: 'Santimetre (cm)', factor: 0.01 },
        mm:   { name: 'Milimetre (mm)', factor: 0.001 },
        'inç': { name: 'İnç (inç)', factor: 0.0254 },
        ft:   { name: 'Fit (ft)', factor: 0.3048 }
      }
    },
    weight: {
      label: 'Ağırlık',
      defaultFrom: 'kg',
      defaultTo: 'g',
      units: {
        kg: { name: 'Kilogram (kg)', factor: 1 },
        g:  { name: 'Gram (g)', factor: 0.001 },
        lb: { name: 'Pound (lb)', factor: 0.45359237 },
        oz: { name: 'Ons (oz)', factor: 0.028349523125 }
      }
    },
    temp: {
      label: 'Sıcaklık',
      defaultFrom: '°C',
      defaultTo: '°F',
      units: {
        '°C': { name: 'Santigrat (°C)' },
        '°F': { name: 'Fahrenhayt (°F)' },
        K:    { name: 'Kelvin (K)' }
      }
    },
    data: {
      label: 'Veri',
      defaultFrom: 'MB',
      defaultTo: 'GB',
      units: {
        KB: { name: 'Kilobayt (KB)', factor: 1024 },
        MB: { name: 'Megabayt (MB)', factor: 1024 * 1024 },
        GB: { name: 'Gigabayt (GB)', factor: 1024 * 1024 * 1024 },
        TB: { name: 'Terabayt (TB)', factor: 1024 * 1024 * 1024 * 1024 }
      }
    }
  };

  function convConvert(category, val, fromUnit, toUnit) {
    if (isNaN(val)) return NaN;
    if (fromUnit === toUnit) return val;
    if (category === 'temp') {
      let c = val;
      if (fromUnit === '°F') c = (val - 32) * 5 / 9;
      else if (fromUnit === 'K') c = val - 273.15;
      if (toUnit === '°C') return c;
      if (toUnit === '°F') return c * 9 / 5 + 32;
      if (toUnit === 'K') return c + 273.15;
      return c;
    }
    const units = CONV_DEFS[category].units;
    const base = val * units[fromUnit].factor;
    return base / units[toUnit].factor;
  }

  function convFormatNumber(n) {
    if (!isFinite(n)) return '—';
    const abs = Math.abs(n);
    if (abs === 0) return '0';
    if (abs >= 1e12 || (abs > 0 && abs < 1e-6)) {
      return Number(n.toPrecision(6)).toString();
    }
    const rounded = Math.round(n * 1e6) / 1e6;
    return String(rounded);
  }

  function renderConverter() {
    const def = CONV_DEFS[conv.category] || CONV_DEFS.length;
    if (!def.units[conv.from]) conv.from = def.defaultFrom;
    if (!def.units[conv.to]) conv.to = def.defaultTo;

    const tabsHtml = Object.keys(CONV_DEFS).map(function (catKey) {
      return '<button type="button" class="pt-conv-tab' + (conv.category === catKey ? ' pt-active' : '') + '" data-conv-cat="' + catKey + '">' + esc(CONV_DEFS[catKey].label) + '</button>';
    }).join('');

    const unitKeys = Object.keys(def.units);
    const buildOptions = function (selected) {
      return unitKeys.map(function (u) {
        return '<option value="' + esc(u) + '"' + (u === selected ? ' selected' : '') + '>' + esc(def.units[u].name) + '</option>';
      }).join('');
    };

    bodyEl.innerHTML =
      '<div class="pt-conv-tabs">' + tabsHtml + '</div>' +
      '<div class="pt-conv-box">' +
        '<div class="pt-conv-field">' +
          '<label class="pt-conv-label" for="pt-conv-val">Değer</label>' +
          '<input type="number" step="any" class="pt-input pt-conv-input" id="pt-conv-val" value="' + esc(conv.value) + '" placeholder="Sayı girin..." />' +
        '</div>' +
        '<div class="pt-conv-row">' +
          '<div class="pt-conv-field">' +
            '<label class="pt-conv-label" for="pt-conv-from">Kaynak Birim</label>' +
            '<select class="pt-input pt-conv-select" id="pt-conv-from">' + buildOptions(conv.from) + '</select>' +
          '</div>' +
          '<button type="button" class="pt-btn pt-conv-swap" id="pt-conv-swap" title="Birimleri Değiştir">⇄</button>' +
          '<div class="pt-conv-field">' +
            '<label class="pt-conv-label" for="pt-conv-to">Hedef Birim</label>' +
            '<select class="pt-input pt-conv-select" id="pt-conv-to">' + buildOptions(conv.to) + '</select>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="pt-conv-result-card">' +
        '<div class="pt-conv-result-label">Sonuç</div>' +
        '<div class="pt-conv-result-val" id="pt-conv-result">—</div>' +
        '<div class="pt-conv-result-sub" id="pt-conv-formula"></div>' +
        '<button type="button" class="pt-btn pt-btn-xs pt-conv-copy" id="pt-conv-copy">Sonucu Kopyala</button>' +
      '</div>';

    const valInput = bodyEl.querySelector('#pt-conv-val');
    const fromSel = bodyEl.querySelector('#pt-conv-from');
    const toSel = bodyEl.querySelector('#pt-conv-to');
    const resEl = bodyEl.querySelector('#pt-conv-result');
    const formEl = bodyEl.querySelector('#pt-conv-formula');

    function updateConvResult() {
      conv.value = valInput.value;
      conv.from = fromSel.value;
      conv.to = toSel.value;
      const raw = parseFloat(String(conv.value).replace(',', '.'));
      if (conv.value === '' || isNaN(raw)) {
        resEl.textContent = '—';
        formEl.textContent = 'Çevirmek için bir sayı girin.';
        return;
      }
      const out = convConvert(conv.category, raw, conv.from, conv.to);
      const formatted = convFormatNumber(out);
      resEl.textContent = formatted + ' ' + conv.to;
      formEl.textContent = convFormatNumber(raw) + ' ' + conv.from + ' = ' + formatted + ' ' + conv.to;
    }

    bodyEl.querySelectorAll('button[data-conv-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextCat = btn.dataset.convCat;
        if (!CONV_DEFS[nextCat] || nextCat === conv.category) return;
        conv.category = nextCat;
        conv.from = CONV_DEFS[nextCat].defaultFrom;
        conv.to = CONV_DEFS[nextCat].defaultTo;
        renderConverter();
      });
    });

    valInput.addEventListener('input', updateConvResult);
    fromSel.addEventListener('change', updateConvResult);
    toSel.addEventListener('change', updateConvResult);

    bodyEl.querySelector('#pt-conv-swap').addEventListener('click', function () {
      const tmp = fromSel.value;
      fromSel.value = toSel.value;
      toSel.value = tmp;
      updateConvResult();
    });

    bodyEl.querySelector('#pt-conv-copy').addEventListener('click', function () {
      const text = resEl.textContent;
      if (!text || text === '—') { showToast('Kopyalanacak sonuç yok.'); return; }
      copyTextToClipboard(text, 'Sonuç panoya kopyalandı.');
    });

    updateConvResult();
  }

  /* ========================================================================
     8. PASSWORD GENERATOR (Şifre Üretici)
     ======================================================================== */
  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(function () { showToast(successMsg); })
        .catch(function () { fallbackCopy(text, successMsg); });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(successMsg); }
    catch (_) { showToast('Kopyalama başarısız.'); }
    document.body.removeChild(ta);
  }

  function randomInt(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / max) * max;
      let val = 0;
      do {
        window.crypto.getRandomValues(arr);
        val = arr[0];
      } while (val >= limit);
      return val % max;
    }
    return Math.floor(Math.random() * max);
  }

  function generatePassword() {
    const sets = [];
    if (pwd.upper)   sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (pwd.lower)   sets.push('abcdefghijklmnopqrstuvwxyz');
    if (pwd.digits)  sets.push('0123456789');
    if (pwd.symbols) sets.push('!@#$%^&*()-_=+[]{}|;:,.<>?');

    if (!sets.length) {
      pwd.lower = true;
      sets.push('abcdefghijklmnopqrstuvwxyz');
    }

    const pool = sets.join('');
    const chars = [];
    // Ensure at least one char from each selected set
    sets.forEach(function (s) {
      chars.push(s.charAt(randomInt(s.length)));
    });
    while (chars.length < pwd.length) {
      chars.push(pool.charAt(randomInt(pool.length)));
    }
    // Fisher-Yates shuffle
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      const tmp = chars[i];
      chars[i] = chars[j];
      chars[j] = tmp;
    }
    pwd.value = chars.join('');
    return pwd.value;
  }

  function calcPasswordStrength() {
    const types = (pwd.upper ? 1 : 0) + (pwd.lower ? 1 : 0) + (pwd.digits ? 1 : 0) + (pwd.symbols ? 1 : 0);
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (pwd.length >= 12) score += 1;
    if (pwd.length >= 16) score += 1;
    if (pwd.length >= 22) score += 1;
    score += types; // max 8

    if (score <= 3) return { label: 'Zayıf', pct: 25, cls: 'pt-str-weak' };
    if (score <= 5) return { label: 'Orta', pct: 55, cls: 'pt-str-mid' };
    if (score <= 6) return { label: 'Güçlü', pct: 80, cls: 'pt-str-strong' };
    return { label: 'Çok Güçlü', pct: 100, cls: 'pt-str-max' };
  }

  function renderPassword() {
    if (!pwd.value) generatePassword();

    bodyEl.innerHTML =
      '<div class="pt-pwd-display">' +
        '<div class="pt-pwd-value" id="pt-pwd-value"></div>' +
      '</div>' +
      '<div class="pt-pwd-strength">' +
        '<div class="pt-pwd-str-head">' +
          '<span>Güvenlik Seviyesi</span>' +
          '<strong id="pt-pwd-str-label">Güçlü</strong>' +
        '</div>' +
        '<div class="pt-pwd-str-track"><div class="pt-pwd-str-fill" id="pt-pwd-str-fill"></div></div>' +
      '</div>' +
      '<div class="pt-pwd-slider-box">' +
        '<div class="pt-pwd-slider-head">' +
          '<label for="pt-pwd-len">Uzunluk</label>' +
          '<strong id="pt-pwd-len-val">' + pwd.length + ' karakter</strong>' +
        '</div>' +
        '<input type="range" class="pt-pwd-range" id="pt-pwd-len" min="8" max="32" value="' + pwd.length + '" />' +
      '</div>' +
      '<div class="pt-pwd-checks">' +
        '<label class="pt-pwd-check"><input type="checkbox" id="pt-pwd-upper"' + (pwd.upper ? ' checked' : '') + ' /><span>Büyük Harf (A–Z)</span></label>' +
        '<label class="pt-pwd-check"><input type="checkbox" id="pt-pwd-lower"' + (pwd.lower ? ' checked' : '') + ' /><span>Küçük Harf (a–z)</span></label>' +
        '<label class="pt-pwd-check"><input type="checkbox" id="pt-pwd-digits"' + (pwd.digits ? ' checked' : '') + ' /><span>Rakam (0–9)</span></label>' +
        '<label class="pt-pwd-check"><input type="checkbox" id="pt-pwd-symbols"' + (pwd.symbols ? ' checked' : '') + ' /><span>Sembol (!@#$…)</span></label>' +
      '</div>' +
      '<div class="pt-pwd-actions">' +
        '<button type="button" class="pt-btn pt-btn-primary" id="pt-pwd-gen">Üret</button>' +
        '<button type="button" class="pt-btn pt-btn-success" id="pt-pwd-copy">Kopyala</button>' +
      '</div>';

    const valEl = bodyEl.querySelector('#pt-pwd-value');
    const strLabelEl = bodyEl.querySelector('#pt-pwd-str-label');
    const strFillEl = bodyEl.querySelector('#pt-pwd-str-fill');
    const lenSlider = bodyEl.querySelector('#pt-pwd-len');
    const lenValEl = bodyEl.querySelector('#pt-pwd-len-val');

    const cbUpper = bodyEl.querySelector('#pt-pwd-upper');
    const cbLower = bodyEl.querySelector('#pt-pwd-lower');
    const cbDigits = bodyEl.querySelector('#pt-pwd-digits');
    const cbSymbols = bodyEl.querySelector('#pt-pwd-symbols');

    function updatePwdUI(regen) {
      if (regen) generatePassword();
      valEl.textContent = pwd.value;
      lenValEl.textContent = pwd.length + ' karakter';
      const st = calcPasswordStrength();
      strLabelEl.textContent = st.label;
      strLabelEl.className = st.cls;
      strFillEl.style.width = st.pct + '%';
      strFillEl.className = 'pt-pwd-str-fill ' + st.cls;
    }

    function handleCheckChange(cb, key) {
      const activeCount = (cbUpper.checked ? 1 : 0) + (cbLower.checked ? 1 : 0) + (cbDigits.checked ? 1 : 0) + (cbSymbols.checked ? 1 : 0);
      if (activeCount === 0) {
        cb.checked = true;
        showToast('En az bir karakter türü seçili olmalıdır.');
        return;
      }
      pwd[key] = cb.checked;
      updatePwdUI(true);
    }

    lenSlider.addEventListener('input', function () {
      pwd.length = parseInt(lenSlider.value, 10) || 16;
      updatePwdUI(true);
    });
    cbUpper.addEventListener('change', function () { handleCheckChange(cbUpper, 'upper'); });
    cbLower.addEventListener('change', function () { handleCheckChange(cbLower, 'lower'); });
    cbDigits.addEventListener('change', function () { handleCheckChange(cbDigits, 'digits'); });
    cbSymbols.addEventListener('change', function () { handleCheckChange(cbSymbols, 'symbols'); });

    bodyEl.querySelector('#pt-pwd-gen').addEventListener('click', function () {
      updatePwdUI(true);
    });
    bodyEl.querySelector('#pt-pwd-copy').addEventListener('click', function () {
      if (!pwd.value) return;
      copyTextToClipboard(pwd.value, 'Şifre panoya kopyalandı.');
    });

    updatePwdUI(false);
  }

  /* ========================================================================
     9. DICE & COIN (Zar & Yazı-Tura)
     ======================================================================== */
  // 3x3 pip positions (0..8) for die faces 1..6
  const DIE_PIPS = {
    1: [4],
    2: [2, 6],
    3: [2, 4, 6],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
  };

  function buildDieFaceHtml(num) {
    const active = DIE_PIPS[num] || DIE_PIPS[6];
    let cells = '';
    for (let i = 0; i < 9; i++) {
      cells += '<span class="pt-die-pip' + (active.indexOf(i) !== -1 ? ' pt-on' : '') + '"></span>';
    }
    return '<div class="pt-die-face' + (dice.rolling ? ' pt-rolling' : '') + '" aria-label="Zar ' + num + '">' + cells + '</div>';
  }

  function buildCoinHtml(side) {
    return (
      '<div class="pt-coin-face' + (dice.rolling ? ' pt-rolling' : '') + (side === 'TURA' ? ' pt-coin-tura' : '') + '">' +
        '<span class="pt-coin-inner">' + esc(side) + '</span>' +
      '</div>'
    );
  }

  function renderDiceHistory() {
    const listEl = bodyEl.querySelector('#pt-dice-history');
    if (!listEl) return;
    if (!dice.history.length) {
      listEl.innerHTML = '<div class="pt-dice-empty">Henüz atış yapılmadı.</div>';
      return;
    }
    listEl.innerHTML = dice.history.map(function (item) {
      return (
        '<div class="pt-dice-hist-row">' +
          '<span class="pt-dice-hist-icon">' + item.icon + '</span>' +
          '<span class="pt-dice-hist-label">' + esc(item.label) + '</span>' +
          '<strong class="pt-dice-hist-val">' + esc(item.value) + '</strong>' +
        '</div>'
      );
    }).join('');
  }

  function updateDiceStage() {
    const stageEl = bodyEl.querySelector('#pt-dice-stage');
    const captionEl = bodyEl.querySelector('#pt-dice-caption');
    if (!stageEl || !captionEl) return;
    if (dice.mode === 'dice') {
      stageEl.innerHTML = buildDieFaceHtml(dice.dieValue);
      captionEl.textContent = dice.rolling ? 'Zar atılıyor...' : ('Zar Sonucu: ' + dice.dieValue);
    } else {
      stageEl.innerHTML = buildCoinHtml(dice.coinValue);
      captionEl.textContent = dice.rolling ? 'Para havada...' : ('Sonuç: ' + dice.coinValue);
    }
  }

  function renderDice() {
    bodyEl.innerHTML =
      '<div class="pt-dice-stage-box">' +
        '<div class="pt-dice-stage" id="pt-dice-stage"></div>' +
        '<div class="pt-dice-caption" id="pt-dice-caption"></div>' +
      '</div>' +
      '<div class="pt-dice-controls">' +
        '<button type="button" class="pt-btn pt-btn-primary" id="pt-roll-dice">🎲 Zar At</button>' +
        '<button type="button" class="pt-btn pt-btn-warning" id="pt-flip-coin">🪙 Yazı-Tura At</button>' +
      '</div>' +
      '<div class="pt-dice-hist-box">' +
        '<div class="pt-dice-hist-title">Son 5 Atış</div>' +
        '<div id="pt-dice-history"></div>' +
      '</div>';

    const rollBtn = bodyEl.querySelector('#pt-roll-dice');
    const flipBtn = bodyEl.querySelector('#pt-flip-coin');

    function pushHistory(entry) {
      dice.history.unshift(entry);
      if (dice.history.length > 5) dice.history.length = 5;
      renderDiceHistory();
    }

    rollBtn.addEventListener('click', function () {
      if (dice.rolling) return;
      dice.mode = 'dice';
      dice.rolling = true;
      updateDiceStage();
      dice.animTimer = setTimeout(function () {
        dice.animTimer = null;
        dice.rolling = false;
        dice.dieValue = randomInt(6) + 1;
        if (activeTool === 'dice') {
          updateDiceStage();
          pushHistory({ icon: '🎲', label: 'Zar', value: String(dice.dieValue) });
        }
      }, 240);
    });

    flipBtn.addEventListener('click', function () {
      if (dice.rolling) return;
      dice.mode = 'coin';
      dice.rolling = true;
      updateDiceStage();
      dice.animTimer = setTimeout(function () {
        dice.animTimer = null;
        dice.rolling = false;
        dice.coinValue = randomInt(2) === 0 ? 'YAZI' : 'TURA';
        if (activeTool === 'dice') {
          updateDiceStage();
          pushHistory({ icon: '🪙', label: 'Yazı-Tura', value: dice.coinValue });
        }
      }, 240);
    });

    updateDiceStage();
    renderDiceHistory();
  }

  /* ========================================================================
     10. WEATHER (Hava Durumu — Open-Meteo, 10 dk cache, offline fallback)
     ======================================================================== */
  function describeWmoCode(code) {
    const c = Number(code);
    if (c === 0) return { icon: '☀️', text: 'Açık & Güneşli' };
    if (c === 1) return { icon: '🌤️', text: 'Az Bulutlu' };
    if (c === 2) return { icon: '⛅', text: 'Parçalı Bulutlu' };
    if (c === 3) return { icon: '☁️', text: 'Çok Bulutlu' };
    if (c === 45 || c === 48) return { icon: '🌫️', text: 'Sisli' };
    if (c >= 51 && c <= 57) return { icon: '🌦️', text: 'Çiseleyen Yağmur' };
    if (c >= 61 && c <= 67) return { icon: '🌧️', text: 'Yağmurlu' };
    if (c >= 71 && c <= 77) return { icon: '❄️', text: 'Kar Yağışlı' };
    if (c >= 80 && c <= 82) return { icon: '🌦️', text: 'Sağanak Yağışlı' };
    if (c >= 85 && c <= 86) return { icon: '🌨️', text: 'Kar Sağanağı' };
    if (c >= 95) return { icon: '⛈️', text: 'Gök Gürültülü Fırtına' };
    return { icon: '🌤️', text: 'Parçalı Bulutlu' };
  }

  function getSelectedWeatherCity() {
    try {
      const saved = localStorage.getItem(WEATHER_CITY_KEY);
      if (saved && WEATHER_CITIES.some(function (c) { return c.id === saved; })) return saved;
    } catch (_) {}
    return 'istanbul';
  }

  function setSelectedWeatherCity(cityId) {
    try { localStorage.setItem(WEATHER_CITY_KEY, cityId); } catch (_) {}
  }

  function readWeatherCache() {
    try {
      const raw = localStorage.getItem(WEATHER_CACHE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function writeWeatherCache(cache) {
    try { localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(cache)); } catch (_) {}
  }

  async function fetchWeather(cityId, forceRefresh) {
    const city = WEATHER_CITIES.find(function (c) { return c.id === cityId; }) || WEATHER_CITIES[0];
    const cache = readWeatherCache();
    const cached = cache[city.id];
    const TEN_MIN = 10 * 60 * 1000;

    if (!forceRefresh && cached && cached.ts && (Date.now() - cached.ts) < TEN_MIN) {
      return Object.assign({}, cached, { fromCache: true });
    }

    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + city.lat +
      '&longitude=' + city.lon +
      '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m' +
      '&timezone=auto';

    try {
      const controller = new AbortController();
      const t = setTimeout(function () { controller.abort(); }, 6000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(t);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const cur = data && data.current;
      if (!cur) throw new Error('No current weather');
      const wmo = describeWmoCode(cur.weather_code);
      const result = {
        cityId: city.id,
        cityName: city.name,
        temp: Math.round(Number(cur.temperature_2m)),
        feelsLike: Math.round(Number(cur.apparent_temperature)),
        humidity: Math.round(Number(cur.relative_humidity_2m)),
        wind: Math.round(Number(cur.wind_speed_10m)),
        code: cur.weather_code,
        icon: wmo.icon,
        desc: wmo.text,
        ts: Date.now(),
        offline: false
      };
      cache[city.id] = result;
      writeWeatherCache(cache);
      return result;
    } catch (_) {
      if (cached) {
        return Object.assign({}, cached, { offline: true, fromCache: true });
      }
      return {
        cityId: city.id,
        cityName: city.name,
        temp: city.fallbackTemp,
        feelsLike: city.fallbackTemp - 1,
        humidity: 55,
        wind: 12,
        code: 2,
        icon: '⛅',
        desc: 'Çevrimdışı Tahmin',
        ts: Date.now(),
        offline: true
      };
    }
  }

  function renderWeather() {
    let selectedCity = getSelectedWeatherCity();

    bodyEl.innerHTML =
      '<div class="pt-wx-top">' +
        '<select id="pt-wx-city" class="pt-input pt-wx-select" aria-label="Şehir Seç">' +
          WEATHER_CITIES.map(function (c) {
            return '<option value="' + c.id + '"' + (c.id === selectedCity ? ' selected' : '') + '>📍 ' + esc(c.name) + '</option>';
          }).join('') +
        '</select>' +
        '<button type="button" class="pt-btn pt-btn-primary" id="pt-wx-refresh">🔄 Yenile</button>' +
      '</div>' +
      '<div id="pt-wx-card" class="pt-wx-card"><div class="pt-wx-loading">Hava durumu yükleniyor...</div></div>';

    const citySel = bodyEl.querySelector('#pt-wx-city');
    const refreshBtn = bodyEl.querySelector('#pt-wx-refresh');
    const cardEl = bodyEl.querySelector('#pt-wx-card');

    async function loadCity(cityId, force) {
      cardEl.innerHTML = '<div class="pt-wx-loading">🌤️ ' + esc((WEATHER_CITIES.find(function (c) { return c.id === cityId; }) || WEATHER_CITIES[0]).name) + ' verisi alınıyor...</div>';
      const w = await fetchWeather(cityId, force);
      if (activeTool !== 'weather') return;
      const updatedTime = new Date(w.ts).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      cardEl.innerHTML =
        '<div class="pt-wx-hero">' +
          '<div class="pt-wx-icon">' + w.icon + '</div>' +
          '<div class="pt-wx-main">' +
            '<div class="pt-wx-temp">' + w.temp + '°C</div>' +
            '<div class="pt-wx-desc">' + esc(w.desc) + '</div>' +
            '<div class="pt-wx-city">' + esc(w.cityName) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="pt-wx-stats">' +
          '<div class="pt-wx-stat"><span class="pt-wx-stat-label">Hissedilen</span><strong>' + w.feelsLike + '°C</strong></div>' +
          '<div class="pt-wx-stat"><span class="pt-wx-stat-label">Nem</span><strong>%' + w.humidity + '</strong></div>' +
          '<div class="pt-wx-stat"><span class="pt-wx-stat-label">Rüzgar</span><strong>' + w.wind + ' km/s</strong></div>' +
        '</div>' +
        '<div class="pt-wx-foot">' +
          '<span>' + (w.offline ? '⚠️ Çevrimdışı yedek veri' : (w.fromCache ? '⚡ Önbellekten (10 dk)' : '🟢 Canlı Open-Meteo')) + '</span>' +
          '<span>Güncelleme: ' + esc(updatedTime) + '</span>' +
        '</div>';
    }

    citySel.addEventListener('change', function () {
      selectedCity = citySel.value;
      setSelectedWeatherCity(selectedCity);
      loadCity(selectedCity, false);
      window.dispatchEvent(new CustomEvent('pt-weather-city-changed', { detail: selectedCity }));
    });
    refreshBtn.addEventListener('click', function () {
      loadCity(selectedCity, true);
    });

    loadCity(selectedCity, false);
  }

  /* ========================================================================
     11. TODO LIST (Yapılacaklar Listesi — localStorage)
     ======================================================================== */
  function getTodos() {
    try {
      const raw = localStorage.getItem(TODO_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveTodos(list) {
    try { localStorage.setItem(TODO_KEY, JSON.stringify(list)); } catch (_) {}
    window.dispatchEvent(new CustomEvent('pt-todos-changed'));
  }

  function renderTodo() {
    bodyEl.innerHTML =
      '<form class="pt-todo-form" id="pt-todo-form">' +
        '<input type="text" class="pt-input" id="pt-todo-input" placeholder="Yeni görev ekle..." maxlength="160" autocomplete="off" />' +
        '<button type="submit" class="pt-btn pt-btn-primary">Ekle</button>' +
      '</form>' +
      '<div class="pt-todo-meta">' +
        '<span id="pt-todo-summary">0 görev</span>' +
        '<button type="button" class="pt-btn pt-btn-xs pt-btn-danger" id="pt-todo-clear-done">Tamamlananları Sil</button>' +
      '</div>' +
      '<div class="pt-todo-list" id="pt-todo-list"></div>';

    const form = bodyEl.querySelector('#pt-todo-form');
    const input = bodyEl.querySelector('#pt-todo-input');
    const listEl = bodyEl.querySelector('#pt-todo-list');
    const summaryEl = bodyEl.querySelector('#pt-todo-summary');
    const clearBtn = bodyEl.querySelector('#pt-todo-clear-done');

    function drawList() {
      const items = getTodos();
      const doneCount = items.filter(function (it) { return it.done; }).length;
      summaryEl.textContent = items.length + ' görev • ' + doneCount + ' tamamlandı';
      clearBtn.disabled = doneCount === 0;

      if (!items.length) {
        listEl.innerHTML = '<div class="pt-todo-empty">Henüz görev yok. Yukarıdan ilk görevini ekle!</div>';
        return;
      }

      listEl.innerHTML = items.map(function (it) {
        return (
          '<div class="pt-todo-item' + (it.done ? ' pt-done' : '') + '" data-todo-id="' + esc(it.id) + '">' +
            '<label class="pt-todo-check">' +
              '<input type="checkbox"' + (it.done ? ' checked' : '') + ' />' +
              '<span class="pt-todo-text">' + esc(it.text) + '</span>' +
            '</label>' +
            '<button type="button" class="pt-todo-del" title="Sil" aria-label="Sil">✕</button>' +
          '</div>'
        );
      }).join('');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const txt = (input.value || '').trim();
      if (!txt) return;
      const items = getTodos();
      items.unshift({ id: 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), text: txt, done: false });
      saveTodos(items);
      input.value = '';
      drawList();
      input.focus();
    });

    listEl.addEventListener('change', function (e) {
      const row = e.target.closest('.pt-todo-item');
      if (!row) return;
      const id = row.dataset.todoId;
      const items = getTodos().map(function (it) {
        if (it.id === id) it.done = e.target.checked;
        return it;
      });
      saveTodos(items);
      drawList();
    });

    listEl.addEventListener('click', function (e) {
      const del = e.target.closest('.pt-todo-del');
      if (!del) return;
      const row = del.closest('.pt-todo-item');
      if (!row) return;
      const id = row.dataset.todoId;
      saveTodos(getTodos().filter(function (it) { return it.id !== id; }));
      drawList();
    });

    clearBtn.addEventListener('click', function () {
      const next = getTodos().filter(function (it) { return !it.done; });
      saveTodos(next);
      drawList();
      showToast('Tamamlanan görevler temizlendi.');
    });

    drawList();
    input.focus();
  }

  /* ========================================================================
     12. WORLD CLOCK (Dünya Saatleri — 5 Şehir Canlı)
     ======================================================================== */
  function formatWorldTime(tz, now, withSeconds) {
    try {
      const timeStr = new Intl.DateTimeFormat('tr-TR', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        second: withSeconds ? '2-digit' : undefined,
        hour12: false
      }).format(now);
      const dateStr = new Intl.DateTimeFormat('tr-TR', {
        timeZone: tz,
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      }).format(now);
      return { time: timeStr, date: dateStr };
    } catch (_) {
      return { time: '--:--', date: '' };
    }
  }

  function renderWorldClock() {
    bodyEl.innerHTML =
      '<div class="pt-wc-list" id="pt-wc-list">' +
        WORLD_CITIES.map(function (c) {
          return (
            '<div class="pt-wc-row" data-wc-tz="' + esc(c.tz) + '">' +
              '<div class="pt-wc-left">' +
                '<span class="pt-wc-flag">' + c.flag + '</span>' +
                '<div>' +
                  '<div class="pt-wc-city">' + esc(c.name) + '</div>' +
                  '<div class="pt-wc-date" data-wc-date>--</div>' +
                '</div>' +
              '</div>' +
              '<div class="pt-wc-time" data-wc-time>00:00:00</div>' +
            '</div>'
          );
        }).join('') +
      '</div>';

    function tickWorld() {
      if (activeTool !== 'worldclock') return;
      const now = new Date();
      bodyEl.querySelectorAll('.pt-wc-row').forEach(function (row) {
        const tz = row.dataset.wcTz;
        const fmt = formatWorldTime(tz, now, true);
        const tEl = row.querySelector('[data-wc-time]');
        const dEl = row.querySelector('[data-wc-date]');
        if (tEl) tEl.textContent = fmt.time;
        if (dEl) dEl.textContent = fmt.date;
      });
    }

    tickWorld();
    worldClockTimer = setInterval(tickWorld, 1000);
  }

  /* ========================================================================
     13. SYSTEM INFO (PC & Bağlantı Durumu)
     ======================================================================== */
  function readSysSnapshot() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
    const online = navigator.onLine;
    const netType = conn && conn.effectiveType ? conn.effectiveType.toUpperCase() : (online ? 'Aktif' : 'Yok');
    const downlink = conn && typeof conn.downlink === 'number' ? (conn.downlink + ' Mbps') : 'Bilinmiyor';
    const rtt = conn && typeof conn.rtt === 'number' ? (conn.rtt + ' ms') : '—';
    const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || 'Bilinmiyor';
    const cores = navigator.hardwareConcurrency ? (navigator.hardwareConcurrency + ' Çekirdek') : '—';
    const mem = navigator.deviceMemory ? (navigator.deviceMemory + ' GB RAM') : '—';
    const screenRes = window.screen.width + ' × ' + window.screen.height;
    const viewRes = window.innerWidth + ' × ' + window.innerHeight;
    const dpr = (window.devicePixelRatio || 1).toFixed(1) + 'x';
    const tz = (Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || '—';
    return {
      online: online,
      netType: netType,
      downlink: downlink,
      rtt: rtt,
      platform: plat,
      cores: cores,
      mem: mem,
      screenRes: screenRes,
      viewRes: viewRes,
      dpr: dpr,
      tz: tz
    };
  }

  function renderSysInfo() {
    const s = readSysSnapshot();
    bodyEl.innerHTML =
      '<div class="pt-sys-grid">' +
        '<div class="pt-sys-card">' +
          '<div class="pt-sys-label">🔋 Pil Durumu</div>' +
          '<div class="pt-sys-val" id="pt-sys-batt-val">Kontrol ediliyor...</div>' +
          '<div class="pt-sys-sub" id="pt-sys-batt-sub">Tarayıcı pil API</div>' +
        '</div>' +
        '<div class="pt-sys-card">' +
          '<div class="pt-sys-label">🌐 Bağlantı</div>' +
          '<div class="pt-sys-val" id="pt-sys-net-val">' + (s.online ? '🟢 Çevrimiçi' : '🔴 Çevrimdışı') + '</div>' +
          '<div class="pt-sys-sub" id="pt-sys-net-sub">' + esc(s.netType) + ' • ' + esc(s.downlink) + ' • RTT ' + esc(s.rtt) + '</div>' +
        '</div>' +
        '<div class="pt-sys-card">' +
          '<div class="pt-sys-label">🖥️ Ekran Çözünürlüğü</div>' +
          '<div class="pt-sys-val">' + esc(s.screenRes) + '</div>' +
          '<div class="pt-sys-sub">Pencere: ' + esc(s.viewRes) + ' (' + esc(s.dpr) + ')</div>' +
        '</div>' +
        '<div class="pt-sys-card">' +
          '<div class="pt-sys-label">💻 Platform &amp; Donanım</div>' +
          '<div class="pt-sys-val">' + esc(s.platform) + '</div>' +
          '<div class="pt-sys-sub">' + esc(s.cores) + ' • ' + esc(s.mem) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="pt-sys-foot">' +
        '<span>Saat Dilimi: <strong>' + esc(s.tz) + '</strong></span>' +
        '<button type="button" class="pt-btn pt-btn-xs pt-btn-primary" id="pt-sys-refresh">🔄 Yenile</button>' +
      '</div>';

    const battVal = bodyEl.querySelector('#pt-sys-batt-val');
    const battSub = bodyEl.querySelector('#pt-sys-batt-sub');
    const netVal = bodyEl.querySelector('#pt-sys-net-val');
    const netSub = bodyEl.querySelector('#pt-sys-net-sub');

    function updateNet() {
      const snap = readSysSnapshot();
      if (netVal) netVal.textContent = snap.online ? '🟢 Çevrimiçi' : '🔴 Çevrimdışı';
      if (netSub) netSub.textContent = snap.netType + ' • ' + snap.downlink + ' • RTT ' + snap.rtt;
    }

    window.addEventListener('online', updateNet);
    window.addEventListener('offline', updateNet);
    sysInfoCleanup = function () {
      window.removeEventListener('online', updateNet);
      window.removeEventListener('offline', updateNet);
    };

    if (navigator.getBattery) {
      navigator.getBattery().then(function (bat) {
        if (activeTool !== 'sysinfo') return;
        function drawBat() {
          const pct = Math.round(bat.level * 100);
          if (battVal) battVal.textContent = (bat.charging ? '⚡ ' : '🔋 ') + '%' + pct;
          if (battSub) battSub.textContent = bat.charging ? 'Şarj oluyor' : 'Pil ile çalışıyor';
        }
        drawBat();
      }).catch(function () {
        if (battVal) battVal.textContent = 'Desteklenmiyor';
        if (battSub) battSub.textContent = 'Masaüstü / gizlilik modu';
      });
    } else {
      battVal.textContent = 'Masaüstü / AC';
      battSub.textContent = 'Tarayıcı pil verisi sunmuyor';
    }

    bodyEl.querySelector('#pt-sys-refresh').addEventListener('click', function () {
      renderSysInfo();
      showToast('Sistem bilgileri güncellendi.');
    });
  }

  /* ========================================================================
     14. QUOTE OF THE DAY (Günün Sözü)
     ======================================================================== */
  function renderQuote() {
    function drawQuote() {
      const q = QUOTES[quoteIdx % QUOTES.length];
      bodyEl.innerHTML =
        '<div class="pt-quote-box">' +
          '<div class="pt-quote-mark">“</div>' +
          '<blockquote class="pt-quote-text">' + esc(q.text) + '</blockquote>' +
          '<div class="pt-quote-author">— ' + esc(q.author) + '</div>' +
          '<div class="pt-quote-idx">' + ((quoteIdx % QUOTES.length) + 1) + ' / ' + QUOTES.length + '</div>' +
        '</div>' +
        '<div class="pt-quote-actions">' +
          '<button type="button" class="pt-btn pt-btn-primary" id="pt-quote-next">✨ Sonraki Söz</button>' +
          '<button type="button" class="pt-btn pt-btn-success" id="pt-quote-copy">📋 Kopyala</button>' +
        '</div>';

      bodyEl.querySelector('#pt-quote-next').addEventListener('click', function () {
        quoteIdx = (quoteIdx + 1) % QUOTES.length;
        drawQuote();
      });
      bodyEl.querySelector('#pt-quote-copy').addEventListener('click', function () {
        copyTextToClipboard('"' + q.text + '" — ' + q.author, 'Söz panoya kopyalandı.');
      });
    }
    drawQuote();
  }

  /* ========================================================================
     15. ALL TOOLS LAUNCHER (Widget & Araç Galerisi — 14 Widget + Pin Toggle)
     ======================================================================== */
  function renderAllTools() {
    const customizer = window.PortalCustomizer;
    const isLoggedIn = Boolean(customizer && typeof customizer.getSession === 'function' && customizer.getSession());

    const cardsHtml = REGISTRY.map(function (tool) {
      const pinned = isLoggedIn && typeof customizer.isDockPinned === 'function' && customizer.isDockPinned(tool.id);
      const pinBtnHtml = isLoggedIn
        ? '<button type="button" class="pt-all-pin' + (pinned ? ' pt-pinned' : '') + '" data-pin-tool="' + esc(tool.id) + '">' +
            (pinned ? '✓ Çubukta' : '+ Çubuğa Ekle') +
          '</button>'
        : '';

      if (tool.isLink) {
        return (
          '<div class="pt-all-item">' +
            '<a class="pt-all-card" href="' + esc(tool.href) + '" target="_blank" rel="noopener" title="' + esc(tool.title) + '">' +
              '<span class="pt-all-icon">' + tool.icon + '</span>' +
              '<span class="pt-all-label">' + esc(tool.label) + '</span>' +
              '<span class="pt-all-sub">' + esc(tool.title) + '</span>' +
            '</a>' +
            pinBtnHtml +
          '</div>'
        );
      }
      return (
        '<div class="pt-all-item">' +
          '<button type="button" class="pt-all-card" data-launch-tool="' + esc(tool.id) + '" title="' + esc(tool.title) + '">' +
            '<span class="pt-all-icon">' + tool.icon + '</span>' +
            '<span class="pt-all-label">' + esc(tool.label) + '</span>' +
            '<span class="pt-all-sub">' + esc(tool.title) + '</span>' +
          '</button>' +
          pinBtnHtml +
        '</div>'
      );
    }).join('');

    const hintHtml = isLoggedIn
      ? '<div class="pt-all-hint">💡 Widget açmak için karta tıkla, sol çubuğa sabitlemek için <strong>+ Çubuğa Ekle</strong> butonunu kullan.</div>'
      : '<div class="pt-all-hint">💡 Sol araç çubuğuna sabitlemek ve ana ekrana widget eklemek için giriş yapın.</div>';

    bodyEl.innerHTML = hintHtml + '<div class="pt-all-grid">' + cardsHtml + '</div>';

    bodyEl.querySelectorAll('button[data-launch-tool]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.dataset.launchTool;
        if (id) open(id);
      });
    });

    bodyEl.querySelectorAll('a.pt-all-card').forEach(function (link) {
      link.addEventListener('click', function () {
        close();
      });
    });

    bodyEl.querySelectorAll('button[data-pin-tool]').forEach(function (pinBtn) {
      pinBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = pinBtn.dataset.pinTool;
        if (!id || !customizer || typeof customizer.toggleDockPin !== 'function') return;
        const nowPinned = customizer.toggleDockPin(id);
        pinBtn.classList.toggle('pt-pinned', nowPinned);
        pinBtn.textContent = nowPinned ? '✓ Çubukta' : '+ Çubuğa Ekle';
        showToast(nowPinned ? 'Sol araç çubuğuna eklendi.' : 'Sol araç çubuğundan çıkarıldı.');
      });
    });
  }

  window.PortalTools = {
    open: open,
    close: close,
    REGISTRY: REGISTRY,
    WEATHER_CITIES: WEATHER_CITIES,
    WORLD_CITIES: WORLD_CITIES,
    QUOTES: QUOTES,
    fetchWeather: fetchWeather,
    getSelectedWeatherCity: getSelectedWeatherCity,
    setSelectedWeatherCity: setSelectedWeatherCity,
    getTodos: getTodos,
    saveTodos: saveTodos,
    formatWorldTime: formatWorldTime,
    readSysSnapshot: readSysSnapshot
  };
})();
