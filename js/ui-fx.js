/**
 * RPS Arena — Illustrated Esports Boot Loader, Multi-Pack Click Sound & FX Engine,
 * and Dedicated Sound & Visualization Studio Controller.
 */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    clickSound: 'rpsArena.clickSound',
    clickSoundPack: 'rpsArena.clickSoundPack',
    clickAnim: 'rpsArena.clickAnim',
    clickAnimStyle: 'rpsArena.clickAnimStyle',
    visualizer: 'rpsArena.visualizer',
    visTheme: 'rpsArena.visTheme',
    sfxVol: 'rpsArena.sfxVol',
  };

  function readBool(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      if (v === '0' || v === 'false') return false;
      if (v === '1' || v === 'true') return true;
    } catch (e) {}
    return fallback;
  }

  function readStr(key, fallback, allowed) {
    try {
      const v = localStorage.getItem(key);
      if (v && allowed.includes(v)) return v;
    } catch (e) {}
    return fallback;
  }

  function readFloat(key, fallback) {
    try {
      const v = parseFloat(localStorage.getItem(key));
      if (!Number.isNaN(v)) return Math.max(0, Math.min(1, v));
    } catch (e) {}
    return fallback;
  }

  const fxState = {
    clickSoundEnabled: readBool(STORAGE_KEYS.clickSound, true),
    clickSoundPack: readStr(STORAGE_KEYS.clickSoundPack, 'esports', ['esports', 'cyber', 'crystal', 'arcade']),
    clickAnimEnabled: readBool(STORAGE_KEYS.clickAnim, true),
    clickAnimStyle: readStr(STORAGE_KEYS.clickAnimStyle, 'burst', ['burst', 'cyber', 'glass']),
    visualizerEnabled: readBool(STORAGE_KEYS.visualizer, true),
    visTheme: readStr(STORAGE_KEYS.visTheme, 'gold', ['gold', 'violet', 'cyan']),
    sfxVolume: readFloat(STORAGE_KEYS.sfxVol, 0.80),
    pulseEnergy: 0,
  };

  window.__rpsFxState = fxState;

  /* ============================================================
     1. ILLUSTRATED AAA ESPORTS BOOT LOADING SCREEN
     ============================================================ */
  let bootRunToken = 0;

  function runBootLoader(isPreview = false) {
    const loader = document.getElementById('arena-boot-loader');
    if (!loader) return;

    const myToken = ++bootRunToken;
    loader.style.display = 'flex';
    loader.classList.remove('boot-exit');
    loader.removeAttribute('aria-hidden');

    const fill = document.getElementById('boot-progress-fill');
    const pctEl = document.getElementById('boot-progress-pct');
    const statusEl = document.getElementById('boot-status-text');

    const stages = [
      { at: 0, text: 'ENTERING ARENA TUNNEL...' },
      { at: 28, text: 'SYNCING MAYA & KAI AI ENGINE...' },
      { at: 60, text: 'LOADING AUDIO & VISUAL FX...' },
      { at: 88, text: 'MATCH READY · STEP ON STAGE!' },
    ];

    let progress = 6;
    let dismissed = false;
    let domReady = isPreview || document.readyState !== 'loading';
    let heroReady = isPreview;
    const startMs = performance.now();
    const MIN_SHOW_MS = isPreview ? 1650 : 1550;
    const MAX_SHOW_MS = 2600;

    if (!isPreview) {
      const heroImg = document.querySelector('#splash-landing .splash-bg-img');
      if (heroImg) {
        if (heroImg.complete && heroImg.naturalWidth > 0) {
          heroReady = true;
        } else {
          heroImg.addEventListener('load', () => { heroReady = true; }, { once: true });
          heroImg.addEventListener('error', () => { heroReady = true; }, { once: true });
        }
      } else {
        heroReady = true;
      }
      if (!domReady) {
        document.addEventListener('DOMContentLoaded', () => { domReady = true; }, { once: true });
      }
    }

    function updateStatus(p) {
      if (fill) fill.style.width = `${p.toFixed(1)}%`;
      if (pctEl) pctEl.textContent = `${Math.round(p)}%`;
      if (statusEl) {
        let label = stages[0].text;
        for (let i = 0; i < stages.length; i++) {
          if (p >= stages[i].at) label = stages[i].text;
        }
        if (statusEl.textContent !== label) statusEl.textContent = label;
      }
    }

    function dismissLoader() {
      if (dismissed || myToken !== bootRunToken) return;
      dismissed = true;
      updateStatus(100);
      setTimeout(() => {
        if (myToken !== bootRunToken) return;
        loader.classList.add('boot-exit');
        setTimeout(() => {
          if (myToken !== bootRunToken) return;
          loader.style.display = 'none';
          loader.setAttribute('aria-hidden', 'true');
        }, 480);
      }, 150);
    }

    function step() {
      if (dismissed || myToken !== bootRunToken) return;
      const elapsed = performance.now() - startMs;
      const readyToFinish = (domReady && heroReady && elapsed >= MIN_SHOW_MS) || elapsed >= MAX_SHOW_MS;

      if (readyToFinish) {
        progress += (100 - progress) * 0.26 + 3.2;
        if (progress >= 99.2) {
          dismissLoader();
          return;
        }
      } else {
        const cap = elapsed < 650 ? 48 : (elapsed < 1200 ? 80 : 93);
        const delta = Math.max(0.45, (cap - progress) * 0.08);
        progress = Math.min(cap, progress + delta);
      }

      updateStatus(progress);
      requestAnimationFrame(step);
    }

    updateStatus(progress);
    requestAnimationFrame(step);
  }

  window.previewBootLoader = () => {
    closeSoundStudio();
    runBootLoader(true);
  };

  /* ============================================================
     2. MULTI-LAYERED ESPORTS CLICK SOUND ENGINE (4 SOUND PACKS)
     ============================================================ */
  let noiseBuffer = null;

  function getAudioContextSafe() {
    try {
      if (typeof state !== 'undefined' && state.audioCtx) {
        if (state.audioCtx.state === 'suspended') state.audioCtx.resume().catch(() => {});
        return state.audioCtx;
      }
      if (typeof initAudioEngine === 'function') {
        const c = initAudioEngine();
        if (c && c.state === 'suspended') c.resume().catch(() => {});
        return c;
      }
    } catch (e) {}
    return null;
  }

  function getNoiseBuffer(ctx) {
    if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
    const len = Math.floor(ctx.sampleRate * 0.025);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    noiseBuffer = buf;
    return buf;
  }

  function playNoiseTick(ctx, now, freq, q, gainAmt) {
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(freq, now);
    bp.Q.setValueAtTime(q, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.0001, gainAmt), now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
    src.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.025);
  }

  function playTone(ctx, type, fStart, fEnd, startOffset, dur, peakGain) {
    const t0 = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(fStart, t0);
    if (fEnd !== fStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, peakGain), t0 + Math.min(0.006, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.015);
  }

  function playUiClickSound(variant = 'normal') {
    if (!fxState.clickSoundEnabled || fxState.sfxVolume <= 0.005) return;
    if (typeof state !== 'undefined' && state.muted) return;

    const ctx = getAudioContextSafe();
    if (!ctx) return;

    const now = ctx.currentTime;
    const scale = fxState.sfxVolume * (variant === 'soft' ? 0.28 : variant === 'primary' ? 0.85 : 0.62);
    const pack = fxState.clickSoundPack;

    try {
      if (pack === 'esports') {
        // Tactile mechanical switch snap + warm stadium metallic resonance
        playNoiseTick(ctx, now, variant === 'primary' ? 3400 : 2800, 1.8, scale * 0.36);
        if (variant === 'primary') {
          playTone(ctx, 'triangle', 190, 95, 0, 0.055, scale * 0.28);
          playTone(ctx, 'sine', 880, 1320, 0.004, 0.095, scale * 0.26);
          playTone(ctx, 'sine', 1760, 2200, 0.018, 0.11, scale * 0.14);
        } else if (variant === 'soft') {
          playTone(ctx, 'sine', 640, 420, 0, 0.032, scale * 0.20);
        } else {
          playTone(ctx, 'triangle', 240, 120, 0, 0.035, scale * 0.20);
          playTone(ctx, 'sine', 1080, 740, 0.003, 0.048, scale * 0.22);
        }
      } else if (pack === 'cyber') {
        // Futuristic neon synth laser snap
        playNoiseTick(ctx, now, 4800, 3.0, scale * 0.26);
        if (variant === 'primary') {
          playTone(ctx, 'sawtooth', 520, 1640, 0, 0.08, scale * 0.16);
          playTone(ctx, 'sine', 1240, 2480, 0.014, 0.10, scale * 0.18);
        } else {
          playTone(ctx, 'triangle', 1420, 560, 0, 0.05, scale * 0.24);
          playTone(ctx, 'sine', 2100, 1200, 0.006, 0.04, scale * 0.12);
        }
      } else if (pack === 'crystal') {
        // Luxury crystalline bell-glass chime
        if (variant === 'primary') {
          playTone(ctx, 'sine', 1318.5, 1318.5, 0, 0.16, scale * 0.22);
          playTone(ctx, 'sine', 1975.5, 1975.5, 0.018, 0.19, scale * 0.16);
          playTone(ctx, 'sine', 2637.0, 2637.0, 0.032, 0.15, scale * 0.09);
        } else {
          playTone(ctx, 'sine', 1568, 1540, 0, 0.085, scale * 0.20);
          playTone(ctx, 'sine', 3136, 3080, 0.008, 0.06, scale * 0.08);
        }
      } else {
        // Arcade Pop: punchy kick + bright pop
        playTone(ctx, 'sine', 165, 68, 0, 0.06, scale * 0.34);
        if (variant === 'primary') {
          playTone(ctx, 'square', 523.25, 783.99, 0.008, 0.09, scale * 0.12);
          playTone(ctx, 'triangle', 1046.5, 1568, 0.025, 0.10, scale * 0.18);
        } else {
          playTone(ctx, 'triangle', 680, 960, 0.004, 0.048, scale * 0.24);
        }
      }

      fxState.pulseEnergy = Math.min(1, fxState.pulseEnergy + (variant === 'primary' ? 1.0 : 0.72));
    } catch (e) {}
  }

  window.playUiClickSound = playUiClickSound;

  /* ============================================================
     3. NEXT-LEVEL GPU CLICK VISUAL FX (3 SELECTABLE STYLES)
     ============================================================ */
  let fxLayer = null;

  function ensureFxLayer() {
    if (fxLayer && fxLayer.isConnected) return fxLayer;
    fxLayer = document.getElementById('arena-fx-layer');
    if (!fxLayer) {
      fxLayer = document.createElement('div');
      fxLayer.id = 'arena-fx-layer';
      fxLayer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(fxLayer);
    }
    return fxLayer;
  }

  function spawnClickAnimation(x, y, isPrimary) {
    if (!fxState.clickAnimEnabled) return;
    const layer = ensureFxLayer();
    const style = fxState.clickAnimStyle;

    if (style === 'glass') {
      const ripple = document.createElement('span');
      ripple.className = isPrimary ? 'arena-glass-ripple primary' : 'arena-glass-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      layer.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
      return;
    }

    if (style === 'cyber') {
      const hex = document.createElement('span');
      hex.className = isPrimary ? 'arena-cyber-ring primary' : 'arena-cyber-ring';
      hex.style.left = `${x}px`;
      hex.style.top = `${y}px`;
      layer.appendChild(hex);

      const scan = document.createElement('span');
      scan.className = 'arena-cyber-scan';
      scan.style.left = `${x}px`;
      scan.style.top = `${y}px`;
      layer.appendChild(scan);

      const count = isPrimary ? 8 : 5;
      for (let i = 0; i < count; i++) {
        const streak = document.createElement('span');
        streak.className = 'arena-click-streak cyan';
        const deg = (360 / count) * i + (Math.random() - 0.5) * 18;
        const rad = (deg * Math.PI) / 180;
        const dist = (isPrimary ? 44 : 30) + Math.random() * 14;
        streak.style.left = `${x}px`;
        streak.style.top = `${y}px`;
        streak.style.setProperty('--rot', `${deg.toFixed(1)}deg`);
        streak.style.setProperty('--dx', `${(Math.cos(rad) * dist).toFixed(1)}px`);
        streak.style.setProperty('--dy', `${(Math.sin(rad) * dist).toFixed(1)}px`);
        layer.appendChild(streak);
        setTimeout(() => streak.remove(), 440);
      }

      setTimeout(() => { hex.remove(); scan.remove(); }, 460);
      return;
    }

    // Default: 'burst' (AAA Esports Gold-Violet Plasma Burst)
    const core = document.createElement('span');
    core.className = isPrimary ? 'arena-star-flare primary' : 'arena-star-flare';
    core.style.left = `${x}px`;
    core.style.top = `${y}px`;
    layer.appendChild(core);

    const ringOuter = document.createElement('span');
    ringOuter.className = isPrimary ? 'arena-click-ring primary' : 'arena-click-ring';
    ringOuter.style.left = `${x}px`;
    ringOuter.style.top = `${y}px`;
    layer.appendChild(ringOuter);

    const ringInner = document.createElement('span');
    ringInner.className = 'arena-click-ring-inner';
    ringInner.style.left = `${x}px`;
    ringInner.style.top = `${y}px`;
    layer.appendChild(ringInner);

    const streakCount = isPrimary ? 10 : 6;
    for (let i = 0; i < streakCount; i++) {
      const streak = document.createElement('span');
      streak.className = i % 3 === 0 ? 'arena-click-streak violet' : 'arena-click-streak gold';
      const deg = (360 / streakCount) * i + (Math.random() - 0.5) * 20;
      const rad = (deg * Math.PI) / 180;
      const dist = (isPrimary ? 48 : 30) + Math.random() * 16;
      streak.style.left = `${x}px`;
      streak.style.top = `${y}px`;
      streak.style.setProperty('--rot', `${deg.toFixed(1)}deg`);
      streak.style.setProperty('--dx', `${(Math.cos(rad) * dist).toFixed(1)}px`);
      streak.style.setProperty('--dy', `${(Math.sin(rad) * dist).toFixed(1)}px`);
      layer.appendChild(streak);
      setTimeout(() => streak.remove(), 480);
    }

    setTimeout(() => { core.remove(); ringOuter.remove(); ringInner.remove(); }, 500);
  }

  window.spawnClickAnimation = spawnClickAnimation;

  function attachGlobalClickFx() {
    document.addEventListener('pointerdown', (ev) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      const target = ev.target && ev.target.closest
        ? ev.target.closest('button, a, [role="button"], input[type="range"], select, .char-card, .match-format-card, .move-btn')
        : null;

      const isPrimary = !!(target && (
        target.id === 'btn-join-arena' ||
        target.id === 'start-match-btn' ||
        target.id === 'test-click-fx-btn' ||
        target.classList.contains('splash-cta-primary') ||
        target.classList.contains('move-btn')
      ));

      const variant = isPrimary ? 'primary' : (target ? 'normal' : 'soft');
      playUiClickSound(variant);
      spawnClickAnimation(ev.clientX, ev.clientY, isPrimary);
    }, { capture: true, passive: true });
  }

  /* ============================================================
     4. DEDICATED SOUND & VISUALIZATION STUDIO MODAL
     ============================================================ */
  function openSoundStudio() {
    if (typeof window.closeSettingsPanel === 'function') {
      try { window.closeSettingsPanel(); } catch (e) {}
    }
    const modal = document.getElementById('sound-studio-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    syncSoundSettingsUI();
  }

  function closeSoundStudio() {
    const modal = document.getElementById('sound-studio-modal');
    if (!modal) return;
    modal.classList.add('hidden');
  }

  window.openSoundStudio = openSoundStudio;
  window.closeSoundStudio = closeSoundStudio;

  function applyVisualizerStyle() {
    const show = fxState.visualizerEnabled;
    const stageVis = document.getElementById('voice-visualizer');
    if (stageVis) {
      stageVis.style.display = show ? '' : 'none';
      stageVis.dataset.visTheme = fxState.visTheme;
    }
    const studioVis = document.getElementById('settings-audio-visualizer');
    if (studioVis) studioVis.dataset.visTheme = fxState.visTheme;
    const wrap = document.getElementById('settings-visualizer-wrap');
    if (wrap) wrap.style.opacity = show ? '1' : '0.35';
  }

  function updateSettingsVisualizerLoop() {
    const bars = document.querySelectorAll('#settings-audio-visualizer .eq-bar');
    if (bars.length) {
      const muted = typeof state !== 'undefined' && state.muted;
      const speaking = typeof state !== 'undefined' && state.isSpeaking;
      const musicOn = typeof state !== 'undefined' && state.musicPlaying;
      const now = performance.now() * 0.009;

      fxState.pulseEnergy *= 0.87;
      if (fxState.pulseEnergy < 0.01) fxState.pulseEnergy = 0;

      if (!fxState.visualizerEnabled || muted) {
        bars.forEach((bar) => {
          bar.style.height = '3px';
          bar.style.opacity = '0.25';
        });
      } else if (speaking || musicOn || fxState.pulseEnergy > 0.03) {
        const baseDrive = speaking ? 0.90 : (musicOn ? 0.55 : 0.14);
        const drive = Math.min(1, baseDrive + fxState.pulseEnergy * 0.95);
        bars.forEach((bar, idx) => {
          const centerWeight = 1 - Math.abs((idx - (bars.length - 1) / 2) / (bars.length / 2)) * 0.35;
          const wave = Math.abs(Math.sin(now * (speaking ? 1.45 : 1.0) + idx * 0.58)) * 0.68 +
                       Math.abs(Math.cos(now * 0.65 + idx * 0.42)) * 0.32;
          const h = Math.max(4, Math.min(28, 4 + wave * 24 * drive * centerWeight));
          bar.style.height = `${h.toFixed(1)}px`;
          bar.style.opacity = '0.96';
        });
      } else {
        bars.forEach((bar, idx) => {
          const idle = 4 + Math.abs(Math.sin(now * 0.35 + idx * 0.48)) * 3;
          bar.style.height = `${idle.toFixed(1)}px`;
          bar.style.opacity = '0.45';
        });
      }
    }
    requestAnimationFrame(updateSettingsVisualizerLoop);
  }

  function paintTogglePill(btnId, active) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(active));
    const badge = btn.querySelector('[data-toggle-badge]');
    if (badge) badge.textContent = active ? 'ON' : 'OFF';
    btn.classList.toggle('border-amber-300/60', active);
    btn.classList.toggle('bg-amber-400/15', active);
    btn.classList.toggle('text-amber-100', active);
    btn.classList.toggle('border-white/10', !active);
    btn.classList.toggle('bg-white/[0.03]', !active);
    btn.classList.toggle('text-zinc-400', !active);
  }

  function paintChoiceGroup(selector, activeVal) {
    document.querySelectorAll(selector).forEach((btn) => {
      const active = btn.dataset.choice === activeVal;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('border-amber-300/70', active);
      btn.classList.toggle('bg-amber-400/18', active);
      btn.classList.toggle('text-amber-100', active);
      btn.classList.toggle('border-white/10', !active);
      btn.classList.toggle('bg-white/[0.03]', !active);
      btn.classList.toggle('text-zinc-400', !active);
    });
  }

  function syncSidebarSummary() {
    const sub = document.getElementById('sidebar-sound-summary');
    if (!sub) return;
    const muted = typeof state !== 'undefined' && state.muted;
    if (muted) {
      sub.textContent = 'All Audio Muted · Tap to configure';
      return;
    }
    const parts = [];
    parts.push(fxState.clickSoundEnabled ? 'Click Sound ON' : 'Click Sound OFF');
    parts.push(fxState.clickAnimEnabled ? 'FX ON' : 'FX OFF');
    parts.push(fxState.visualizerEnabled ? 'Visualizer ON' : 'Visualizer OFF');
    sub.textContent = parts.join(' · ');
  }

  function syncSoundSettingsUI() {
    paintTogglePill('toggle-click-sound-btn', fxState.clickSoundEnabled);
    paintTogglePill('toggle-click-anim-btn', fxState.clickAnimEnabled);
    paintTogglePill('toggle-visualizer-btn', fxState.visualizerEnabled);

    paintChoiceGroup('[data-click-pack]', fxState.clickSoundPack);
    paintChoiceGroup('[data-anim-style]', fxState.clickAnimStyle);
    paintChoiceGroup('[data-vis-choice]', fxState.visTheme);

    const sfxSlider = document.getElementById('sfx-vol-slider');
    const sfxVal = document.getElementById('sfx-vol-val');
    if (sfxSlider) sfxSlider.value = String(fxState.sfxVolume);
    if (sfxVal) sfxVal.textContent = `${Math.round(fxState.sfxVolume * 100)}%`;

    applyVisualizerStyle();
    syncSidebarSummary();
  }

  function wireSoundSettingsUI() {
    const clickSoundBtn = document.getElementById('toggle-click-sound-btn');
    const clickAnimBtn = document.getElementById('toggle-click-anim-btn');
    const visBtn = document.getElementById('toggle-visualizer-btn');
    const sfxSlider = document.getElementById('sfx-vol-slider');
    const testBtn = document.getElementById('test-click-fx-btn');

    if (clickSoundBtn) {
      clickSoundBtn.addEventListener('click', () => {
        fxState.clickSoundEnabled = !fxState.clickSoundEnabled;
        try { localStorage.setItem(STORAGE_KEYS.clickSound, fxState.clickSoundEnabled ? '1' : '0'); } catch (e) {}
        syncSoundSettingsUI();
        if (fxState.clickSoundEnabled) playUiClickSound('primary');
      });
    }

    if (clickAnimBtn) {
      clickAnimBtn.addEventListener('click', () => {
        fxState.clickAnimEnabled = !fxState.clickAnimEnabled;
        try { localStorage.setItem(STORAGE_KEYS.clickAnim, fxState.clickAnimEnabled ? '1' : '0'); } catch (e) {}
        syncSoundSettingsUI();
      });
    }

    if (visBtn) {
      visBtn.addEventListener('click', () => {
        fxState.visualizerEnabled = !fxState.visualizerEnabled;
        try { localStorage.setItem(STORAGE_KEYS.visualizer, fxState.visualizerEnabled ? '1' : '0'); } catch (e) {}
        syncSoundSettingsUI();
      });
    }

    document.querySelectorAll('[data-click-pack]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fxState.clickSoundPack = btn.dataset.choice;
        try { localStorage.setItem(STORAGE_KEYS.clickSoundPack, fxState.clickSoundPack); } catch (e) {}
        syncSoundSettingsUI();
        playUiClickSound('primary');
      });
    });

    document.querySelectorAll('[data-anim-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fxState.clickAnimStyle = btn.dataset.choice;
        try { localStorage.setItem(STORAGE_KEYS.clickAnimStyle, fxState.clickAnimStyle); } catch (e) {}
        syncSoundSettingsUI();
        const rect = btn.getBoundingClientRect();
        spawnClickAnimation(rect.left + rect.width / 2, rect.top + rect.height / 2, true);
      });
    });

    document.querySelectorAll('[data-vis-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fxState.visTheme = btn.dataset.choice;
        try { localStorage.setItem(STORAGE_KEYS.visTheme, fxState.visTheme); } catch (e) {}
        syncSoundSettingsUI();
        fxState.pulseEnergy = 1.0;
      });
    });

    if (sfxSlider) {
      sfxSlider.addEventListener('input', () => {
        fxState.sfxVolume = Math.max(0, Math.min(1, parseFloat(sfxSlider.value) || 0));
        try { localStorage.setItem(STORAGE_KEYS.sfxVol, String(fxState.sfxVolume)); } catch (e) {}
        const sfxVal = document.getElementById('sfx-vol-val');
        if (sfxVal) sfxVal.textContent = `${Math.round(fxState.sfxVolume * 100)}%`;
      });
      sfxSlider.addEventListener('change', () => playUiClickSound('primary'));
    }

    if (testBtn) {
      testBtn.addEventListener('click', () => {
        const rect = testBtn.getBoundingClientRect();
        playUiClickSound('primary');
        spawnClickAnimation(rect.left + rect.width / 2, rect.top + rect.height / 2, true);
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSoundStudio();
    });

    syncSoundSettingsUI();
  }

  runBootLoader(false);
  attachGlobalClickFx();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      wireSoundSettingsUI();
      requestAnimationFrame(updateSettingsVisualizerLoop);
    });
  } else {
    wireSoundSettingsUI();
    requestAnimationFrame(updateSettingsVisualizerLoop);
  }
})();
