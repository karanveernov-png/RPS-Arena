// ============================================================================
// RPS NEURAL ARENA -- app orchestrator
//
// This file owns two things the character engine (js/character-engine-core.js, -render.js, -controls.js)
// does not: the REAL camera gesture-recognition pipeline (MediaPipe Hand
// Landmarker + a HYBRID classifier -- the trained neural net as primary,
// falling back frame-by-frame to the hand-tuned MediaPipe geometry engine
// whenever the model itself is unsure, see js/hybridClassifier.js) and the
// adaptive opponent AI (js/ai.js) that reads the player's move history and
// leans into countering it.
//
// Both AIs ultimately feed one call: window.playRound(playerMove, aiMove),
// which lives in js/character-engine-controls.js and already handles the countdown,
// the photorealistic character's reaction, voice line, SFX and score HUD.
// ============================================================================
import { HybridGestureClassifier } from './hybridClassifier.js';
import { AdaptiveOpponent } from './ai.js';

class VisionEngine {
  constructor() {
    this.classifier = new HybridGestureClassifier(8);
    this.handLandmarker = null;
    this.stream = null;
    this.cameraRunning = false;
    this.cameraStarting = false;
    this._camSessionId = 0;
    this.cameraUnavailable = false;
    this.currentGesture = 'none';
    this.currentConfidence = 0;
    this.metrics = null;

    // Automatic Hands-Free Round Mode
    this.autoPlayEnabled = false;
    this.autoHoldGesture = 'none';
    this.autoHoldStartMs = 0;
    this.autoWaitingForVoiceEnd = false;
    this.autoCooldownUntil = 0;
    this._autoMutedFallbackTimer = null;

    this._bindAutoLifecycle();
  }

  _bindAutoLifecycle() {
    window.addEventListener('rps:roundStarted', () => {
      this.autoHoldGesture = 'none';
      this.autoHoldStartMs = 0;
      if (this.autoPlayEnabled) {
        this.autoWaitingForVoiceEnd = true;
        clearTimeout(this._autoMutedFallbackTimer);
      }
    });

    window.addEventListener('rps:roundUnlocked', () => {
      if (!this.autoPlayEnabled) return;
      clearTimeout(this._autoMutedFallbackTimer);
      // If voice is muted or already ended, unlock Auto-Play cleanly after a short breather
      this._autoMutedFallbackTimer = setTimeout(() => {
        if (this.autoPlayEnabled && this.autoWaitingForVoiceEnd && !(window.isArenaBusy && window.isArenaBusy())) {
          this.autoWaitingForVoiceEnd = false;
          this.autoCooldownUntil = performance.now() + 450;
          this._setAutoStatus('⚡ Auto ready — show Rock, Paper, or Scissors!');
        }
      }, 950);
    });

    window.addEventListener('rps:voiceEnded', () => {
      if (!this.autoPlayEnabled) return;
      clearTimeout(this._autoMutedFallbackTimer);
      if (this.autoWaitingForVoiceEnd) {
        this.autoWaitingForVoiceEnd = false;
        this.autoHoldGesture = 'none';
        this.autoHoldStartMs = 0;
        this.autoCooldownUntil = performance.now() + 650;
        this._setAutoStatus('⚡ Auto ready — show your next hand!');
      }
    });
  }

  _setAutoStatus(msg) {
    const statusEl = document.getElementById('vision-status');
    if (statusEl && this.cameraRunning) statusEl.textContent = msg;
  }

  setAutoPlay(enabled, autoStartCam = true) {
    this.autoPlayEnabled = !!enabled;
    this.autoHoldGesture = 'none';
    this.autoHoldStartMs = 0;
    this.autoWaitingForVoiceEnd = false;
    this.autoCooldownUntil = performance.now() + 300;
    try { localStorage.setItem('rpsArena.autoMode', this.autoPlayEnabled ? '1' : '0'); } catch (e) {}
    this._syncAutoButtons();
    if (this.autoPlayEnabled) {
      const hubVisible = !document.getElementById('arena-home-hub')?.classList.contains('hidden');
      const controlsLocked = document.getElementById('game-controls-lock')?.classList.contains('pointer-events-none');
      if (autoStartCam && !hubVisible && !controlsLocked && !this.cameraRunning && !this.cameraUnavailable) {
        this.startCamera();
      } else if (this.cameraRunning) {
        this._setAutoStatus('⚡ Auto Mode ON — show Rock, Paper, or Scissors to play!');
      }
    } else if (this.cameraRunning) {
      this._setAutoStatus('Camera live — show Rock, Paper or Scissors, then tap "Throw! 📷".');
    }
  }

  toggleAutoPlay() {
    this.setAutoPlay(!this.autoPlayEnabled, true);
  }

  _syncAutoButtons() {
    const on = this.autoPlayEnabled;
    const camBtn = document.getElementById('btn-auto-mode');
    if (camBtn) {
      camBtn.setAttribute('aria-pressed', String(on));
      camBtn.textContent = on ? '⚡ Auto: ON' : '⚡ Auto: OFF';
      camBtn.classList.toggle('auto-mode-active', on);
    }
    const setBtn = document.getElementById('settings-auto-toggle');
    if (setBtn) {
      setBtn.setAttribute('aria-pressed', String(on));
      setBtn.textContent = on ? 'ON' : 'OFF';
      setBtn.classList.toggle('auto-mode-active', on);
    }
  }

  async boot() {
    const statusEl = document.getElementById('vision-status');
    try {
      this.metrics = await this.classifier.load();

      const vision = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14');
      const fileset = await vision.FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );
      const options = {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
          delegate: 'GPU',
        },
        runningMode: 'VIDEO',
        numHands: 1,
        minHandDetectionConfidence: 0.4,
        minHandPresenceConfidence: 0.4,
      };
      try {
        this.handLandmarker = await vision.HandLandmarker.createFromOptions(fileset, options);
      } catch {
        options.baseOptions.delegate = 'CPU';
        this.handLandmarker = await vision.HandLandmarker.createFromOptions(fileset, options);
      }

      if (statusEl) {
        statusEl.textContent = 'Camera AI ready · Tap Enable Camera or Auto Mode.';
      }
      this.cameraUnavailable = false;
      this._syncCameraButtons();
    } catch (err) {
      console.warn('[vision] camera AI unavailable, manual buttons still work:', err);
      if (statusEl) statusEl.textContent = 'Camera AI unavailable here (CDN blocked?) — manual Rock/Paper/Scissors buttons still work.';
      this.cameraUnavailable = true;
      const camBtn = document.getElementById('btn-enable-cam');
      if (camBtn) camBtn.title = 'Camera AI failed to load';
      this._syncCameraButtons();
    }
  }

  async startCamera() {
    if (this.cameraRunning || this.cameraStarting) return;
    this.cameraStarting = true;
    const sessionId = ++this._camSessionId;
    this._syncCameraButtons();
    let stream;
    try {
      // facingMode is an "ideal" hint, not a hard "exact" requirement: phones/
      // tablets with a front camera get it (the natural choice for holding the
      // device up and looking at the screen while throwing a gesture), while
      // laptops and desktops with only one camera still work the same as
      // before -- the constraint simply has nothing to prefer between.
      stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 480, height: 360, facingMode: 'user' },
      });
      // If stopCamera() was called while camera permission/stream was opening, kill tracks immediately
      if (sessionId !== this._camSessionId) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      const video = document.getElementById('cam-video');
      video.classList.remove('hidden');
      document.getElementById('cam-idle-placeholder')?.classList.add('hidden');
      video.srcObject = stream;
      await video.play();
      this.stream = stream;
      this.cameraRunning = true;
      const statusEl = document.getElementById('vision-status');
      if (statusEl) {
        statusEl.textContent = this.autoPlayEnabled
          ? '⚡ Auto Mode ON — show Rock, Paper, or Scissors to start!'
          : 'Camera live — show Rock, Paper or Scissors, then tap "Throw! 📷".';
      }
      this.autoCooldownUntil = performance.now() + 450;
      this._loop();
    } catch (err) {
      stream?.getTracks().forEach(track => track.stop());
      const video = document.getElementById('cam-video');
      if (video && stream) {
        video.pause();
        video.srcObject = null;
      }
      console.warn('[vision] camera permission/unavailable:', err);
      const statusEl = document.getElementById('vision-status');
      if (statusEl) statusEl.textContent = 'Camera unavailable/denied — use the manual buttons instead.';
    } finally {
      this.cameraStarting = false;
      this._syncCameraButtons();
    }
  }

  stopCamera() {
    this._camSessionId++;
    this.cameraRunning = false;
    this.cameraStarting = false;
    this.autoHoldGesture = 'none';
    this.autoHoldStartMs = 0;
    this.autoWaitingForVoiceEnd = false;
    clearTimeout(this._autoMutedFallbackTimer);
    this._setAutoLockProgress(0);

    try { this.stream?.getTracks().forEach(track => track.stop()); } catch (e) {}
    this.stream = null;

    const video = document.getElementById('cam-video');
    if (video) {
      try {
        if (video.srcObject && typeof video.srcObject.getTracks === 'function') {
          video.srcObject.getTracks().forEach(track => track.stop());
        }
      } catch (e) {}
      try { video.pause(); } catch (e) {}
      video.srcObject = null;
      video.classList.add('hidden');
    }
    document.getElementById('cam-idle-placeholder')?.classList.remove('hidden');
    const overlay = document.getElementById('cam-overlay');
    if (overlay) overlay.getContext('2d')?.clearRect(0, 0, overlay.width, overlay.height);

    this.classifier.reset();
    this.currentGesture = 'none';
    this.currentConfidence = 0;
    this._updateReadout({ gesture: 'none', confidence: 0, source: 'none' });

    const statusEl = document.getElementById('vision-status');
    if (statusEl) statusEl.textContent = 'Camera off — tap Enable Camera to restart.';
    this._syncCameraButtons();
  }

  _syncCameraButtons() {
    const enableButton = document.getElementById('btn-enable-cam');
    const disableButton = document.getElementById('btn-disable-cam');
    if (enableButton) {
      enableButton.classList.toggle('hidden', this.cameraRunning);
      enableButton.disabled = this.cameraUnavailable || this.cameraStarting;
    }
    if (disableButton) disableButton.classList.toggle('hidden', !this.cameraRunning);
  }

  _loop() {
    if (!this.cameraRunning) return;
    const video = document.getElementById('cam-video');
    const overlay = document.getElementById('cam-overlay');
    if (video && overlay && video.readyState >= 2 && this.handLandmarker) {
      const result = this.handLandmarker.detectForVideo(video, performance.now());
      overlay.width = video.videoWidth;
      overlay.height = video.videoHeight;
      const ctx = overlay.getContext('2d');
      ctx.clearRect(0, 0, overlay.width, overlay.height);

      if (result.landmarks && result.landmarks.length > 0) {
        const lm = result.landmarks[0];
        this._drawSkeleton(ctx, lm, overlay.width, overlay.height);
        const aspect = video.videoWidth / video.videoHeight;
        const res = this.classifier.classifyFrame(lm, aspect);
        this.currentGesture = res.gesture;
        this.currentConfidence = res.confidence;
        this._updateReadout(res);
        this._tickAutoPlay(res);
      } else {
        this.classifier.reset();
        this.currentGesture = 'none';
        this.currentConfidence = 0;
        this.autoHoldGesture = 'none';
        this.autoHoldStartMs = 0;
        this._setAutoLockProgress(0);
        this._updateReadout({ gesture: 'none', confidence: 0, source: 'none' });
      }
    }
    requestAnimationFrame(() => this._loop());
  }

  _tickAutoPlay(res) {
    if (!this.autoPlayEnabled || !this.cameraRunning) return;
    const lock = document.getElementById('game-controls-lock');
    if (lock && lock.classList.contains('pointer-events-none')) return;

    const now = performance.now();
    const busy = typeof window.isArenaBusy === 'function' ? window.isArenaBusy() : false;
    if (busy || this.autoWaitingForVoiceEnd) {
      this.autoHoldGesture = 'none';
      this.autoHoldStartMs = 0;
      this._setAutoLockProgress(0);
      return;
    }
    if (now < this.autoCooldownUntil) {
      this._setAutoLockProgress(0);
      return;
    }

    const valid = res.gesture && res.gesture !== 'none' && res.confidence >= 0.58;
    if (!valid) {
      this.autoHoldGesture = 'none';
      this.autoHoldStartMs = 0;
      this._setAutoLockProgress(0);
      return;
    }

    if (this.autoHoldGesture !== res.gesture) {
      this.autoHoldGesture = res.gesture;
      this.autoHoldStartMs = now;
      this._setAutoLockProgress(0.08);
      this._setAutoStatus(`⚡ Auto locking ${res.gesture.toUpperCase()}… hold steady`);
      return;
    }

    const elapsed = now - this.autoHoldStartMs;
    this._setAutoLockProgress(Math.min(1, elapsed / 450));

    // Steady hold for 450ms -> auto-start the round!
    if (elapsed >= 450) {
      const move = this.autoHoldGesture;
      this.autoHoldGesture = 'none';
      this.autoHoldStartMs = 0;
      this.autoWaitingForVoiceEnd = true;
      this._setAutoLockProgress(0);
      this._setAutoStatus(`⚡ Auto threw ${move.toUpperCase()}! Waiting for voice…`);
      handleThrow(move);
    }
  }

  _setAutoLockProgress(ratio) {
    const bar = document.getElementById('auto-lock-bar');
    const fill = document.getElementById('auto-lock-bar-fill');
    if (!bar || !fill) return;
    if (ratio > 0) {
      bar.style.opacity = '1';
      fill.style.width = `${Math.round(ratio * 100)}%`;
    } else {
      bar.style.opacity = '0';
      fill.style.width = '0%';
    }
  }

  _updateReadout(res) {
    const g = document.getElementById('cam-gesture');
    const c = document.getElementById('cam-confidence');
    const e = document.getElementById('cam-engine');
    if (g) g.textContent = res.gesture.toUpperCase();
    if (c) c.textContent = Math.round(res.confidence * 100) + '%';
    if (e) {
      const labels = { neural: 'Neural', fallback: 'Fallback', none: '—' };
      e.textContent = labels[res.source] || '—';
      e.classList.toggle('bg-sky-400/15', res.source === 'neural');
      e.classList.toggle('text-sky-200', res.source === 'neural');
      e.classList.toggle('bg-rose-400/15', res.source === 'fallback');
      e.classList.toggle('text-rose-200', res.source === 'fallback');
      e.classList.toggle('bg-white/10', res.source === 'none');
      e.classList.toggle('text-zinc-200', res.source === 'none');
    }
  }

  _drawSkeleton(ctx, lm, w, h) {
    const CONNECTIONS = [
      [0, 1], [1, 2], [2, 3], [3, 4],
      [0, 5], [5, 6], [6, 7], [7, 8],
      [0, 9], [9, 10], [10, 11], [11, 12],
      [0, 13], [13, 14], [14, 15], [15, 16],
      [0, 17], [17, 18], [18, 19], [19, 20],
      [5, 9], [9, 13], [13, 17],
    ];
    ctx.strokeStyle = 'rgba(245, 197, 107, 0.9)';
    ctx.lineWidth = 2;
    for (const [a, b] of CONNECTIONS) {
      ctx.beginPath();
      ctx.moveTo(lm[a].x * w, lm[a].y * h);
      ctx.lineTo(lm[b].x * w, lm[b].y * h);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255, 232, 194, 0.95)';
    for (const p of lm) {
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

const vision = new VisionEngine();
const opponent = new AdaptiveOpponent();

/** Shared entry point for both manual buttons and the camera "Throw!" button. */
function handleThrow(playerMove) {
  if (typeof window.isArenaBusy === 'function' && window.isArenaBusy()) return;
  if (typeof window.playRound !== 'function') return;
  if (!playerMove || playerMove === 'none') {
    if (window.showSubtitle) window.showSubtitle("I didn't catch a clear move — try again!", 2200);
    return;
  }
  const difficulty = document.getElementById('difficulty')?.value || 'adaptive';
  const aiMove = opponent.pickMove(difficulty);
  opponent.recordPlayerMove(playerMove);
  window.playRound(playerMove, aiMove);
}

function handleCameraThrow() {
  handleThrow(vision.currentGesture);
}

function openModelInfo() {
  const modal = document.getElementById('model-modal');
  const body = document.getElementById('model-info-body');
  const m = vision.metrics;
  if (!m) {
    body.innerHTML = '<p>Model metrics unavailable (camera AI did not finish loading in this session).</p>';
  } else {
    const rows = Object.entries(m.perClass).map(([cls, s]) =>
      `<tr><td class="pr-3 py-1">${cls}</td><td class="pr-3 py-1">${(s.precision * 100).toFixed(1)}%</td><td class="pr-3 py-1">${(s.recall * 100).toFixed(1)}%</td><td class="py-1">${(s.f1 * 100).toFixed(1)}%</td></tr>`
    ).join('');
    const st = vision.classifier.stats;
    const fallbackPct = (vision.classifier.fallbackRate() * 100).toFixed(1);
    body.innerHTML = `
      <p class="text-2xl font-serif font-semibold text-amber-200">${(m.overallAccuracy * 100).toFixed(2)}%</p>
      <p>held-out test accuracy (${m.testSamples} synthetic hand-pose examples the model never saw during training)</p>
      <table class="w-full text-left mt-2 border-t border-white/10 pt-2">
        <tr class="text-zinc-500"><th class="pr-3 font-medium">Class</th><th class="pr-3 font-medium">Precision</th><th class="pr-3 font-medium">Recall</th><th class="font-medium">F1</th></tr>
        ${rows}
      </table>
      <div class="mt-3 pt-2 border-t border-white/10">
        <p class="text-zinc-300 font-medium">Hybrid engine (this session)</p>
        <p class="text-[11px] text-zinc-500 mt-1">
          Neural model answers every frame it's confident about (the fast path). When it isn't
          -- low confidence, or its own "none" class -- a hand-tuned MediaPipe geometry engine
          checks the same hand shape instead, so a gesture the model alone would miss can still
          be read.
        </p>
        <p class="text-[11px] text-zinc-400 mt-1">
          This session: ${st.frames} frames read · ${fallbackPct}% answered by the fallback engine.
        </p>
      </div>
      <p class="text-[11px] text-zinc-500 mt-3">
        Hand tracking: Google's pretrained, open-source MediaPipe Hand Landmarker (21 3D keypoints, Apache-2.0).
        Gesture classification: a small neural network (20 inputs → 48 → 24 → 4 softmax outputs) trained from
        scratch for this project on an engineered synthetic dataset spanning full rotation, scale and imperfect
        throws, backed by the original hand-tuned geometry engine as a live fallback — see the project README
        for the full methodology and its honest limitations.
      </p>`;
  }
  modal.classList.remove('hidden');
}

window.handleThrow = handleThrow;
window.handleCameraThrow = handleCameraThrow;
window.enableCamera = () => vision.startCamera();
window.disableCamera = () => vision.stopCamera();
window.toggleAutoPlay = () => vision.toggleAutoPlay();
window.setAutoPlay = (on, autoStartCam = true) => vision.setAutoPlay(on, autoStartCam);
window.openModelInfo = openModelInfo;
window.__opponent = opponent; // exposed in case onboarding.js ever needs to reset difficulty state

window.addEventListener('DOMContentLoaded', () => {
  vision.boot();
  try {
    const savedAuto = localStorage.getItem('rpsArena.autoMode') === '1';
    vision.setAutoPlay(savedAuto, false);
  } catch (e) {}
});
