/**
 * RPS Arena — Interactive Hands-On Tutorial (Ludo-King-inspired spotlight & practice)
 * and Profile & Avatar Studio (Country flag, category filters, 12 illustrated avatars + custom photo upload).
 */
(function () {
  'use strict';

  const PROFILE_KEYS = {
    avatar: 'rpsArena.playerAvatar',
    country: 'rpsArena.playerCountry',
    customPhoto: 'rpsArena.playerCustomAvatar',
  };

  const COUNTRIES = [
    { code: 'IN', flag: '🇮🇳', name: 'India' },
    { code: 'US', flag: '🇺🇸', name: 'United States' },
    { code: 'GB', flag: '🇬🇧', name: 'United Kingdom' },
    { code: 'CA', flag: '🇨🇦', name: 'Canada' },
    { code: 'AU', flag: '🇦🇺', name: 'Australia' },
    { code: 'AE', flag: '🇦🇪', name: 'United Arab Emirates' },
    { code: 'SG', flag: '🇸🇬', name: 'Singapore' },
    { code: 'DE', flag: '🇩🇪', name: 'Germany' },
    { code: 'FR', flag: '🇫🇷', name: 'France' },
    { code: 'JP', flag: '🇯🇵', name: 'Japan' },
    { code: 'KR', flag: '🇰🇷', name: 'South Korea' },
    { code: 'BR', flag: '🇧🇷', name: 'Brazil' },
    { code: 'MX', flag: '🇲🇽', name: 'Mexico' },
    { code: 'ID', flag: '🇮🇩', name: 'Indonesia' },
    { code: 'PH', flag: '🇵🇭', name: 'Philippines' },
    { code: 'NP', flag: '🇳🇵', name: 'Nepal' },
    { code: 'GL', flag: '🌍', name: 'Global Arena' },
  ];

  const AVATARS = [
    { id: 'av_01', src: 'assets/avatars/av_01.jpg', cat: 'male', label: 'Pro Striker' },
    { id: 'av_02', src: 'assets/avatars/av_02.jpg', cat: 'male', label: 'Shadow Ninja' },
    { id: 'av_03', src: 'assets/avatars/av_03.jpg', cat: 'male', label: 'Arena Captain' },
    { id: 'av_04', src: 'assets/avatars/av_04.jpg', cat: 'male', label: 'Street Ace' },
    { id: 'av_05', src: 'assets/avatars/av_05.jpg', cat: 'female', label: 'Ember Queen' },
    { id: 'av_06', src: 'assets/avatars/av_06.jpg', cat: 'female', label: 'Cyber Valkyrie' },
    { id: 'av_07', src: 'assets/avatars/av_07.jpg', cat: 'female', label: 'Neon Gamer' },
    { id: 'av_08', src: 'assets/avatars/av_08.jpg', cat: 'female', label: 'Vanguard' },
    { id: 'av_09', src: 'assets/avatars/av_09.jpg', cat: 'emblem', label: 'Thunder Blade' },
    { id: 'av_10', src: 'assets/avatars/av_10.jpg', cat: 'emblem', label: 'Royal Lion' },
    { id: 'av_11', src: 'assets/avatars/av_11.jpg', cat: 'emblem', label: 'Cyber Samurai' },
    { id: 'av_12', src: 'assets/avatars/av_12.jpg', cat: 'emblem', label: 'Arena Crown' },
  ];

  let activeCat = 'all';

  function getSavedCountry() {
    try {
      const code = localStorage.getItem(PROFILE_KEYS.country);
      const found = COUNTRIES.find((c) => c.code === code);
      if (found) return found;
    } catch (e) {}
    return COUNTRIES[0]; // Default India
  }

  function getSavedAvatarSrc() {
    try {
      const saved = localStorage.getItem(PROFILE_KEYS.avatar);
      if (saved === 'custom') {
        const custom = localStorage.getItem(PROFILE_KEYS.customPhoto);
        if (custom) return custom;
      }
      const found = AVATARS.find((a) => a.id === saved);
      if (found) return found.src;
    } catch (e) {}
    return AVATARS[0].src;
  }

  function getSavedAvatarId() {
    try {
      const saved = localStorage.getItem(PROFILE_KEYS.avatar);
      if (saved === 'custom' && localStorage.getItem(PROFILE_KEYS.customPhoto)) return 'custom';
      if (AVATARS.some((a) => a.id === saved)) return saved;
    } catch (e) {}
    return AVATARS[0].id;
  }

  /* ============================================================
     1. PROFILE & AVATAR STUDIO (LUDO-KING-INSPIRED)
     ============================================================ */
  function syncAvatarAcrossApp() {
    const src = getSavedAvatarSrc();
    const country = getSavedCountry();

    const previewImg = document.getElementById('profile-avatar-preview');
    if (previewImg) previewImg.src = src;

    const flagBadge = document.getElementById('profile-flag-badge');
    if (flagBadge) flagBadge.textContent = country.flag;

    const sidebarThumb = document.getElementById('sidebar-profile-avatar');
    if (sidebarThumb) sidebarThumb.src = src;

    const sidebarFlag = document.getElementById('sidebar-profile-flag');
    if (sidebarFlag) sidebarFlag.textContent = country.flag;
    if (typeof window.syncHomeHub === 'function') { try { window.syncHomeHub(); } catch (e) {} }

    const welcomeUser = document.getElementById('splash-welcome-user');
    if (welcomeUser && welcomeUser.textContent) {
      const base = welcomeUser.textContent.replace(/\s*[\u{1F1E6}-\u{1F1FF}]{2}\s*$/u, '').replace(/\s*🌍\s*$/u, '').trim();
      if (base) welcomeUser.textContent = `${base} ${country.flag}`;
    }
  }

  function renderAvatarGrid() {
    const grid = document.getElementById('profile-avatar-grid');
    if (!grid) return;

    const selectedId = getSavedAvatarId();
    const customData = (() => { try { return localStorage.getItem(PROFILE_KEYS.customPhoto); } catch (e) { return null; } })();
    grid.innerHTML = '';

    // Tile #1: Vibrant Green '+' Custom Photo Upload Tile
    const uploadBtn = document.createElement('button');
    uploadBtn.type = 'button';
    uploadBtn.className = 'avatar-tile avatar-upload-tile';
    uploadBtn.setAttribute('aria-label', 'Upload custom profile photo');
    uploadBtn.innerHTML = `
      <span class="avatar-plus-icon">+</span>
      <span class="avatar-upload-lbl">Photo</span>
    `;
    uploadBtn.addEventListener('click', () => {
      const fileInput = document.getElementById('profile-photo-upload');
      if (fileInput) fileInput.click();
    });
    grid.appendChild(uploadBtn);

    // If user uploaded a custom photo, show it as tile #2
    if (customData) {
      const customTile = document.createElement('button');
      customTile.type = 'button';
      customTile.className = 'avatar-tile' + (selectedId === 'custom' ? ' is-selected' : '');
      customTile.innerHTML = `
        <img src="${customData}" alt="Custom avatar" />
        ${selectedId === 'custom' ? '<span class="avatar-check">✓</span>' : ''}
      `;
      customTile.addEventListener('click', () => {
        try { localStorage.setItem(PROFILE_KEYS.avatar, 'custom'); } catch (e) {}
        renderAvatarGrid();
        syncAvatarAcrossApp();
        if (typeof window.playUiClickSound === 'function') window.playUiClickSound('primary');
      });
      grid.appendChild(customTile);
    }

    const filtered = activeCat === 'all' ? AVATARS : AVATARS.filter((a) => a.cat === activeCat);
    filtered.forEach((av) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = selectedId === av.id;
      btn.className = 'avatar-tile' + (isSelected ? ' is-selected' : '');
      btn.setAttribute('aria-label', `Select ${av.label} avatar`);
      btn.innerHTML = `
        <img src="${av.src}" alt="${av.label}" loading="lazy" />
        ${isSelected ? '<span class="avatar-check">✓</span>' : ''}
      `;
      btn.addEventListener('click', () => {
        try { localStorage.setItem(PROFILE_KEYS.avatar, av.id); } catch (e) {}
        renderAvatarGrid();
        syncAvatarAcrossApp();
        if (typeof window.playUiClickSound === 'function') window.playUiClickSound('primary');
      });
      grid.appendChild(btn);
    });
  }

  function paintAvatarCatTabs() {
    document.querySelectorAll('[data-avatar-cat]').forEach((btn) => {
      const active = btn.dataset.avatarCat === activeCat;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-active', active);
    });
  }

  function initProfileStudio() {
    const countrySel = document.getElementById('profile-country-select');
    if (countrySel) {
      countrySel.innerHTML = COUNTRIES.map((c) => `<option value="${c.code}">${c.flag}  ${c.name}</option>`).join('');
      countrySel.value = getSavedCountry().code;
      countrySel.addEventListener('change', () => {
        try { localStorage.setItem(PROFILE_KEYS.country, countrySel.value); } catch (e) {}
        syncAvatarAcrossApp();
      });
    }

    document.querySelectorAll('[data-avatar-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.avatarCat || 'all';
        paintAvatarCatTabs();
        renderAvatarGrid();
      });
    });

    const uploadInput = document.getElementById('profile-photo-upload');
    if (uploadInput) {
      uploadInput.addEventListener('change', (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const size = 180;
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            const minSide = Math.min(img.width, img.height);
            const sx = (img.width - minSide) / 2;
            const sy = (img.height - minSide) / 2;
            ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
            try {
              localStorage.setItem(PROFILE_KEYS.customPhoto, dataUrl);
              localStorage.setItem(PROFILE_KEYS.avatar, 'custom');
            } catch (e) {}
            renderAvatarGrid();
            syncAvatarAcrossApp();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
        uploadInput.value = '';
      });
    }

    paintAvatarCatTabs();
    renderAvatarGrid();
    syncAvatarAcrossApp();

    // Also refresh avatar & flag whenever profile modal opens
    const origOpen = window.openPlayerProfile;
    if (typeof origOpen === 'function') {
      window.openPlayerProfile = function () {
        if (typeof window.closeSettingsPanel === 'function') {
          try { window.closeSettingsPanel(); } catch (e) {}
        }
        origOpen.apply(this, arguments);
        renderAvatarGrid();
        syncAvatarAcrossApp();
      };
    }

    window.addEventListener('rps:profileUpdated', () => {
      setTimeout(syncAvatarAcrossApp, 30);
    });
  }

  /* ============================================================
     2. INTERACTIVE HANDS-ON TUTORIAL (LUDO-KING-STYLE)
     ============================================================ */
  const TUT_STEPS = [
    {
      id: 'objective',
      mode: 'info',
      badge: 'Step 1 of 5 · The Objective',
      title: 'Outsmart the AI & Claim Victory',
      body: 'Rock crushes Scissors, Paper covers Rock, and Scissors cuts Paper. Win the Best-of-3 or Best-of-5 match to level up your Arena rank!',
      oppEmoji: '👑',
      oppLabel: 'Maya · Ready',
      clashText: '✊ > ✌️   ·   ✋ > ✊   ·   ✌️ > ✋',
      targetMove: null,
      btnText: 'Next',
    },
    {
      id: 'try-rock',
      mode: 'action',
      badge: 'Step 2 of 5 · Hands-On Practice',
      title: 'Now Let’s Win Your First Round!',
      body: 'Maya is about to throw Scissors ✌️. Tap Rock below to crush it!',
      oppEmoji: '✌️',
      oppLabel: 'Maya throws Scissors!',
      clashText: 'Tap ✊ Rock below to counter!',
      targetMove: 'rock',
      winBanner: '💥 CRUSHED! YOU WIN (+1)',
      hintLabel: 'Tap here to throw Rock',
    },
    {
      id: 'try-paper',
      mode: 'action',
      badge: 'Step 3 of 5 · Counter & Streak',
      title: 'Build Your Winning Streak!',
      body: 'Maya switched to Rock ✊! Tap Paper to wrap it and trigger a 2× Streak!',
      oppEmoji: '✊',
      oppLabel: 'Maya throws Rock!',
      clashText: 'Tap ✋ Paper to counter Rock!',
      targetMove: 'paper',
      winBanner: '🔥 STREAK ×2! COUNTER WIN!',
      hintLabel: 'Tap here to throw Paper',
    },
    {
      id: 'camera-auto',
      mode: 'info',
      badge: 'Step 4 of 5 · Play Your Way',
      title: 'Manual Buttons or Real Hand Camera',
      body: 'Tap moves anytime without a camera—or enable Live Hand Tracking & Auto-Play to throw Rock, Paper, or Scissors with your real hand!',
      oppEmoji: '📷',
      oppLabel: 'Optional Live AI Tracking',
      clashText: '🎮 Tap Play   ·   📷 Hand AI   ·   ⚡ Auto Mode',
      targetMove: null,
      highlightModeBar: true,
      btnText: 'Next',
    },
    {
      id: 'ready',
      mode: 'finish',
      badge: 'Step 5 of 5 · Good Job!',
      title: 'Good Job! You’re Arena Ready',
      body: 'Customize your Profile Avatar & Country Flag, pick your Sound & Click FX in the Studio, and challenge Maya or Kai!',
      oppEmoji: '🏆',
      oppLabel: 'Championship Unlocked',
      clashText: '🎉 Tutorial Complete · +100% Ready!',
      targetMove: null,
      btnText: 'Start Playing ▶',
    },
  ];

  let tutIndex = 0;
  let tutScore = 0;
  let tutLocked = false;

  function renderTutStep() {
    const step = TUT_STEPS[tutIndex];
    if (!step) return;
    tutLocked = false;

    const badgeEl = document.getElementById('itut-badge');
    const titleEl = document.getElementById('itut-title');
    const bodyEl = document.getElementById('itut-body');
    const oppEmojiEl = document.getElementById('itut-opp-emoji');
    const oppLblEl = document.getElementById('itut-opp-label');
    const clashEl = document.getElementById('itut-clash-banner');
    const scoreEl = document.getElementById('itut-score-you');
    const nextBtn = document.getElementById('itut-next-btn');
    const modeBar = document.getElementById('itut-mode-pills');
    const dotsWrap = document.getElementById('itut-dots');

    if (badgeEl) badgeEl.textContent = step.badge;
    if (titleEl) titleEl.textContent = step.title;
    if (bodyEl) bodyEl.textContent = step.body;
    if (oppEmojiEl) oppEmojiEl.textContent = step.oppEmoji;
    if (oppLblEl) oppLblEl.textContent = step.oppLabel;
    if (clashEl) {
      clashEl.textContent = step.clashText;
      clashEl.classList.remove('is-win');
    }
    if (scoreEl) scoreEl.textContent = String(tutScore);
    if (modeBar) modeBar.classList.toggle('is-spotlight', !!step.highlightModeBar);

    if (dotsWrap) {
      dotsWrap.innerHTML = TUT_STEPS.map((_, i) =>
        `<span class="itut-dot${i === tutIndex ? ' active' : (i < tutIndex ? ' done' : '')}"></span>`
      ).join('');
    }

    // Highlight only the required move button on hands-on steps
    document.querySelectorAll('.itut-move-btn').forEach((btn) => {
      const move = btn.dataset.tutMove;
      const isTarget = step.mode === 'action' && move === step.targetMove;
      const isDimmed = step.mode === 'action' && move !== step.targetMove;
      btn.classList.toggle('is-target', isTarget);
      btn.classList.toggle('is-dimmed', isDimmed);
      btn.disabled = step.mode !== 'action' || !isTarget;

      const hand = btn.querySelector('.itut-hand-pointer');
      if (hand) hand.style.display = isTarget ? 'flex' : 'none';
    });

    if (nextBtn) {
      if (step.mode === 'action') {
        nextBtn.style.display = 'none';
      } else {
        nextBtn.style.display = 'inline-flex';
        nextBtn.textContent = step.btnText || 'Next';
      }
    }
  }

  function handleTutMoveClick(move) {
    if (tutLocked) return;
    const step = TUT_STEPS[tutIndex];
    if (!step || step.mode !== 'action' || move !== step.targetMove) return;

    tutLocked = true;
    tutScore += 1;

    const scoreEl = document.getElementById('itut-score-you');
    const clashEl = document.getElementById('itut-clash-banner');
    if (scoreEl) scoreEl.textContent = String(tutScore);
    if (clashEl) {
      clashEl.textContent = step.winBanner;
      clashEl.classList.add('is-win');
    }

    if (typeof window.playUiClickSound === 'function') window.playUiClickSound('primary');

    setTimeout(() => {
      if (tutIndex < TUT_STEPS.length - 1) {
        tutIndex += 1;
        renderTutStep();
      }
    }, 1050);
  }

  function openInteractiveTutorial() {
    const overlay = document.getElementById('interactive-tutorial-modal');
    if (!overlay) return;
    tutIndex = 0;
    tutScore = 0;
    tutLocked = false;
    overlay.classList.remove('hidden');
    renderTutStep();
  }

  function closeInteractiveTutorial(enterArena = false) {
    const overlay = document.getElementById('interactive-tutorial-modal');
    if (overlay) overlay.classList.add('hidden');
    const hub = document.getElementById('arena-home-hub');
    const hubVisible = hub && !hub.classList.contains('hidden');
    if (hubVisible) {
      if (typeof window.setHubNavActive === 'function') window.setHubNavActive('home');
      return;
    }
    if (enterArena && typeof window.enterArenaFromSplash === 'function') {
      window.enterArenaFromSplash();
    }
  }

  function advanceInteractiveTutorial() {
    const step = TUT_STEPS[tutIndex];
    if (!step) return;
    if (step.mode === 'finish') {
      closeInteractiveTutorial(true);
      return;
    }
    if (tutIndex < TUT_STEPS.length - 1) {
      tutIndex += 1;
      renderTutStep();
    }
  }

  function wireInteractiveTutorial() {
    document.querySelectorAll('.itut-move-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleTutMoveClick(btn.dataset.tutMove));
    });
    const nextBtn = document.getElementById('itut-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', advanceInteractiveTutorial);

    const skipBtn = document.getElementById('itut-skip-btn');
    if (skipBtn) skipBtn.addEventListener('click', () => closeInteractiveTutorial(false));

    // Override legacy welcome tutorial hooks seamlessly
    window.openWelcomeTutorial = openInteractiveTutorial;
    window.closeWelcomeTutorial = () => closeInteractiveTutorial(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initProfileStudio();
      wireInteractiveTutorial();
    });
  } else {
    initProfileStudio();
    wireInteractiveTutorial();
  }
})();
