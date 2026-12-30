// ============================================================================
// Onboarding: collects the player's name & gender, lets them choose a male or
// female AI opponent, boots the character engine, and wires up the new Voice
// Settings (ElevenLabs/browser/melody) and Background Music panels that live
// in the character-engine-*.js files. Runs last so every global it calls already
// exists (the character-engine-*.js files and app.js are plain/module scripts loaded
// before this one).
// ============================================================================
(function () {
  const PLAYER_PROFILE_STORAGE_KEY = 'rpsArena.playerProfile.v1';

  function loadPlayerProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(PLAYER_PROFILE_STORAGE_KEY) || 'null');
      const validGenders = ['female', 'male', 'nonbinary', 'unspecified'];
      return {
        name: typeof saved?.name === 'string' ? saved.name.trim().slice(0, 24) : '',
        gender: validGenders.includes(saved?.gender) ? saved.gender : 'unspecified',
      };
    } catch (error) {
      console.warn('Could not restore the player profile.', error);
      return { name: '', gender: 'unspecified' };
    }
  }

  const player = loadPlayerProfile();
  window.playerProfile = player;

  function byId(id) { return document.getElementById(id); }

  function savePlayerProfile() {
    try {
      localStorage.setItem(PLAYER_PROFILE_STORAGE_KEY, JSON.stringify(player));
      window.dispatchEvent(new CustomEvent('rps:profileUpdated'));
      const welcomeName = byId('welcome-player-name');
      const welcomeMessage = byId('welcome-back-message');
      if (welcomeName && welcomeMessage) {
        welcomeName.textContent = player.name;
        welcomeMessage.classList.toggle('hidden', !player.name);
      }
      return true;
    } catch (error) {
      console.error('Could not save the player profile.', error);
      if (window.showToast) window.showToast('Your profile could not be saved on this device.', 3600);
      return false;
    }
  }

  function updatePlayerProfileName(name) {
    const cleanName = typeof name === 'string' ? name.trim().slice(0, 24) : '';
    if (!cleanName) return false;
    player.name = cleanName;
    if (nameInput) nameInput.value = cleanName;
    refreshContinueEnabled();
    return savePlayerProfile();
  }
  window.updatePlayerProfileName = updatePlayerProfileName;

  let currentPlayMode = 'manual';

  function setPlayMode(mode, persist = true) {
    if (mode !== 'manual' && mode !== 'camera') {
      console.error(`Unsupported play mode: ${mode}`);
      return;
    }

    currentPlayMode = mode;
    const manual = mode === 'manual';
    const controlsLocked = byId('game-controls-lock').classList.contains('pointer-events-none');
    byId('cam-panel').classList.toggle('hidden', manual);
    byId('manual-rps-bar').classList.toggle('hidden', !manual || controlsLocked);
    byId('btn-mode-manual').setAttribute('aria-pressed', String(manual));
    byId('btn-mode-camera').setAttribute('aria-pressed', String(!manual));
    byId('play-mode-note').textContent = manual
      ? 'No camera or permission needed. Choose your move below.'
      : 'Enable your camera only when you are ready to play with gestures.';

    if (manual) {
      if (window.setAutoPlay) window.setAutoPlay(false);
      if (window.disableCamera) window.disableCamera();
    }

    if (persist) {
      try {
        localStorage.setItem('rpsArena.playMode', mode);
      } catch (error) {
        console.warn('Could not save the preferred play mode.', error);
      }
    }
  }
  window.setPlayMode = setPlayMode;

  document.addEventListener('DOMContentLoaded', () => {
    let savedMode = 'manual';
    try {
      const storedMode = localStorage.getItem('rpsArena.playMode');
      if (storedMode === 'manual' || storedMode === 'camera') savedMode = storedMode;
    } catch (error) {
      console.warn('Could not restore the preferred play mode.', error);
    }
    setPlayMode(savedMode, false);
  });

  // ---------------------------------------------------------------- Step 1
  const nameInput = byId('onboard-name');
  const continueBtn = byId('onboard-continue');
  const genderBtns = document.querySelectorAll('.onboard-gender-btn');
  nameInput.value = player.name;
  if (player.name) {
    byId('welcome-player-name').textContent = player.name;
    byId('welcome-back-message').classList.remove('hidden');
  }
  const savedGenderBtn = Array.from(genderBtns).find((btn) => btn.dataset.gender === player.gender);
  if (savedGenderBtn) {
    savedGenderBtn.classList.add('border-amber-300/70', 'bg-amber-400/10', 'text-amber-100');
  }

  function refreshContinueEnabled() {
    continueBtn.disabled = nameInput.value.trim().length === 0;
  }
  refreshContinueEnabled();
  nameInput.addEventListener('input', refreshContinueEnabled);

  genderBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      genderBtns.forEach((b) => b.classList.remove('border-amber-300/70', 'bg-amber-400/10', 'text-amber-100'));
      btn.classList.add('border-amber-300/70', 'bg-amber-400/10', 'text-amber-100');
      player.gender = btn.dataset.gender;
    });
  });

  continueBtn.addEventListener('click', () => {
    player.name = nameInput.value.trim().slice(0, 24) || 'Player';
    savePlayerProfile();
    byId('onboard-step-1').classList.add('hidden');
    byId('onboard-step-2').classList.remove('hidden');
    byId('onboard-step-2-sub').textContent =
      `Nice to meet you, ${player.name}! Pick who you'd like to challenge.`;
  });

  // ---------------------------------------------------------------- Step 2
  byId('onboard-back').addEventListener('click', () => {
    byId('onboard-step-2').classList.add('hidden');
    byId('onboard-step-1').classList.remove('hidden');
  });

  document.querySelectorAll('.onboard-char-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const charId = btn.dataset.character;
      finishOnboarding(charId);
    });
  });

  // Reserves room at the foot of the stage so the floating "Start Match"
  // pill (and, on phones, the coach-mark stacked above it) never lands on
  // top of the pose-preview chips or the camera panel in-flow underneath
  // them. body.onboard-cta-visible (see <style>) gives a reasonable fixed
  // fallback, but how much room is actually needed depends on exactly
  // where these two fixed-position elements land, which varies with
  // viewport size and content -- so this measures their real on-screen top
  // edge and sets the footer's own bottom padding to match exactly, then
  // scrolls that reserved space into view (aligning the footer's new,
  // padded bottom edge with the viewport's bottom -- on a flex layout
  // that's already taller than one screen, padding alone just adds
  // scrollable space below the fold rather than visibly moving anything).
  // Re-runs on resize/orientation change too, since either can reopen the
  // same overlap at a new size.
  function reserveCtaClearance() {
    document.body.classList.add('onboard-cta-visible');
    requestAnimationFrame(() => {
      // Keep viewport cleanly anchored at top so character's full face stays centered
      window.scrollTo(0, 0);
    });
  }
  window.addEventListener('resize', () => {
    if (document.body.classList.contains('onboard-cta-visible')) reserveCtaClearance();
  });

  let engineBooted = false;
  let startBtnBound = false;
  function finishOnboarding(charId) {
    try {
      if (!engineBooted) {
        engineBooted = true;
        window.initCharacterEngine(charId);
      } else if (window.selectCharacter) {
        window.selectCharacter(charId, false);
      }
    } catch (err) {
      console.error('Character engine boot error:', err);
    }
    const overlay = byId('onboarding-overlay');
    if (overlay) overlay.classList.add('hidden');

    const coach = byId('onboard-coachmark');
    const startBtn = byId('start-match-btn');
    coach.classList.remove('hidden');
    startBtn.classList.remove('hidden');
    reserveCtaClearance();

    // No { once: true } here on purpose: exitToSetup() below can bring this
    // same button back, and Start Match needs to work again after a Back.
    if (!startBtnBound) {
      startBtnBound = true;
      startBtn.addEventListener('click', () => {
      coach.classList.add('hidden');
      startBtn.classList.add('hidden');
      document.body.classList.remove('onboard-cta-visible');
      const footerEl = document.querySelector('main > footer');
      if (footerEl) footerEl.style.paddingBottom = '';
      byId('pose-preview-strip')?.classList.add('hidden');
      byId('game-controls-lock').classList.remove('opacity-40', 'pointer-events-none', 'grayscale-[0.4]');
      setPlayMode(currentPlayMode, false);
      byId('btn-back-to-setup')?.classList.remove('hidden');
      // Battle screen stays to just the character, the camera, and the
      // score/settings/back HUD -- branding, the character switcher and the
      // voice-caption toast are setup-time/flavor extras, not crucial here.
      document.body.classList.add('in-active-match');
      byId('char-quick-toggle')?.classList.add('hidden');
      byId('voice-caption-overlay')?.classList.add('hidden');
      if (window.resetHumanAvatarToIdle) window.resetHumanAvatarToIdle(false);
      window.speakMelodious(`Ready when you are, ${player.name}!`, { cue: 'featured' });
      });
    }
  }

  /** Leaves the active match and returns to the setup screen: character
   * select, wardrobe preview, the pose-preview strip -- everything a real
   * round doesn't need. Exposed globally since the Back button in the
   * header calls it directly via onclick. */
  function exitToSetup() {
    if (window.setAutoPlay) window.setAutoPlay(false, false);
    if (window.disableCamera) window.disableCamera();
    if (window.stopCurrentVoice) window.stopCurrentVoice();
    if (window.closeSeriesModal) window.closeSeriesModal(false);
    if (window.resetHumanAvatarToIdle) window.resetHumanAvatarToIdle(false);
    byId('game-controls-lock').classList.add('opacity-40', 'pointer-events-none', 'grayscale-[0.4]');
    setPlayMode(currentPlayMode, false);
    byId('btn-back-to-setup')?.classList.add('hidden');
    byId('pose-preview-strip')?.classList.remove('hidden');
    byId('onboard-coachmark').classList.remove('hidden');
    byId('start-match-btn').classList.remove('hidden');
    reserveCtaClearance();
    document.body.classList.remove('in-active-match');
    byId('char-quick-toggle')?.classList.remove('hidden');
    byId('voice-caption-overlay')?.classList.remove('hidden');
  }
  window.exitToSetup = exitToSetup;

  // ------------------------------------------------- Voice Settings (Section 6)
  const voiceModeBtns = document.querySelectorAll('.voice-mode-btn');
  const elSettingsPanel = byId('elevenlabs-settings');
  const browserVoicePanel = byId('browser-voice-settings');

  function paintVoiceModeButtons(mode) {
    voiceModeBtns.forEach((b) => {
      const active = b.dataset.voiceMode === mode;
      b.className = active
        ? 'voice-mode-btn px-2 py-2 rounded-xl border border-amber-300/60 bg-amber-400/14 text-amber-200 text-[11px] font-medium transition-all'
        : 'voice-mode-btn px-2 py-2 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-zinc-300 text-[11px] font-medium transition-all';
    });
    if (elSettingsPanel) elSettingsPanel.style.display = mode === 'elevenlabs' ? '' : 'none';
    if (browserVoicePanel) browserVoicePanel.style.display = mode === 'browser' ? '' : 'none';
    if (mode === 'browser' && window.populateBrowserVoiceDropdown) window.populateBrowserVoiceDropdown();
  }

  voiceModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.setVoiceMode(btn.dataset.voiceMode);
      paintVoiceModeButtons(btn.dataset.voiceMode);
    });
  });

  byId('btn-save-voice')?.addEventListener('click', () => {
    window.setElevenLabsKey(byId('el-api-key').value);
    const mayaId = byId('el-voice-maya') ? byId('el-voice-maya').value.trim() : '';
    const kaiId = byId('el-voice-kai') ? byId('el-voice-kai').value.trim() : '';
    if (mayaId) window.setElevenLabsVoiceId('maya', mayaId);
    if (kaiId) window.setElevenLabsVoiceId('kai', kaiId);
    window.showSubtitle('Voice settings saved.', 1800);
  });

  byId('btn-test-voice')?.addEventListener('click', () => {
    window.speakMelodious("This is how I'll sound from now on!");
  });

  const browserVoiceSel = byId('browser-voice-select');
  if (browserVoiceSel) {
    browserVoiceSel.addEventListener('change', () => {
      const charId = typeof state !== 'undefined' ? state.character : 'maya';
      if (window.setBrowserVoiceURI) window.setBrowserVoiceURI(charId, browserVoiceSel.value);
      window.speakMelodious("Hey! Ready for the next round of Rock Paper Scissors?", { cue: 'featured' });
    });
  }
  const btnTestBrowserVoice = byId('btn-test-browser-voice');
  if (btnTestBrowserVoice) {
    btnTestBrowserVoice.addEventListener('click', () => {
      window.speakMelodious("Hey! Ready for the next round of Rock Paper Scissors?", { cue: 'featured' });
    });
  }

  // ------------------------------------------------- Background Music (Section 7)
  const musicGrid = byId('music-grid');
  const musicVolSlider = byId('music-vol-slider');
  const musicVolVal = byId('music-vol-val');
  const musicStatus = byId('music-status');

  function renderMusicGrid() {
    musicGrid.innerHTML = '';
    const offBtn = document.createElement('button');
    offBtn.textContent = 'Off';
    offBtn.dataset.musicIndex = '-1';
    offBtn.setAttribute('aria-label', 'Turn background music off');
    musicGrid.appendChild(offBtn);

    MUSIC_SYSTEMS.forEach((sys, idx) => {
      const btn = document.createElement('button');
      btn.dataset.musicIndex = String(idx);
      btn.setAttribute('aria-label', `Play ${sys.name} background music`);
      btn.innerHTML = `<span class="font-semibold">${sys.name}</span><span class="block text-[10px] opacity-70">${sys.mood}</span>`;
      musicGrid.appendChild(btn);
    });

    paintMusicGrid();
    Array.from(musicGrid.children).forEach((btn) => {
      btn.className = 'px-3 py-2 rounded-xl border text-left text-[11px] transition-all';
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.musicIndex, 10);
        if (typeof state !== 'undefined') state._musicAutoStarted = true;
        try { localStorage.setItem('rpsArena.musicChoice', idx === -1 ? 'off' : String(idx)); } catch (e) {}
        if (idx === -1) window.stopBackgroundMusic();
        else window.startBackgroundMusic(idx);
        paintMusicGrid();
      });
    });
  }

  function paintMusicGrid() {
    Array.from(musicGrid.children).forEach((btn) => {
      const idx = parseInt(btn.dataset.musicIndex, 10);
      // `state` is declared with `const` at the top level of character-engine-core.js;
      // classic (non-module) <script> tags in the same document share that
      // top-level lexical scope, so it's readable here as a bare identifier.
      const activeIndex = typeof state !== 'undefined' ? state.musicSystemIndex : -2;
      const active = idx === activeIndex;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('border-amber-300/60', active);
      btn.classList.toggle('bg-amber-400/[0.12]', active);
      btn.classList.toggle('text-amber-200', active);
      btn.classList.toggle('border-white/10', !active);
      btn.classList.toggle('bg-white/[0.02]', !active);
      btn.classList.toggle('text-zinc-300', !active);
    });
    if (musicStatus) {
      const activeIndex = typeof state !== 'undefined' ? state.musicSystemIndex : -1;
      const activeButton = musicGrid.querySelector(`[data-music-index="${activeIndex}"]`);
      const trackName = activeButton && activeIndex >= 0
        ? activeButton.querySelector('.font-semibold').textContent
        : '';
      musicStatus.textContent = trackName
        ? `Now playing: ${trackName}`
        : 'Background music is off';
    }
  }

  musicVolSlider.addEventListener('input', () => {
    const v = parseFloat(musicVolSlider.value);
    window.setMusicVolume(v);
    musicVolVal.textContent = Math.round(v * 100) + '%';
  });

  // ---------------------------------------------------------------- Boot
  window.addEventListener('rps:musicChanged', paintMusicGrid);

  document.addEventListener('DOMContentLoaded', () => {
    refreshContinueEnabled();
    renderMusicGrid();
    paintVoiceModeButtons(typeof state !== 'undefined' && state.voiceMode === 'elevenlabs' ? 'elevenlabs' : 'browser');
  });
})();
