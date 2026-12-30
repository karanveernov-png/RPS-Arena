/**
 * RPS Arena — Ludo-King-Inspired Home Hub (#arena-home-hub)
 * Appears right after entering your player name in "Join the Arena".
 * Features:
 *   - Separate Profile card (avatar + country flag + name + rank)
 *   - Separate Settings gear button & Sound Studio button
 *   - Distinct "With-Camera RPS" section (auto-enables live hand tracking)
 *   - Distinct "No-Camera Classic RPS" section (instant tap play)
 *   - Match format selector (BO3 / BO5 / Endless) & bottom navigation dock
 */
(function () {
  'use strict';

  function byId(id) { return document.getElementById(id); }

  const COUNTRY_FLAGS = {
    IN: '🇮🇳', US: '🇺🇸', GB: '🇬🇧', CA: '🇨🇦', AU: '🇦🇺', AE: '🇦🇪',
    SG: '🇸🇬', DE: '🇩🇪', FR: '🇫🇷', JP: '🇯🇵', KR: '🇰🇷', BR: '🇧🇷',
    MX: '🇲🇽', ID: '🇮🇩', PH: '🇵🇭', NP: '🇳🇵', GL: '🌍'
  };

  let selectedHubOpponent = 'maya';
  let hubEngineBooted = false;
  let overlaysPromoted = false;

  /**
   * Move #settings-backdrop and #settings-panel out of .app-layer (which caps
   * its whole subtree at z-index: 10) directly onto <body>, and enforce clean
   * root stacking above #arena-home-hub (z-index: 80).
   */
  function ensureOverlayStacking() {
    if (overlaysPromoted) return;
    overlaysPromoted = true;

    const backdrop = byId('settings-backdrop');
    const panel = byId('settings-panel');
    const soundModal = byId('sound-studio-modal');
    const profileModal = byId('player-profile-modal');

    if (backdrop && backdrop.parentNode !== document.body) {
      document.body.appendChild(backdrop);
    }
    if (panel && panel.parentNode !== document.body) {
      document.body.appendChild(panel);
    }

    if (backdrop) backdrop.style.zIndex = '120';
    if (panel) panel.style.zIndex = '130';
    if (soundModal) soundModal.style.zIndex = '140';
    if (profileModal) profileModal.style.zIndex = '150';
    const infoModal = byId('game-info-modal');
    const modelModal = byId('model-modal');
    const appToast = byId('app-toast');
    if (infoModal) infoModal.style.zIndex = '160';
    if (modelModal) modelModal.style.zIndex = '160';
    if (appToast) appToast.style.zIndex = '200';
  }

  function setHubNavActive(tabKey) {
    document.querySelectorAll('[data-hub-nav]').forEach((btn) => {
      const active = btn.dataset.hubNav === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });
  }

  function readProfileSnapshot() {
    let name = 'Player';
    let flag = '🇮🇳';
    let avatarSrc = 'assets/avatars/av_01.jpg';
    let xp = 0;
    let level = 1;
    let streak = 0;

    try {
      if (window.playerProfile && window.playerProfile.name) {
        name = window.playerProfile.name;
      } else {
        const raw = JSON.parse(
          localStorage.getItem('rpsArena.playerProfile.v1') ||
          localStorage.getItem('rpsArena.playerProfile') ||
          localStorage.getItem('rpsHybridArena.player') || '{}'
        );
        if (raw && raw.name) name = raw.name;
      }
    } catch (e) {}

    try {
      const input = byId('onboard-name');
      if (name === 'Player' && input && input.value.trim()) name = input.value.trim().slice(0, 24);
    } catch (e) {}

    try {
      const savedCountry = localStorage.getItem('rpsArena.playerCountry');
      if (savedCountry && COUNTRY_FLAGS[savedCountry]) flag = COUNTRY_FLAGS[savedCountry];
      const savedAvatar = localStorage.getItem('rpsArena.playerAvatar');
      if (savedAvatar === 'custom') {
        const custom = localStorage.getItem('rpsArena.playerCustomAvatar');
        if (custom) avatarSrc = custom;
      } else if (savedAvatar && /^av_\d{2}$/.test(savedAvatar)) {
        avatarSrc = `assets/avatars/${savedAvatar}.jpg`;
      }
    } catch (e) {}

    try {
      const flagEl = byId('profile-flag-badge');
      if (flagEl && flagEl.textContent.trim()) flag = flagEl.textContent.trim();
      const avEl = byId('profile-avatar-preview');
      if (avEl && avEl.getAttribute('src')) avatarSrc = avEl.getAttribute('src');
    } catch (e) {}

    try {
      if (window.RPSProgress && typeof window.RPSProgress.getSnapshot === 'function') {
        const s = window.RPSProgress.getSnapshot();
        xp = s.xp || 0;
        level = s.level || 1;
        streak = s.bestWinStreak || 0;
      } else {
        const prog = JSON.parse(localStorage.getItem('rpsArena.soloProgress.v1') || '{}');
        xp = prog.xp || 0;
        level = Math.max(1, Math.floor(xp / 250) + 1);
        streak = prog.bestWinStreak || 0;
      }
    } catch (e) {}

    return { name, flag, avatarSrc, xp, level, streak };
  }

  function syncHomeHub() {
    const snap = readProfileSnapshot();

    const nameEl = byId('hub-player-name');
    const avEl = byId('hub-player-avatar');
    const flagEl = byId('hub-player-flag');
    const lvlEl = byId('hub-player-level');
    const xpEl = byId('hub-xp-val');
    const streakEl = byId('hub-streak-val');

    if (nameEl) nameEl.textContent = snap.name;
    if (avEl && avEl.getAttribute('src') !== snap.avatarSrc) avEl.src = snap.avatarSrc;
    if (flagEl) flagEl.textContent = snap.flag;
    if (lvlEl) lvlEl.textContent = `LV ${snap.level}`;
    if (xpEl) xpEl.textContent = `${snap.xp}`;
    if (streakEl) streakEl.textContent = `${snap.streak}`;

    // Highlight selected opponent on hub pills
    document.querySelectorAll('[data-hub-opp]').forEach((btn) => {
      const active = btn.dataset.hubOpp === selectedHubOpponent;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Sync match format pills
    let curFmt = 3;
    try {
      const saved = parseInt(localStorage.getItem('rpsArena.matchFormat'), 10);
      if ([0, 3, 5].includes(saved)) curFmt = saved;
    } catch (e) {}
    document.querySelectorAll('[data-hub-fmt]').forEach((btn) => {
      const active = parseInt(btn.dataset.hubFmt, 10) === curFmt;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function openHomeHub() {
    ensureOverlayStacking();
    const hub = byId('arena-home-hub');
    if (!hub) return;
    byId('onboarding-overlay')?.classList.add('hidden');
    byId('splash-landing')?.classList.add('hidden');
    byId('onboard-coachmark')?.classList.add('hidden');
    byId('start-match-btn')?.classList.add('hidden');
    document.body.classList.remove('onboard-cta-visible', 'in-active-match');
    hub.classList.remove('hidden');
    setHubNavActive('home');
    syncHomeHub();
  }

  function closeHomeHub() {
    byId('arena-home-hub')?.classList.add('hidden');
  }

  function launchModeFromHub(useCamera) {
    closeHomeHub();
    const charId = selectedHubOpponent || 'maya';

    try {
      if (!hubEngineBooted && typeof window.initCharacterEngine === 'function') {
        hubEngineBooted = true;
        window.initCharacterEngine(charId);
      } else if (typeof window.selectCharacter === 'function') {
        window.selectCharacter(charId, false);
      }
    } catch (err) {
      console.error('Character engine launch error:', err);
    }

    // Enter active arena & unlock game controls cleanly
    document.body.classList.add('in-active-match');
    byId('onboarding-overlay')?.classList.add('hidden');
    byId('onboard-coachmark')?.classList.add('hidden');
    byId('start-match-btn')?.classList.add('hidden');
    byId('pose-preview-strip')?.classList.add('hidden');
    byId('char-quick-toggle')?.classList.add('hidden');
    byId('btn-back-to-setup')?.classList.remove('hidden');

    const lockEl = byId('game-controls-lock');
    if (lockEl) {
      lockEl.classList.remove('opacity-40', 'pointer-events-none', 'grayscale-[0.4]');
    }

    // Switch between With-Camera RPS and Classic No-Camera RPS cleanly
    if (typeof window.setPlayMode === 'function') {
      try { window.setPlayMode(useCamera ? 'camera' : 'manual', true); } catch (e) {}
    }
    byId('cam-panel')?.classList.toggle('hidden', !useCamera);
    byId('manual-rps-bar')?.classList.toggle('hidden', useCamera);

    if (useCamera) {
      setTimeout(() => {
        if (typeof window.enableCamera === 'function') {
          try { window.enableCamera(); } catch (e) {}
        }
      }, 220);
    } else {
      if (typeof window.disableCamera === 'function') {
        try { window.disableCamera(); } catch (e) {}
      }
    }

    // Friendly greeting line
    setTimeout(() => {
      if (typeof window.playFeaturedVoice === 'function') {
        try { window.playFeaturedVoice(); } catch (e) {}
      }
    }, 360);
  }


  function animateGestureThrow(btn, move) {
    if (btn) {
      btn.classList.remove('is-throwing');
      void btn.offsetWidth;
      btn.classList.add('is-throwing');
      clearTimeout(btn._throwAnimTimer);
      btn._throwAnimTimer = setTimeout(() => {
        btn.classList.remove('is-throwing');
      }, 440);
    }
    if (typeof window.handleThrow === 'function') {
      window.handleThrow(move);
    }
  }
  window.animateGestureThrow = animateGestureThrow;

  function wrapGlobalModalSync() {
    const wrap = (fnName, onOpenTab, syncOnClose) => {
      const orig = window[fnName];
      if (typeof orig !== 'function') return;
      window[fnName] = function () {
        ensureOverlayStacking();
        const res = orig.apply(this, arguments);
        if (onOpenTab) setHubNavActive(onOpenTab);
        if (syncOnClose) {
          setHubNavActive('home');
          syncHomeHub();
        }
        return res;
      };
    };

    wrap('openPlayerProfile', 'profile', false);
    wrap('closePlayerProfile', null, true);
    wrap('openSoundStudio', 'sound', false);
    wrap('closeSoundStudio', null, true);
    wrap('openSettingsPanel', 'settings', false);
    wrap('closeSettingsPanel', null, true);
    wrap('openWelcomeTutorial', 'guide', false);

    // Watch profile avatar/flag elements so picking a new avatar or country updates the hub live
    const avPreview = byId('profile-avatar-preview');
    const flagBadge = byId('profile-flag-badge');
    if (typeof MutationObserver === 'function') {
      const obs = new MutationObserver(() => syncHomeHub());
      if (avPreview) obs.observe(avPreview, { attributes: true, attributeFilter: ['src'] });
      if (flagBadge) obs.observe(flagBadge, { childList: true, characterData: true, subtree: true });
    }
  }

  function wireHomeHub() {
    ensureOverlayStacking();
    wrapGlobalModalSync();

    // Intercept Step-1 Continue button so writing name -> lands directly on the new Home Hub
    const continueBtn = byId('onboard-continue');
    if (continueBtn) {
      continueBtn.addEventListener('click', (ev) => {
        ev.stopImmediatePropagation();
        const nameInput = byId('onboard-name');
        const playerName = (nameInput && nameInput.value.trim().slice(0, 24)) || 'Player';
        if (typeof window.updatePlayerProfileName === 'function') {
          try { window.updatePlayerProfileName(playerName); } catch (e) {}
        }
        try {
          const prev = JSON.parse(localStorage.getItem('rpsArena.playerProfile') || '{}');
          prev.name = playerName;
          localStorage.setItem('rpsArena.playerProfile', JSON.stringify(prev));
          localStorage.setItem('rpsHybridArena.player', JSON.stringify(prev));
        } catch (e) {}
        openHomeHub();
      }, { capture: true });
    }

    // Wire opponent switcher pills inside Home Hub
    document.querySelectorAll('[data-hub-opp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedHubOpponent = btn.dataset.hubOpp || 'maya';
        syncHomeHub();
      });
    });

    // Wire match format pills inside Home Hub
    document.querySelectorAll('[data-hub-fmt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fmt = parseInt(btn.dataset.hubFmt, 10);
        if (typeof window.setMatchFormat === 'function') {
          try { window.setMatchFormat(fmt); } catch (e) {}
        } else {
          try { localStorage.setItem('rpsArena.matchFormat', String(fmt)); } catch (e) {}
        }
        syncHomeHub();
      });
    });

    // Wire the two distinct RPS mode launch cards
    byId('hub-btn-camera-rps')?.addEventListener('click', () => launchModeFromHub(true));
    byId('hub-btn-classic-rps')?.addEventListener('click', () => launchModeFromHub(false));

    // Allow Back button & Switch Rival inside match to return to Home Hub with full clean teardown
    window.exitToSetup = function () {
      if (typeof window.setAutoPlay === 'function') {
        try { window.setAutoPlay(false, false); } catch (e) {}
      }
      if (typeof window.disableCamera === 'function') {
        try { window.disableCamera(); } catch (e) {}
      }
      if (typeof window.stopCurrentVoice === 'function') {
        try { window.stopCurrentVoice(); } catch (e) {}
      }
      if (typeof window.closeSeriesModal === 'function') {
        try { window.closeSeriesModal(false); } catch (e) {}
      }
      if (typeof window.resetHumanAvatarToIdle === 'function') {
        try { window.resetHumanAvatarToIdle(false); } catch (e) {}
      }
      const lockEl = byId('game-controls-lock');
      if (lockEl) {
        lockEl.classList.add('opacity-40', 'pointer-events-none', 'grayscale-[0.4]');
      }
      byId('btn-back-to-setup')?.classList.add('hidden');
      document.body.classList.remove('in-active-match', 'onboard-cta-visible');
      byId('onboard-coachmark')?.classList.add('hidden');
      byId('start-match-btn')?.classList.add('hidden');
      openHomeHub();
    };

    window.addEventListener('rps:profileUpdated', syncHomeHub);
    window.addEventListener('rps:progressUpdated', syncHomeHub);

    // Ensure Profile modal can be saved & updated cleanly from the hub
    // Ensure top-right Back from Home Hub cleanly returns to Welcome Splash
    const origReturnToSplash = window.returnToSplash;
    window.returnToSplash = function () {
      closeHomeHub();
      if (typeof window.closeSettingsPanel === 'function') { try { window.closeSettingsPanel(); } catch (e) {} }
      if (typeof window.closeSoundStudio === 'function') { try { window.closeSoundStudio(); } catch (e) {} }
      if (typeof window.closePlayerProfile === 'function') { try { window.closePlayerProfile(false); } catch (e) {} }
      if (typeof origReturnToSplash === 'function') {
        origReturnToSplash();
      } else {
        byId('onboarding-overlay')?.classList.add('hidden');
        byId('splash-landing')?.classList.remove('hidden', 'splash-exit');
      }
    };

    window.openHomeHub = openHomeHub;
    window.closeHomeHub = closeHomeHub;
    window.syncHomeHub = syncHomeHub;
    window.launchModeFromHub = launchModeFromHub;
    window.setHubNavActive = setHubNavActive;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireHomeHub);
  } else {
    wireHomeHub();
  }
})();
