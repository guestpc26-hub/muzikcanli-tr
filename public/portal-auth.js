/* ==========================================================================
   Unified Cross-App SSO Auth Module (Portal + MüzikCanlı + Kitabım + Ağ İzleyici)
   Exposes window.PortalAuth = {
     init(), getUser(), getToken(), openModal(tab), logout(),
     syncSession(token, user), onChange(fn)
   }
   ========================================================================== */
(function () {
  'use strict';

  const TOKEN_KEY = 'platform_token';
  const UNIFIED_USER_KEY = 'unified_user_v1';
  const KITABIM_USER_KEY = 'kitabim_burada_user_v1';

  let currentUser = null;
  let currentToken = '';
  let listeners = [];
  let initialized = false;
  let modalEl = null;
  let activeTab = 'login';
  let authConfigPromise = null;
  let googleClientId = '';
  let gsiScriptPromise = null;

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch (_) {}
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (_) {}
  }

  function readStoredUser() {
    const raw = safeGet(UNIFIED_USER_KEY);
    if (raw) {
      try {
        const u = JSON.parse(raw);
        if (u && typeof u === 'object' && (u.id || u.username || u.email)) return u;
      } catch (_) {}
    }
    return null;
  }

  function notifyChange() {
    const detail = { user: currentUser ? Object.assign({}, currentUser) : null, token: currentToken };
    renderAllSlots();
    listeners.forEach(function (fn) {
      try { fn(detail.user, detail.token); } catch (_) {}
    });
    try {
      window.dispatchEvent(new CustomEvent('portal-auth-changed', { detail: detail }));
    } catch (_) {}
  }

  function syncSession(token, user) {
    if (!token || !user) return;
    currentToken = String(token);
    currentUser = Object.assign({}, user);

    safeSet(TOKEN_KEY, currentToken);
    safeSet(UNIFIED_USER_KEY, JSON.stringify(currentUser));

    var existingKitabim = null;
    try {
      var rawKb = safeGet(KITABIM_USER_KEY);
      if (rawKb) {
        var parsedKb = JSON.parse(rawKb);
        if (parsedKb && typeof parsedKb === 'object' &&
            (String(parsedKb.id || '') === String(currentUser.id) ||
             (parsedKb.username && parsedKb.username === currentUser.username))) {
          existingKitabim = parsedKb;
        }
      }
    } catch (_) {}

    var nowIso = new Date().toISOString();
    var resolvedFullName = String(
      currentUser.full_name || currentUser.display_name || currentUser.username || currentUser.email || 'Üye'
    ).trim() || 'Üye';
    var resolvedUsername = String(
      currentUser.username || currentUser.display_name || 'uye'
    ).trim() || 'uye';

    var kitabimProfile = Object.assign({
      birthDate: '2000-01-01',
      gender: currentUser.gender || 'Belirtmek istemiyorum',
      ageGroup: '18+',
      adult18Unlocked: false,
      allowTurkishSlang: false,
      allowForeignGenres: false,
      enableForeignContent: false,
      favoriteGenres: ['Roman - Aşk', 'Roman - Fantastik', 'Teknoloji ve Yazılım'],
      booksPerMonth: '2-4 kitap',
      musicGenres: ['Türkçe Pop'],
      bedtime: '23:30',
      freeTimeStart: '19:00',
      freeTimeEnd: '22:30',
      preferredMode: 'ikisi',
      registeredAt: currentUser.created_at || nowIso,
      emailSentStatus: 'sent',
      emailLastAttemptAt: nowIso
    }, existingKitabim || {}, {
      id: String(currentUser.id),
      username: resolvedUsername,
      fullName: (existingKitabim && typeof existingKitabim.fullName === 'string' && existingKitabim.fullName.trim())
        ? existingKitabim.fullName.trim()
        : resolvedFullName,
      name: resolvedFullName,
      displayName: resolvedFullName,
      email: currentUser.email || (existingKitabim && existingKitabim.email) || '',
      avatarUrl: currentUser.avatar_url || (existingKitabim && existingKitabim.avatarUrl) || '',
      syncedFrom: 'muzikcanli_sso'
    });
    if (!Array.isArray(kitabimProfile.favoriteGenres) || kitabimProfile.favoriteGenres.length === 0) {
      kitabimProfile.favoriteGenres = ['Roman - Aşk', 'Roman - Fantastik', 'Teknoloji ve Yazılım'];
    }
    if (!Array.isArray(kitabimProfile.musicGenres)) {
      kitabimProfile.musicGenres = ['Türkçe Pop'];
    }

    safeSet('kitabim_burada_db_reset_admin_only_v1', 'done');
    safeSet(KITABIM_USER_KEY, JSON.stringify(kitabimProfile));

    notifyChange();
  }

  function logout() {
    currentToken = '';
    currentUser = null;
    safeRemove(TOKEN_KEY);
    safeRemove(UNIFIED_USER_KEY);
    safeRemove(KITABIM_USER_KEY);
    notifyChange();
  }

  function getUser() {
    return currentUser ? Object.assign({}, currentUser) : null;
  }

  function getToken() {
    return currentToken || safeGet(TOKEN_KEY) || '';
  }

  function onChange(fn) {
    if (typeof fn !== 'function') return function () {};
    listeners.push(fn);
    return function unsubscribe() {
      listeners = listeners.filter(function (f) { return f !== fn; });
    };
  }

  /* ==================== SLOT RENDERING ==================== */
  function renderSlot(slot) {
    if (!slot) return;
    if (currentUser) {
      const handle = currentUser.username || currentUser.display_name || currentUser.email || 'Üye';
      const initial = String(handle).charAt(0).toUpperCase();
      const avatarHtml = currentUser.avatar_url
        ? '<img class="pa-user-avatar" src="' + esc(currentUser.avatar_url) + '" alt="" />'
        : '<span class="pa-user-avatar" aria-hidden="true">' + esc(initial) + '</span>';

      slot.innerHTML =
        '<span class="pa-user-chip" title="' + esc(currentUser.email || handle) + '">' +
          avatarHtml +
          '<span class="pa-user-handle">@' + esc(handle) + '</span>' +
        '</span>' +
        '<button type="button" class="pa-logout-btn" data-pa-logout="1" title="Oturumu Kapat">Çıkış</button>';

      const logoutBtn = slot.querySelector('[data-pa-logout]');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
          logout();
        });
      }
    } else {
      slot.innerHTML =
        '<button type="button" class="pa-login-btn" data-pa-open="login">' +
          '<span aria-hidden="true">👤</span>' +
          '<span>Giriş / Kayıt</span>' +
        '</button>';

      const openBtn = slot.querySelector('[data-pa-open]');
      if (openBtn) {
        openBtn.addEventListener('click', function () {
          openModal('login');
        });
      }
    }
  }

  function renderAllSlots() {
    const slots = document.querySelectorAll('[data-portal-auth-slot], #portal-auth-slot');
    const seen = [];
    slots.forEach(function (el) {
      if (seen.indexOf(el) < 0) {
        seen.push(el);
        renderSlot(el);
      }
    });
  }

  /* ==================== GOOGLE SIGN-IN ==================== */
  function fetchAuthConfig() {
    if (!authConfigPromise) {
      authConfigPromise = fetch('/api/auth/config')
        .then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (cfg) {
          googleClientId = String((cfg && cfg.googleClientId) || '').trim();
          return cfg || {};
        })
        .catch(function () {
          googleClientId = '';
          return {};
        });
    }
    return authConfigPromise;
  }

  function loadGoogleGsiScript() {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      return Promise.resolve(true);
    }
    if (!gsiScriptPromise) {
      gsiScriptPromise = new Promise(function (resolve) {
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.defer = true;
        s.onload = function () { resolve(true); };
        s.onerror = function () { resolve(false); };
        document.head.appendChild(s);
      });
    }
    return gsiScriptPromise;
  }

  function handleGoogleCredential(response) {
    const credential = response && response.credential;
    if (!credential) {
      setModalMessage('Google kimlik bilgisi alınamadı. Lütfen tekrar deneyin.', 'error');
      return;
    }
    setModalMessage('Google ile oturum açılıyor...', 'info');
    fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential: credential })
    })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (data) {
          return { ok: r.ok, data: data };
        });
      })
      .then(function (res) {
        if (!res.ok || !res.data.token || !res.data.user) {
          setModalMessage((res.data && res.data.error) || 'Google ile giriş başarısız oldu.', 'error');
          return;
        }
        syncSession(res.data.token, res.data.user);
        closeModal();
      })
      .catch(function () {
        setModalMessage('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.', 'error');
      });
  }

  function renderGoogleSection() {
    if (!modalEl) return;
    const wrap = modalEl.querySelector('#pa-google-wrap');
    if (!wrap) return;

    const googleSvg =
      '<svg class="pa-google-icon" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"/>' +
        '<path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.45 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24z"/>' +
        '<path fill="#FBBC05" d="M5.25 14.27A7.2 7.2 0 0 1 4.88 12c0-.79.14-1.56.37-2.27V6.63H1.25A12 12 0 0 0 0 12c0 1.94.46 3.77 1.25 5.37l4-3.1z"/>' +
        '<path fill="#EA4335" d="M12 4.76c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.25 6.63l4 3.1C6.2 6.88 8.86 4.76 12 4.76z"/>' +
      '</svg>';

    fetchAuthConfig().then(function () {
      if (!modalEl) return;
      if (googleClientId) {
        wrap.innerHTML = '<div id="pa-google-gsi-btn"></div>';
        loadGoogleGsiScript().then(function (loaded) {
          const target = modalEl && modalEl.querySelector('#pa-google-gsi-btn');
          if (!loaded || !target || !(window.google && window.google.accounts && window.google.accounts.id)) {
            renderFallbackGoogleButton(wrap, googleSvg, true);
            return;
          }
          try {
            window.google.accounts.id.initialize({
              client_id: googleClientId,
              callback: handleGoogleCredential
            });
            window.google.accounts.id.renderButton(target, {
              theme: 'outline',
              size: 'large',
              text: 'continue_with',
              shape: 'pill',
              width: 340,
              locale: 'tr'
            });
          } catch (_) {
            renderFallbackGoogleButton(wrap, googleSvg, true);
          }
        });
      } else {
        renderFallbackGoogleButton(wrap, googleSvg, false);
      }
    });
  }

  function renderFallbackGoogleButton(wrap, googleSvg, scriptFailed) {
    wrap.innerHTML =
      '<button type="button" class="pa-google-btn" id="pa-google-fallback-btn">' +
        googleSvg +
        '<span>Google ile Devam Et</span>' +
      '</button>';

    const btn = wrap.querySelector('#pa-google-fallback-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        if (scriptFailed) {
          setModalMessage('Google oturum servisi yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.', 'error');
        } else {
          setModalMessage(
            'Google ile giriş henüz aktif değil; yukarıdan e-posta ve şifrenizle saniyeler içinde kayıt olup giriş yapabilirsiniz.',
            'info'
          );
          const emailInput = modalEl && modalEl.querySelector(
            activeTab === 'register' ? '#pa-reg-email' : '#pa-login-identifier'
          );
          if (emailInput) emailInput.focus();
        }
      });
    }
  }

  /* ==================== MODAL UI ==================== */
  function setModalMessage(text, type, action) {
    if (!modalEl) return;
    const el = modalEl.querySelector('#pa-modal-msg');
    if (!el) return;
    el.innerHTML = '';
    if (text) {
      const textSpan = document.createElement('span');
      textSpan.className = 'pa-msg-text';
      textSpan.textContent = text;
      el.appendChild(textSpan);
    }
    if (action && action.label && typeof action.onClick === 'function') {
      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'pa-inline-action-btn';
      actionBtn.textContent = action.label;
      actionBtn.addEventListener('click', action.onClick);
      el.appendChild(actionBtn);
    }
    el.className = 'pa-msg' + (text && type ? ' pa-' + type : '');
  }

  function setTab(tab) {
    activeTab = tab === 'register' ? 'register' : 'login';
    if (!modalEl) return;
    const loginTab = modalEl.querySelector('#pa-tab-login');
    const regTab = modalEl.querySelector('#pa-tab-register');
    const loginForm = modalEl.querySelector('#pa-login-form');
    const regForm = modalEl.querySelector('#pa-register-form');

    if (loginTab) loginTab.classList.toggle('pa-active', activeTab === 'login');
    if (regTab) regTab.classList.toggle('pa-active', activeTab === 'register');
    if (loginForm) loginForm.classList.toggle('pa-hidden', activeTab !== 'login');
    if (regForm) regForm.classList.toggle('pa-hidden', activeTab !== 'register');
    setModalMessage('', '');
  }

  function ensureModal() {
    if (modalEl) return;
    modalEl = document.createElement('div');
    modalEl.id = 'portal-auth-modal';
    modalEl.className = 'pa-modal-backdrop';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'pa-modal-title');
    modalEl.innerHTML =
      '<div class="pa-modal-card">' +
        '<button type="button" class="pa-modal-close" id="pa-modal-close" aria-label="Kapat">✕</button>' +
        '<div class="pa-modal-head">' +
          '<div class="pa-modal-badge" aria-hidden="true">🔐</div>' +
          '<h3 class="pa-modal-title" id="pa-modal-title">Tek Hesap ile Giriş</h3>' +
          '<p class="pa-modal-sub">MüzikCanlı TR, Kitabım Burada ve Ağ İzleyici arasında ortak oturum.</p>' +
        '</div>' +
        '<div class="pa-tabs">' +
          '<button type="button" class="pa-tab-btn pa-active" id="pa-tab-login">Giriş Yap</button>' +
          '<button type="button" class="pa-tab-btn" id="pa-tab-register">Kayıt Ol</button>' +
        '</div>' +
        '<form class="pa-form" id="pa-login-form">' +
          '<div class="pa-field">' +
            '<label for="pa-login-identifier">E-posta veya Kullanıcı Adı</label>' +
            '<input type="text" id="pa-login-identifier" autocomplete="username" placeholder="ornek@mail.com veya kullanici" required />' +
          '</div>' +
          '<div class="pa-field">' +
            '<div class="pa-field-head">' +
              '<label for="pa-login-password">Şifre</label>' +
              '<button type="button" class="pa-forgot-link" id="pa-forgot-btn">Şifremi Unuttum</button>' +
            '</div>' +
            '<input type="password" id="pa-login-password" autocomplete="current-password" placeholder="••••••••" required />' +
          '</div>' +
          '<button type="submit" class="pa-submit-btn" id="pa-login-submit">Giriş Yap</button>' +
        '</form>' +
        '<form class="pa-form pa-hidden" id="pa-register-form">' +
          '<div class="pa-field">' +
            '<label for="pa-reg-email">E-posta Adresi</label>' +
            '<input type="email" id="pa-reg-email" autocomplete="email" placeholder="adiniz@ornek.com" required />' +
          '</div>' +
          '<div class="pa-field">' +
            '<label for="pa-reg-password">Şifre</label>' +
            '<input type="password" id="pa-reg-password" autocomplete="new-password" minlength="4" placeholder="En az 4 karakter" required />' +
          '</div>' +
          '<div class="pa-field">' +
            '<label for="pa-reg-username">Kullanıcı Adı <span class="pa-optional">(isteğe bağlı)</span></label>' +
            '<input type="text" id="pa-reg-username" autocomplete="username" maxlength="24" placeholder="İsteğe bağlı (boş bırakılırsa e-postadan oluşturulur)" />' +
          '</div>' +
          '<button type="submit" class="pa-submit-btn" id="pa-reg-submit">Kayıt Ol ve Giriş Yap</button>' +
        '</form>' +
        '<div id="pa-modal-msg" class="pa-msg" role="status" aria-live="polite"></div>' +
        '<div class="pa-divider">veya</div>' +
        '<div class="pa-google-wrap" id="pa-google-wrap"></div>' +
        '<div class="pa-footer-note">Oturumunuz tüm platform uygulamalarında otomatik senkronize edilir.</div>' +
      '</div>';

    document.body.appendChild(modalEl);

    modalEl.querySelector('#pa-modal-close').addEventListener('click', closeModal);
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeModal();
    });
    modalEl.querySelector('#pa-tab-login').addEventListener('click', function () { setTab('login'); });
    modalEl.querySelector('#pa-tab-register').addEventListener('click', function () { setTab('register'); });

    modalEl.querySelector('#pa-forgot-btn').addEventListener('click', function () {
      const forgotBtn = modalEl.querySelector('#pa-forgot-btn');
      const identifierInput = modalEl.querySelector('#pa-login-identifier');
      const identifier = (identifierInput && identifierInput.value || '').trim();
      if (!identifier) {
        setModalMessage('Şifre sıfırlama için önce yukarıya kayıtlı e-posta adresinizi veya kullanıcı adınızı girin.', 'info');
        if (identifierInput) identifierInput.focus();
        return;
      }
      forgotBtn.disabled = true;
      setModalMessage('Şifre sıfırlama talebi gönderiliyor...', 'info');
      fetch('/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: identifier })
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (data) {
            return { ok: r.ok, data: data };
          });
        })
        .then(function (res) {
          if (!res.ok) {
            setModalMessage((res.data && res.data.error) || 'Şifre sıfırlama başarısız oldu.', 'error');
            return;
          }
          setModalMessage((res.data && res.data.message) || 'Yeni şifreniz e-posta adresinize gönderildi.', 'success');
        })
        .catch(function () {
          setModalMessage('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.', 'error');
        })
        .finally(function () {
          forgotBtn.disabled = false;
        });
    });

    modalEl.querySelector('#pa-login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const identifier = (modalEl.querySelector('#pa-login-identifier').value || '').trim();
      const password = modalEl.querySelector('#pa-login-password').value || '';
      const btn = modalEl.querySelector('#pa-login-submit');
      if (!identifier || !password) {
        setModalMessage('Lütfen kullanıcı adı/e-posta ve şifre girin.', 'error');
        return;
      }
      btn.disabled = true;
      setModalMessage('', '');
      fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier, password: password })
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (data) {
            return { ok: r.ok, status: r.status, data: data };
          });
        })
        .then(function (res) {
          if (!res.ok || !res.data.token || !res.data.user) {
            const errMsg = (res.data && res.data.error) || 'Giriş başarısız oldu.';
            const isNotFound = res.status === 401 && errMsg.indexOf('Üye kaydı bulunamadı') !== -1;
            const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(identifier);
            if (isNotFound && looksLikeEmail) {
              setModalMessage(errMsg, 'error', {
                label: 'Bu e-posta ile hemen kayıt ol →',
                onClick: function () {
                  setTab('register');
                  const regEmail = modalEl.querySelector('#pa-reg-email');
                  const regPass = modalEl.querySelector('#pa-reg-password');
                  const regSubmit = modalEl.querySelector('#pa-reg-submit');
                  if (regEmail) regEmail.value = identifier;
                  if (regPass) regPass.value = password;
                  setModalMessage('E-posta ve şifreniz dolduruldu. Hemen kayıt olabilirsiniz.', 'info');
                  if (regSubmit) regSubmit.focus();
                }
              });
            } else {
              setModalMessage(errMsg, 'error');
            }
            return;
          }
          syncSession(res.data.token, res.data.user);
          closeModal();
        })
        .catch(function () {
          setModalMessage('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.', 'error');
        })
        .finally(function () {
          btn.disabled = false;
        });
    });

    modalEl.querySelector('#pa-register-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const username = (modalEl.querySelector('#pa-reg-username').value || '').trim();
      const email = (modalEl.querySelector('#pa-reg-email').value || '').trim();
      const password = modalEl.querySelector('#pa-reg-password').value || '';
      const btn = modalEl.querySelector('#pa-reg-submit');
      if (!email) {
        setModalMessage('Lütfen geçerli bir e-posta adresi girin.', 'error');
        return;
      }
      if (password.length < 4) {
        setModalMessage('Şifre en az 4 karakter olmalıdır.', 'error');
        return;
      }
      btn.disabled = true;
      setModalMessage('', '');
      fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username,
          displayName: username,
          email: email,
          password: password
        })
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (data) {
            return { ok: r.ok, data: data };
          });
        })
        .then(function (res) {
          if (!res.ok || !res.data.token || !res.data.user) {
            setModalMessage((res.data && res.data.error) || 'Kayıt başarısız oldu.', 'error');
            return;
          }
          syncSession(res.data.token, res.data.user);
          closeModal();
        })
        .catch(function () {
          setModalMessage('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.', 'error');
        })
        .finally(function () {
          btn.disabled = false;
        });
    });
  }

  function openModal(tab) {
    ensureModal();
    setTab(tab || 'login');
    modalEl.classList.add('pa-open');
    renderGoogleSection();
    setTimeout(function () {
      const focusEl = modalEl && modalEl.querySelector(activeTab === 'register' ? '#pa-reg-email' : '#pa-login-identifier');
      if (focusEl) focusEl.focus();
    }, 30);
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('pa-open');
  }

  /* ==================== INIT & SESSION VERIFICATION ==================== */
  function verifyTokenWithServer() {
    const token = safeGet(TOKEN_KEY) || '';
    if (!token) {
      if (currentToken || currentUser) {
        currentToken = '';
        currentUser = null;
        notifyChange();
      } else {
        renderAllSlots();
      }
      return Promise.resolve(null);
    }

    currentToken = token;
    const cached = readStoredUser();
    if (cached && !currentUser) {
      currentUser = cached;
      renderAllSlots();
    }

    return fetch('/api/me', {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(function (r) {
        if (!r.ok) return null;
        return r.json();
      })
      .then(function (data) {
        const u = data && (data.user || data);
        if (!u || !u.id) {
          logout();
          return null;
        }
        syncSession(token, u);
        return u;
      })
      .catch(function () {
        renderAllSlots();
        return currentUser;
      });
  }

  function init() {
    if (initialized) {
      renderAllSlots();
      return;
    }
    initialized = true;

    currentToken = safeGet(TOKEN_KEY) || '';
    currentUser = currentToken ? readStoredUser() : null;
    renderAllSlots();

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalEl && modalEl.classList.contains('pa-open')) {
        closeModal();
      }
    });

    window.addEventListener('storage', function (e) {
      if (!e || !e.key || e.key === TOKEN_KEY || e.key === UNIFIED_USER_KEY) {
        verifyTokenWithServer();
      }
    });

    verifyTokenWithServer();
  }

  window.PortalAuth = {
    init: init,
    getUser: getUser,
    getToken: getToken,
    openModal: openModal,
    closeModal: closeModal,
    logout: logout,
    syncSession: syncSession,
    onChange: onChange
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
