/* ==========================================================================
   Portal Tools — Mini-Apps Module (muzikcanli-tr)
   Exposes window.PortalTools = { open(toolId), close() }
   Supported toolIds: 'calculator', 'calendar', 'notes', 'stopwatch', 'netwatch'
   ========================================================================== */
(function () {
  'use strict';

  const NOTES_KEY = 'pt_notes_v1';
  const NETWATCH_URL_KEY = 'pt_netwatch_url_v1';
  const DEFAULT_AGENT_URL = 'http://127.0.0.1:5050';

  const TR_MONTHS = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];
  const TR_WEEKDAYS_SHORT = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const TR_WEEKDAYS_LONG = [
    'Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'
  ];

  const TOOL_META = {
    calculator: { title: 'Hesap Makinesi', subtitle: 'Klavye destekli hızlı hesaplama', icon: '🧮', size: 'pt-size-sm' },
    calendar:   { title: 'Takvim', subtitle: 'Aylık takvim ve bugün görünümü', icon: '📅', size: 'pt-size-md' },
    notes:      { title: 'Not Defteri', subtitle: 'Tarayıcıda otomatik kaydedilir', icon: '📝', size: 'pt-size-lg' },
    stopwatch:  { title: 'Kronometre & Sayaç', subtitle: 'Milisaniye hassasiyetli tur ölçümü', icon: '⏱️', size: 'pt-size-md' },
    netwatch:   { title: 'Ağ İzleyici', subtitle: 'Cihaz Tespit & Kontrol (Ana Modem + Router)', icon: '📡', size: 'pt-size-xl' }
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

  window.PortalTools = {
    open: open,
    close: close
  };
})();
