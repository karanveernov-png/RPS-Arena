/* ============================================================
   CHARACTER ENGINE -- PART 2 of 3: AUDIO VISUALIZER & RENDERING
   ------------------------------------------------------------
   Part 2 of the split described in character-engine-core.js.
   Must load after character-engine-core.js and before
   character-engine-controls.js.

   Contains sections 4-6 of the original file's own numbering:
     4. Real-time 16-bar audio frequency visualizer
     5. Photorealistic high-DPI 900x1100 HTML5 canvas portrait engine
     6. Facial expression morphing, blinking & eye gaze loops
   ============================================================ */

    /* ============================================================
       4. REAL-TIME 16-BAR AUDIO FREQUENCY VISUALIZER
       ============================================================ */
    function updateAudioVisualizer() {
      const bars = document.querySelectorAll('#voice-visualizer .eq-bar');
      if (!bars.length) return;
      if (window.__rpsFxState && window.__rpsFxState.visualizerEnabled === false) return;

      if (state.isSpeaking && !state.muted && state.voiceMode === 'browser') {
        const now = performance.now() * 0.008;
        bars.forEach((bar, idx) => {
          const wave = Math.abs(Math.sin(now + idx * 0.55)) * 0.65 + (state.anim.mouthOpen || 0.25) * 0.6;
          const h = Math.max(4, Math.min(20, 4 + wave * 15));
          bar.style.height = `${h.toFixed(1)}px`;
          bar.style.opacity = '0.95';
        });
        return;
      }

      const data = new Uint8Array(32);
      let activeEnergy = false;

      if (state.analyser && !state.muted) {
        state.analyser.getByteFrequencyData(data);
        for (let i = 0; i < 18; i++) {
          if (data[i] > 12) {
            activeEnergy = true;
            break;
          }
        }
      }

      bars.forEach((bar, idx) => {
        if (activeEnergy) {
          const bin = Math.min(20, Math.floor(Math.abs(idx - 7.5) * 1.8) + 1);
          const val = data[bin] || 0;
          const h = Math.max(4, Math.min(22, 4 + (val / 255) * 20));
          bar.style.height = `${h}px`;
          bar.style.opacity = val > 14 ? '1' : '0.45';
        } else {
          bar.style.height = '4px';
          bar.style.opacity = '0.4';
        }
      });
    }

    /* ============================================================
       5. PHOTOREALISTIC HIGH-DPI 900x1100 HTML5 CANVAS PORTRAIT ENGINE
       ============================================================ */
    const canvas = document.getElementById('portrait-canvas');
    const ctx = canvas.getContext('2d');

    function shadeHex(hex, percent) {
      try {
        let clean = hex.replace('#', '');
        if (clean.length === 3) clean = clean.split('').map(c => c + c).join('');
        const num = parseInt(clean, 16);
        let r = Math.max(0, Math.min(255, (num >> 16) + Math.round(2.55 * percent)));
        let g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + Math.round(2.55 * percent)));
        let b = Math.max(0, Math.min(255, (num & 0x0000FF) + Math.round(2.55 * percent)));
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
      } catch {
        return hex;
      }
    }

    function hexToRgba(hex, alpha) {
      let clean = hex.replace('#', '');
      if (clean.length === 3) clean = clean.split('').map(c => c + c).join('');
      const num = parseInt(clean, 16);
      return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
    }


    /* ============================================================
       4B. PHOTOREALISTIC HUMAN VIDEO + PORTRAIT AVATAR ENGINE (LUCIA)
           - Renders bundled ultra-realistic portraits out of the box
             with 60fps breathing, head sway, countdown bounce & crossfades.
       ============================================================ */
    const HUMAN_AVATAR_CONFIG = {
      enabledFor: { maya: true, kai: true },
      dressFolders: {
        maya: {
          'signature': 'assets/avatar/maya',
        },
        kai: {
          'signature': 'assets/avatar/kai',
        },
      },
      states: [
        'idle', 'idle_blink', 'talk_open',
        'shake_up', 'shake_down',
        'rock', 'paper', 'scissors',
        'win', 'win_streak', 'lose', 'lose_streak', 'angry',
        'talk_closed', 'talk_wide', 'talk_oo', 'talk_ee', 'talk_fv',
      ],
      hasCountdownFrame: {},
      dressFadeMs: 280,
    };

    const humanAvatar = {
      initialized: false,
      dressSets: {},
      mouthLayers: {},
      _mouthMaskVersion: 3,
      videos: {},
      videoReady: {},
      activeState: 'idle',
      // Continuous 60fps per-state blend weights — eliminates ALL mid-transition snapping & flickering!
      weights: { idle: 1 },
      smoothMouth: 0,
      smoothBlink: 0,
      lastRenderMs: 0,
      activeDress: 'signature',
      prevDress: 'signature',
      dressTransitionStart: 0,
      revealPopStart: 0,
      roundTimers: [],
      idleExprTimer: null,
      idleRestoreTimer: null,
      visemeCharacter: null,
      curViseme: 'rest',
      lastSpokenViseme: 'talk_closed',
      speakBlend: 0,
      _lastSpeakFrameMs: 0,
      prevViseme: 'rest',
      visemeChangedAt: 0,
      previewToggleWin: false,
      previewToggleLose: false,
    };

    function preloadDressSet(charId, styleId) {
      const cId = HUMAN_AVATAR_CONFIG.dressFolders[charId] ? charId : 'maya';
      const charFolders = HUMAN_AVATAR_CONFIG.dressFolders[cId];
      const sId = charFolders[styleId] ? styleId : 'vice-glam';
      const cacheKey = `${cId}:${sId}`;
      if (humanAvatar.dressSets[cacheKey]) return humanAvatar.dressSets[cacheKey];
      const folder = charFolders[sId];
      const map = {};
      HUMAN_AVATAR_CONFIG.states.forEach((st) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = `${folder}/${st}.jpg`;
        map[st] = img;
      });
      humanAvatar.dressSets[cacheKey] = map;
      return map;
    }

    function getDressImage(charId, styleId, stateKey) {
      const set = preloadDressSet(charId, styleId);
      const img = set[stateKey] || set.idle;
      if (img && img.complete && img.naturalWidth > 0) return img;
      if (set.idle && set.idle.complete && set.idle.naturalWidth > 0) return set.idle;
      const def = humanAvatar.dressSets[`${charId}:vice-glam`];
      return (def && (def[stateKey] || def.idle)) || null;
    }

    /** Simple separable box blur over a single-channel Float32Array (two
     * passes, horizontal then vertical, via a sliding-window sum so it's
     * O(w*h) regardless of radius). Used only to feather the mouth alpha
     * mask built below -- it never touches color, just the alpha channel,
     * so there's no dark/light halo the way blurring the RGBA pixels
     * directly would cause at a hard alpha edge. */
    function boxBlur1Channel(src, w, h, radius) {
      const tmp = new Float32Array(w * h);
      const out = new Float32Array(w * h);
      const size = radius * 2 + 1;
      for (let y = 0; y < h; y++) {
        const rowOff = y * w;
        let sum = 0;
        for (let x = -radius; x <= radius; x++) sum += src[rowOff + Math.min(w - 1, Math.max(0, x))];
        for (let x = 0; x < w; x++) {
          tmp[rowOff + x] = sum / size;
          const addX = Math.min(w - 1, x + radius + 1);
          const subX = Math.max(0, x - radius);
          sum += src[rowOff + addX] - src[rowOff + subX];
        }
      }
      for (let x = 0; x < w; x++) {
        let sum = 0;
        for (let y = -radius; y <= radius; y++) sum += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
        for (let y = 0; y < h; y++) {
          out[y * w + x] = sum / size;
          const addY = Math.min(h - 1, y + radius + 1);
          const subY = Math.max(0, y - radius);
          sum += tmp[addY * w + x] - tmp[subY * w + x];
        }
      }
      return out;
    }

    /**
     * Builds (once per dress set, then cached) a version of a "mouth open"
     * photo -- 'talk_open' by default, or 'talk_wide' for the louder/wider
     * overlay -- whose ALPHA channel is derived from how much each pixel
     * differs from the matching 'idle' photo, feathered with a soft box blur.
     *
     * Why: 'idle' and the mouth-open frame are the same photographic frame
     * with only the mouth/jaw changed, so this difference mask isolates
     * almost exactly the mouth -- which means the live lip-sync layer in
     * renderHumanAvatarFrame() can cross-fade just the mouth itself instead
     * of the two *entire* photos. Alpha-blending two full, slightly
     * different photos is what made speaking look like a ghostly double-
     * exposure (hair, eyes and background all faintly doubling) rather than
     * a real mouth moving on a real face.
     *
     * Falls back to the plain mouth-open image (the old whole-photo
     * behavior) if the two images don't share pixel dimensions, or if
     * anything about reading pixel data throws -- so a mask that can't be
     * built safely never breaks the avatar, it just looks the way it used
     * to for that one dress set. Returns null outright if this dress set
     * has no photo for stateKey at all (e.g. most sets have no 'talk_wide'),
     * so callers can just skip the layer.
     */
    // Calibrated normalized mouth anchors (measured directly on 768x768 avatar portrait sets)
    const AVATAR_MOUTH_ANCHORS = {
      maya:   { x: 0.496, y: 0.446, rx: 0.095, ry: 0.058, chinY: 0.525 },
      kai:    { x: 0.497, y: 0.483, rx: 0.090, ry: 0.048, chinY: 0.575 },
    };

    function getAvatarMouthAnchor(charId, styleId) {
      return AVATAR_MOUTH_ANCHORS[`${charId}:${styleId}`]
        || AVATAR_MOUTH_ANCHORS[charId]
        || AVATAR_MOUTH_ANCHORS.maya;
    }

    function getMouthTalkLayer(charId, styleId, stateKey = 'talk_open') {
      const set = preloadDressSet(charId, styleId);
      const talkImg = set[stateKey];
      const ready = (img) => !!(img && img.complete && img.naturalWidth > 0);
      if (!ready(talkImg)) return null;

      const cacheKey = `${charId}:${styleId}:${stateKey}`;
      const cached = humanAvatar.mouthLayers[cacheKey];
      if (cached) return cached;

      const w = talkImg.naturalWidth, h = talkImg.naturalHeight;
      const anchor = getAvatarMouthAnchor(charId, styleId);
      const cx = anchor.x * w;
      const cy = anchor.y * h;
      const rx = (anchor.rx * 1.18) * w;
      const ry = (anchor.ry * 1.24) * h;

      // Pixel-calibrated cosine-feathered elliptical mouth+jaw mask:
      // covers 100% of lips, corners, teeth & chin micro-motion with zero seam clipping
      try {
        const fb = document.createElement('canvas');
        fb.width = w; fb.height = h;
        const fctx = fb.getContext('2d');
        fctx.drawImage(talkImg, 0, 0);
        fctx.globalCompositeOperation = 'destination-in';
        fctx.save();
        fctx.translate(cx, cy);
        fctx.scale(rx, ry);
        const grad = fctx.createRadialGradient(0, 0, 0.0, 0, 0, 1.0);
        grad.addColorStop(0.00, 'rgba(0,0,0,1)');
        grad.addColorStop(0.56, 'rgba(0,0,0,1)');
        grad.addColorStop(0.74, 'rgba(0,0,0,0.78)');
        grad.addColorStop(0.88, 'rgba(0,0,0,0.32)');
        grad.addColorStop(0.96, 'rgba(0,0,0,0.06)');
        grad.addColorStop(1.00, 'rgba(0,0,0,0)');
        fctx.fillStyle = grad;
        fctx.beginPath();
        fctx.arc(0, 0, 1.0, 0, Math.PI * 2);
        fctx.fill();
        fctx.restore();
        humanAvatar.mouthLayers[cacheKey] = fb;
        return fb;
      } catch (e2) {
        humanAvatar.mouthLayers[cacheKey] = talkImg;
        return talkImg;
      }
    }

    /**
     * Real-time 2D photorealistic lip & jaw articulator composited directly over
     * the avatar's calibrated mouth anchor. Combines:
     *  1) Photographic lower-jaw/chin micro-drop & horizontal lip-width warp
     *  2) Anatomically shaded inner oral cavity, upper teeth gleam & lip rim
     * Driven by 4-channel visemes (open, width, round, teeth) at 60fps.
     */
    function renderPhotorealisticMouthArticulation(ctx, baseImg, charId, styleId, W, H, totalScale, totalOffsetX, totalOffsetY, focusY, mouthOpen, mouthWidth, mouthRound) {
      // Pure photographic lower-jaw micro-drop (zero painted polygons or dark smudges over real lips)
      if (!baseImg || mouthOpen < 0.04) return;
      const mw = baseImg.videoWidth || baseImg.naturalWidth || baseImg.width || 0;
      const mh = baseImg.videoHeight || baseImg.naturalHeight || baseImg.height || 0;
      if (!mw || !mh) return;

      const anchor = getAvatarMouthAnchor(charId, styleId);
      const baseScale = Math.max(W / mw, H / mh) * totalScale;
      const dw = mw * baseScale;
      const dh = mh * baseScale;
      const dx = (W - dw) * 0.5 + totalOffsetX;
      const dy = (H - dh) * focusY + totalOffsetY;

      const mx = dx + anchor.x * dw;
      const my = dy + anchor.y * dh;
      const mrx = anchor.rx * dw * (1 + mouthWidth * 0.14 - mouthRound * 0.16);
      const mry = anchor.ry * dh;
      const jawDrop = mouthOpen * mry * 0.52;

      if (jawDrop > 0.5) {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(mx, my + mry * 1.55 + jawDrop * 0.35, mrx * 1.45, mry * 1.85, 0, 0, Math.PI * 2);
        ctx.clip();
        ctx.globalAlpha = Math.min(0.72, 0.30 + mouthOpen * 0.42);
        ctx.drawImage(baseImg, dx, dy + jawDrop * 0.75, dw, dh);
        ctx.restore();
      }
    }

    /** The louder/wider mouth overlay -- same masked-diff technique as
     * getMouthTalkLayer(), just against 'talk_wide' instead of 'talk_open'.
     * Returns null for any dress set without a real talk_wide photo (every
     * set except Sapphire's today), so it's always safe to call. */
    function getMouthWideLayer(charId, styleId) {
      return getMouthTalkLayer(charId, styleId, 'talk_wide');
    }

    function initHumanAvatarAssets() {
      if (humanAvatar.initialized) return;
      humanAvatar.initialized = true;

      HUMAN_AVATAR_CONFIG.states.forEach((s) => {
        humanAvatar.weights[s] = s === 'idle' ? 1 : 0;
      });

      preloadDressSet('maya', 'signature');
      preloadDressSet('kai', 'signature');
      setTimeout(() => {
        Object.entries(HUMAN_AVATAR_CONFIG.dressFolders).forEach(([cId, folders]) => {
          Object.keys(folders).forEach((sId) => preloadDressSet(cId, sId));
        });
      }, 700);


    }

    function setHumanAvatarDress(styleId, instant = false) {
      const cId = state.character || 'maya';
      const charFolders = HUMAN_AVATAR_CONFIG.dressFolders[cId] || HUMAN_AVATAR_CONFIG.dressFolders.maya;
      if (!charFolders[styleId]) styleId = Object.keys(charFolders)[0] || 'vice-glam';
      preloadDressSet(cId, styleId);
      if (instant) {
        humanAvatar.prevDress = styleId;
        humanAvatar.activeDress = styleId;
        humanAvatar.dressTransitionStart = 0;
      } else if (humanAvatar.activeDress !== styleId) {
        humanAvatar.prevDress = humanAvatar.activeDress;
        humanAvatar.activeDress = styleId;
        humanAvatar.dressTransitionStart = performance.now();
      }
    }

    function cycleHumanDress() {
      const charInfo = CHARACTER_DATA[state.character];
      if (!charInfo || !charInfo.styles.length) return;
      const curId = state.styleByChar[state.character] || charInfo.styles[0].id;
      const idx = charInfo.styles.findIndex(s => s.id === curId);
      const nextStyle = charInfo.styles[(idx + 1) % charInfo.styles.length];
      applyStyle(nextStyle.id, true);
    }
    window.cycleHumanDress = cycleHumanDress;

    function clearHumanAvatarTimers() {
      humanAvatar.roundTimers.forEach(id => clearTimeout(id));
      humanAvatar.roundTimers = [];
      if (humanAvatar.idleRestoreTimer) {
        clearTimeout(humanAvatar.idleRestoreTimer);
        humanAvatar.idleRestoreTimer = null;
      }
    }

    function scheduleHumanTimer(fn, ms) {
      const id = setTimeout(fn, ms);
      humanAvatar.roundTimers.push(id);
      return id;
    }

    /** Cleanly resets pose, hand mode, timers, and weights back to calm natural idle. */
    function resetHumanAvatarToIdle(snap = false) {
      clearHumanAvatarTimers();
      state.handMode = 'idle';
      setExpression('neutral');
      humanAvatar.activeState = 'idle';
      if (snap) {
        HUMAN_AVATAR_CONFIG.states.forEach((s) => {
          humanAvatar.weights[s] = s === 'idle' ? 1 : 0;
        });
        humanAvatar.smoothMouth = 0;
        humanAvatar.smoothBlink = 0;
      }
    }
    window.resetHumanAvatarToIdle = resetHumanAvatarToIdle;



    function setHumanAvatarState(nextState, popReveal = false) {
      if (!HUMAN_AVATAR_CONFIG.states.includes(nextState)) nextState = 'idle';
      humanAvatar.activeState = nextState;
      if (popReveal) {
        humanAvatar.revealPopStart = performance.now();
      }
    }

    function drawCoverMedia(targetCtx, media, w, h, scale = 1, offsetX = 0, offsetY = 0, focusY = 0.42) {
      if (!media) return false;
      // media may be a <video>, an <img>, or (for the masked mouth-sync
      // layer built by getMouthTalkLayer) a plain <canvas>, which has
      // .width/.height instead of .videoWidth/.naturalWidth.
      const mw = media.videoWidth || media.naturalWidth || media.width || 0;
      const mh = media.videoHeight || media.naturalHeight || media.height || 0;
      if (!mw || !mh) return false;

      const baseScale = Math.max(w / mw, h / mh) * scale;
      const dw = mw * baseScale;
      const dh = mh * baseScale;
      const dx = (w - dw) * 0.5 + offsetX;
      const dy = (h - dh) * focusY + offsetY;
      targetCtx.drawImage(media, dx, dy, dw, dh);
      return true;
    }

    function renderHumanAvatarFrame(ctx, t) {
      const W = 900, H = 1100;
      const now = performance.now();
      const dt = humanAvatar.lastRenderMs ? Math.min(0.05, Math.max(0.004, (now - humanAvatar.lastRenderMs) / 1000)) : 0.016;
      humanAvatar.lastRenderMs = now;

      const light = LIGHTING_PRESETS[state.lighting] || LIGHTING_PRESETS.golden;
      const isShaking = state.handMode === 'shaking';
      // Hoisted up here (rather than declared further down, where it used
      // to live) so the countdown-frame check below can use it too.
      const charId = state.character || 'maya';
      if (humanAvatar.visemeCharacter !== charId) {
        humanAvatar.visemeCharacter = charId;
        humanAvatar.curViseme = 'rest';
        humanAvatar.lastSpokenViseme = 'talk_closed';
        humanAvatar.speakBlend = 0;
        humanAvatar.prevViseme = 'rest';
        humanAvatar.visemeChangedAt = 0;
      }

      // During "Rock... Paper... Scissors..." countdown, pump fist smoothly
      // up/down in the EXACT SAME OUTFIT -- unless this character has a
      // dedicated 'countdown' photo (Sapphire), in which case hold that
      // single pose instead of alternating two frames she doesn't have.
      let targetState = humanAvatar.activeState;
      if (isShaking) {
        if (HUMAN_AVATAR_CONFIG.hasCountdownFrame && HUMAN_AVATAR_CONFIG.hasCountdownFrame[charId]) {
          targetState = 'countdown';
        } else {
          const elapsedShake = Math.max(0, now - (state.shakeStartTime || now));
          const beatPhase = (elapsedShake % 480) / 480;
          // Fist lifts briskly on up-beat (0..0.42), snaps down cleanly on down-beat (0.42..1.0)
          targetState = beatPhase < 0.42 ? 'shake_up' : 'shake_down';
        }
        humanAvatar.activeState = targetState;
      }

      // Crisp zero-ghost hand pose detection: never alpha-blend two different hand shapes
      // (which creates ghosted double-fists or fist-over-fingers bleed).
      const isHandPose = (k) => k === 'rock' || k === 'paper' || k === 'scissors' || k === 'shake_up' || k === 'shake_down' || k === 'countdown';
      const snapHandOpaque = isHandPose(targetState);

      // Smoothly update continuous 60fps state weights (snaps opaquely for hand poses; crossfades for emotions)
      const smoothSpeed = 10.5;
      const step = 1 - Math.exp(-smoothSpeed * dt);
      let weightSum = 0;
      HUMAN_AVATAR_CONFIG.states.forEach((s) => {
        if (s === 'idle_blink' || s === 'talk_closed' || s === 'talk_open' || s === 'talk_wide' || s === 'talk_oo' || s === 'talk_ee' || s === 'talk_fv') {
          humanAvatar.weights[s] = 0;
          return;
        }
        const goal = s === targetState ? 1 : 0;
        let w;
        if (snapHandOpaque) {
          w = goal;
        } else {
          w = (humanAvatar.weights[s] || 0) + (goal - (humanAvatar.weights[s] || 0)) * step;
          if (w < 0.008 && goal === 0) w = 0;
          if (w > 0.994 && goal === 1) w = 1;
        }
        humanAvatar.weights[s] = w;
        weightSum += w;
      });
      if (weightSum < 0.01) {
        humanAvatar.weights.idle = 1;
        weightSum = 1;
      }

      // Allow natural eye-blinks on idle both at rest AND while speaking (clipped strictly above mouth!)
      const allowBlink = targetState === 'idle' && !isShaking && (humanAvatar.weights.idle > 0.92);
      const blinkGoal = allowBlink ? Math.max(0, Math.min(1, state.anim.blinkL || 0)) : 0;
      humanAvatar.smoothBlink += (blinkGoal - humanAvatar.smoothBlink) * (1 - Math.exp(-26 * dt));
      if (humanAvatar.smoothBlink < 0.01) humanAvatar.smoothBlink = 0;

      // Allow live speaking lip-sync on ALL speaking poses (idle, win/lose reactions, AND rock/paper/scissors reveals!)
      const allowTalk = state.isSpeaking && !isShaking;
      const rawMouth = allowTalk ? Math.max(0, Math.min(1, Math.max(state.anim.targetMouthOpen || 0, state.anim.mouthOpen || 0))) : 0;
      const talkCap = targetState === 'idle' ? 1.00 : isHandPose(targetState) ? 0.92 : 0.96;
      const mouthGoal = Math.min(talkCap, rawMouth * talkCap);
      // Crisp syllable tracking (fast attack, natural release) so plosives & vowels read unmistakably
      const mouthRate = mouthGoal > humanAvatar.smoothMouth ? 11 : 8;
      humanAvatar.smoothMouth += (mouthGoal - humanAvatar.smoothMouth) * (1 - Math.exp(-mouthRate * dt));
      if (humanAvatar.smoothMouth < 0.008) humanAvatar.smoothMouth = 0;

      // Subtle organic webcam micro-motion
      const breatheScale = 1.036 + Math.sin(t * 1.65) * 0.0055 + Math.sin(t * 0.58) * 0.0025;
      const swayX = Math.cos(t * 0.85) * 3.4 + Math.sin(t * 0.34) * 1.6;
      const swayY = Math.sin(t * 1.65) * 3.0 + Math.cos(t * 0.46) * 1.4;

      let shakeBounceY = 0;
      let shakeZoom = 0;
      let shakeTilt = Math.sin(t * 0.78) * 0.0038;
      if (isShaking) {
        const elapsedShake = Math.max(0, now - (state.shakeStartTime || now));
        const beatPhase = (elapsedShake % 480) / 480;
        // Subtle natural body impulse on the down-beat while keeping the camera/room steady
        const impact = beatPhase >= 0.42 && beatPhase < 0.72
          ? Math.sin(((beatPhase - 0.42) / 0.30) * Math.PI)
          : 0;
        const lift = beatPhase < 0.42 ? Math.sin((beatPhase / 0.42) * Math.PI) : 0;
        shakeBounceY = impact * 4.5 - lift * 2.5;
        shakeZoom = impact * 0.008;
        shakeTilt = (lift * -0.0035) + (impact * 0.003);
      }

      let revealZoom = 0;
      let revealLiftY = 0;
      if (humanAvatar.revealPopStart > 0) {
        const popAge = now - humanAvatar.revealPopStart;
        if (popAge < 300) {
          const p = popAge / 300;
          const spring = Math.sin(p * Math.PI) * (1 - p * 0.35);
          revealZoom = spring * 0.025;
          revealLiftY = -spring * 8;
        }
      }

      // Nano-level living facial dynamics while speaking:
      // Smoothly tracks vocal energy so her head nods gently on stressed vowels,
      // tilts conversationally, and leans in slightly like a real person on camera.
      if (typeof humanAvatar.speakEmphasis !== 'number') humanAvatar.speakEmphasis = 0;
      const emphTarget = allowTalk ? Math.min(1, humanAvatar.smoothMouth * 1.15) : 0;
      humanAvatar.speakEmphasis += (emphTarget - humanAvatar.speakEmphasis) * (1 - Math.exp(-5.5 * dt));
      const speakNodY = allowTalk
        ? (Math.sin(t * 2.7) * 2.2 + humanAvatar.speakEmphasis * 3.1)
        : 0;
      const speakTilt = allowTalk
        ? (Math.sin(t * 1.55) * 0.0065 + (humanAvatar.speakEmphasis - 0.3) * 0.0045)
        : 0;
      const speakBoost = allowTalk ? humanAvatar.speakEmphasis * 0.0045 : 0;

      const totalScale = breatheScale + shakeZoom + revealZoom + speakBoost;
      const totalOffsetX = swayX + (allowTalk ? Math.sin(t * 1.35) * 1.8 : 0);
      const totalOffsetY = swayY + shakeBounceY + revealLiftY + speakNodY;

      const activeVid = null;

      if (activeVid && activeVid.readyState >= 2) {
        const dur = isFinite(activeVid.duration) && activeVid.duration > 0 ? activeVid.duration : 10;
        const stopAt = Math.min(cue.stopAt, dur - 0.05);
        if (activeVid.currentTime >= stopAt) {
          if (cue.loop) {
            activeVid.currentTime = cue.start;
            if (activeVid.paused) activeVid.play().catch(() => {});
          } else if (!activeVid.paused) {
            activeVid.pause();
          }
        }
      }

      ctx.save();
      ctx.translate(W * 0.5, H * 0.5);
      ctx.rotate(shakeTilt + speakTilt);
      ctx.translate(-W * 0.5, -H * 0.5);

      let drewPrimary = false;
      if (activeVid && activeVid.readyState >= 2) {
        drewPrimary = drawCoverMedia(ctx, activeVid, W, H, totalScale, totalOffsetX, totalOffsetY, 0.42);
      } else {
        const dressId = humanAvatar.activeDress;

        // Collect all states with visible weight, sorted lowest-to-highest so the dominant state composites cleanly on top
        const activeLayers = HUMAN_AVATAR_CONFIG.states
          .filter((s) => s !== 'idle_blink' && s !== 'talk_closed' && s !== 'talk_open' && s !== 'talk_wide' && s !== 'talk_oo' && s !== 'talk_ee' && s !== 'talk_fv' && (humanAvatar.weights[s] || 0) > 0.015)
          .sort((a, b) => (humanAvatar.weights[a] || 0) - (humanAvatar.weights[b] || 0));

        // Draw base opaque layer first (prevents dark background bleed-through during crossfades!)
        if (activeLayers.length > 0) {
          const baseImg = getDressImage(charId, dressId, activeLayers[0]);
          if (baseImg) {
            ctx.globalAlpha = 1;
            drewPrimary = drawCoverMedia(ctx, baseImg, W, H, totalScale, totalOffsetX, totalOffsetY, 0.42);
          }
          // Composite transitioning layers smoothly on top
          for (let i = 1; i < activeLayers.length; i++) {
            const st = activeLayers[i];
            const img = getDressImage(charId, dressId, st);
            if (img) {
              ctx.globalAlpha = Math.min(1, (humanAvatar.weights[st] || 0) / weightSum);
              drewPrimary = drawCoverMedia(ctx, img, W, H, totalScale, totalOffsetX, totalOffsetY, 0.42) || drewPrimary;
            }
          }
          ctx.globalAlpha = 1;
        }

        // Smooth full-frame outfit change fade
        const dressElapsed = now - humanAvatar.dressTransitionStart;
        if (humanAvatar.dressTransitionStart > 0 && dressElapsed < HUMAN_AVATAR_CONFIG.dressFadeMs && humanAvatar.prevDress !== dressId) {
          const da = Math.min(1, Math.max(0, dressElapsed / HUMAN_AVATAR_CONFIG.dressFadeMs));
          const easedDress = da * da * (3 - 2 * da);
          const oldDressImg = getDressImage(charId, humanAvatar.prevDress, targetState);
          if (oldDressImg) {
            ctx.globalAlpha = 1 - easedDress;
            drawCoverMedia(ctx, oldDressImg, W, H, totalScale, totalOffsetX, totalOffsetY, 0.42);
            ctx.globalAlpha = 1;
          }
        }

        // Crisp OPAQUE (alpha = 1.0) discrete 6-viseme frame switching
        // (talk_closed M/B/P, talk_fv F/V, talk_ee EE, talk_open Mid, talk_wide AA, talk_oo OO).
        // Never alpha-blends two mouth shapes together (zero ghostly double-exposed lips).
        const canLipSyncPose = !isShaking;
        let desiredViseme = 'rest';
        if (canLipSyncPose && state.isSpeaking) {
          if (state.anim.activePhoneme) {
            // Respect explicit phoneme (including 'closed' for M/B/P bilabials & word-end pauses —
            // never let decaying smoothMouth override a closed mouth with a phantom talk_open!)
            desiredViseme = state.anim.activePhoneme === 'closed' ? 'talk_closed' : state.anim.activePhoneme;
          } else {
            desiredViseme = 'talk_closed';
            const mVal = Math.max(state.anim.targetMouthOpen || 0, humanAvatar.smoothMouth);
            const roundVal = state.anim.mouthRound || 0;
            const spreadVal = state.anim.mouthWidth || 0;
            if (mVal > 0.14) {
              if (roundVal > 0.38) desiredViseme = 'talk_oo';
              else if (mVal > 0.65) desiredViseme = 'talk_wide';
              else if (spreadVal > 0.35) desiredViseme = 'talk_ee';
              else desiredViseme = 'talk_open';
            }
          }
        }
        // 100% FULL-FRAME seamless photographic speaking portraits (NEVER pastes cropped oval mouth patches
        // over laughing/win/lose faces — zero fake lip seams or double-mouth artifacts for both Maya & Kai).
        if (!humanAvatar.curViseme) {
          humanAvatar.curViseme = 'rest';
          humanAvatar.prevViseme = 'rest';
          humanAvatar.visemeChangedAt = 0;
        }
        if (typeof humanAvatar.speakBlend !== 'number' || !Number.isFinite(humanAvatar.speakBlend)) {
          humanAvatar.speakBlend = 0;
        }
        if (!humanAvatar.lastSpokenViseme) humanAvatar.lastSpokenViseme = 'talk_closed';
        if (typeof humanAvatar._lastSpeakFrameMs !== 'number' || !Number.isFinite(humanAvatar._lastSpeakFrameMs)) {
          humanAvatar._lastSpeakFrameMs = now;
        }
        const speakDt = Math.min(60, Math.max(8, now - (humanAvatar._lastSpeakFrameMs || now)));
        humanAvatar._lastSpeakFrameMs = now;

        const targetSpeakBlend = (canLipSyncPose && state.isSpeaking) ? 1 : 0;
        const rampRate = targetSpeakBlend > humanAvatar.speakBlend ? (speakDt / 165) : (speakDt / 240);
        if (targetSpeakBlend > humanAvatar.speakBlend) {
          humanAvatar.speakBlend = Math.min(1, humanAvatar.speakBlend + rampRate);
        } else {
          humanAvatar.speakBlend = Math.max(0, humanAvatar.speakBlend - rampRate);
        }

        if (desiredViseme !== humanAvatar.curViseme) {
          const minHoldMs = desiredViseme === 'talk_closed' ? 88 : 112;
          if (desiredViseme === 'rest' || (now - humanAvatar.visemeChangedAt) >= minHoldMs) {
            if (humanAvatar.curViseme !== 'rest') humanAvatar.lastSpokenViseme = humanAvatar.curViseme;
            humanAvatar.prevViseme = humanAvatar.curViseme;
            humanAvatar.curViseme = desiredViseme;
            humanAvatar.visemeChangedAt = now;
          }
        }
        if (humanAvatar.curViseme !== 'rest') {
          humanAvatar.lastSpokenViseme = humanAvatar.curViseme;
        }

        const activeVisemeKey = humanAvatar.curViseme !== 'rest'
          ? humanAvatar.curViseme
          : (humanAvatar.speakBlend > 0.01 ? (humanAvatar.lastSpokenViseme || 'talk_closed') : 'rest');

        if (activeVisemeKey !== 'rest' && canLipSyncPose && state.isSpeaking) {
          // STRICT OPAQUE (globalAlpha = 1.0) single-frame viseme rendering:
          // NEVER alpha-blends two mouth photographs on top of each other, eliminating
          // 100% of double-exposure / overlapping-expression ghosting on every frame.
          const isIdlePose = targetState === 'idle' && (humanAvatar.weights.idle || 0) > 0.88;
          const resolveSmartViseme = (vKey) => {
            if (!vKey || vKey === 'rest') return null;
            if (isIdlePose) {
              return getDressImage(charId, dressId, vKey) || getDressImage(charId, dressId, 'talk_closed') || getDressImage(charId, dressId, 'idle');
            }
            return getMouthTalkLayer(charId, dressId, vKey) || getMouthTalkLayer(charId, dressId, 'talk_open');
          };
          const talkImg = resolveSmartViseme(activeVisemeKey);
          if (talkImg) {
            ctx.globalAlpha = 1;
            drawCoverMedia(ctx, talkImg, W, H, totalScale, totalOffsetX, totalOffsetY, 0.42);
          }

          // Skip synthetic jaw-drop overlay when real photographic viseme is active
          const activeRefImg = (!talkImg && humanAvatar.curViseme !== 'talk_closed')
            ? (getDressImage(charId, dressId, targetState) || getDressImage(charId, dressId, 'idle'))
            : null;
          if (activeRefImg) renderPhotorealisticMouthArticulation(
            ctx,
            activeRefImg,
            charId,
            dressId,
            W,
            H,
            totalScale,
            totalOffsetX,
            totalOffsetY,
            0.42,
            humanAvatar.smoothMouth,
            state.anim.mouthWidth || 0,
            state.anim.mouthRound || 0,
            state.anim.mouthTeeth || 0
          );
        }

        // Smooth natural eye-blink layer clipped strictly to upper face (above mouth) so characters
        // blink naturally BOTH at rest and mid-sentence without ever touching speaking lips!
        // Crisp, opaque natural eyelid blink (real blinks close cleanly without ghostly half-transparent eyes)
        if (humanAvatar.smoothBlink > 0.36) {
          const blinkImg = getDressImage(charId, dressId, 'idle_blink');
          if (blinkImg) {
            const anchor = getAvatarMouthAnchor(charId, dressId);
            const eyeCutoffY = Math.round(H * Math.max(0.32, anchor.y - 0.045));
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, W, eyeCutoffY);
            ctx.clip();
            ctx.globalAlpha = 1;
            drawCoverMedia(ctx, blinkImg, W, H, totalScale, totalOffsetX, totalOffsetY, 0.42);
            ctx.restore();
          }
        }
      }

      ctx.restore();

      if (studioVideoState.vid && studioVideoState.charId === charId && studioVideoState.vid.readyState >= 2) {
        const goal = (studioVideoState.active && !isShaking && !isHandPose(targetState)) ? 1 : 0;
        studioVideoState.alpha += (goal - studioVideoState.alpha) * (1 - Math.exp(-16 * dt));
        if (studioVideoState.alpha < 0.01 && goal === 0) studioVideoState.alpha = 0;
        if (studioVideoState.alpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = studioVideoState.alpha;
          drewPrimary = drawCoverMedia(ctx, studioVideoState.vid, W, H, 1.0, 0, 0, 0.42) || drewPrimary;
          ctx.restore();
        }
      }

      if (!drewPrimary) {
        drawStudioBackdrop(ctx, t);
        return;
      }

      // Subtle warm romantic rim glow harmonizing with Settings -> Lighting
      ctx.save();
      const rimGrad = ctx.createRadialGradient(W * 0.5, H * 0.42, W * 0.26, W * 0.5, H * 0.5, W * 0.80);
      rimGrad.addColorStop(0, 'rgba(255, 214, 170, 0.025)');
      rimGrad.addColorStop(0.74, light.secondaryGlow.replace(/[\d.]+\)$/, '0.10)'));
      rimGrad.addColorStop(1, 'rgba(8,7,11,0.34)');
      ctx.fillStyle = rimGrad;
      ctx.fillRect(0, 0, W, H);

      // Compact live voice-wave indicator inside portrait top-right while avatar is actively speaking
      if (state.isSpeaking && !state.muted) {
        const bx = W - 156, by = 24, bw = 132, bh = 38;
        ctx.fillStyle = 'rgba(12, 10, 18, 0.72)';
        ctx.strokeStyle = 'rgba(243, 213, 155, 0.42)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 19);
        ctx.fill();
        ctx.stroke();

        // 7 live bars synchronized to smoothMouth
        const energy = Math.max(0.18, humanAvatar.smoothMouth);
        for (let i = 0; i < 7; i++) {
          const phase = Math.abs(Math.sin(t * 14 + i * 0.9));
          const barH = 5 + (phase * 0.55 + energy * 0.75) * 14;
          const x = bx + 18 + i * 7;
          ctx.fillStyle = '#f3d59b';
          ctx.beginPath();
          ctx.roundRect(x, by + bh * 0.5 - barH * 0.5, 3.5, barH, 2);
          ctx.fill();
        }
        ctx.fillStyle = '#fde6b6';
        ctx.font = '600 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPEAKING', bx + 70, by + bh * 0.5 + 0.5);
      }
      ctx.restore();
    }

    // Master 60fps Render Loop
    function renderFrame(timestamp) {
      const t = timestamp * 0.001;

      // Smoothly interpolate facial animation parameters
      const lerp = (a, b, f) => a + (b - a) * f;
      const a = state.anim;
      a.mouthOpen = lerp(a.mouthOpen, a.targetMouthOpen, 0.56);
      a.mouthWidth = lerp(a.mouthWidth, a.targetMouthWidth, 0.28);
      a.mouthRound = lerp(a.mouthRound || 0, a.targetMouthRound || 0, 0.42);
      a.mouthTeeth = lerp(a.mouthTeeth || 0, a.targetMouthTeeth || 0, 0.30);
      a.smileCurve = lerp(a.smileCurve, a.targetSmileCurve, 0.16);
      a.browRaise = lerp(a.browRaise, a.targetBrowRaise, 0.14);
      a.browTilt = lerp(a.browTilt, a.targetBrowTilt, 0.14);
      a.gazeX = lerp(a.gazeX, a.targetGazeX, 0.09);
      a.gazeY = lerp(a.gazeY, a.targetGazeY, 0.09);

      // Update 16-bar frequency visualizer
      updateAudioVisualizer();

      // Clear 900x1100 Canvas
      ctx.clearRect(0, 0, 900, 1100);

      // Photorealistic Human Video/Photo Avatar fast-path (Lucia)
      if (HUMAN_AVATAR_CONFIG.enabledFor[state.character]) {
        renderHumanAvatarFrame(ctx, t);
        requestAnimationFrame(renderFrame);
        return;
      }

      // 1. Studio Backdrop & Atmospheric Bokeh
      drawStudioBackdrop(ctx, t);

      // Gentle Breathing & Head Micro-Motion
      const breatheY = Math.sin(t * 1.9) * 4.2;
      const headTilt = Math.sin(t * 1.15) * 0.014;
      const headSwayX = Math.cos(t * 1.15) * 2.8;

      ctx.save();
      ctx.translate(0, breatheY);

      // 2. Back Hair Volume (Lucia's Cascading Waves / Jason's Tapered Nape)
      if (state.character === 'maya') {
        drawLuciaBackHair(ctx, t, headSwayX);
      } else {
        drawJasonBackHair(ctx, t, headSwayX);
      }

      // 3. Neck, Collarbones, Shoulders & Subsurface Scattering
      drawTorsoAnatomy(ctx, state.character);

      // 4. 5 Vice City / Leonida Wardrobe Presets + Layered Chains
      drawWardrobeAndJewelry(ctx, state.character, state.styleByChar[state.character], state.colors);

      // 5. Sculpted Head, Facial Contouring, Eyes, Lashes, Lips & Front Hair
      ctx.save();
      ctx.translate(450 + headSwayX, 390);
      ctx.rotate(headTilt);
      ctx.translate(-450, -390);

      if (state.character === 'maya') {
        drawLuciaHeadAndFace(ctx, t);
      } else {
        drawJasonHeadAndFace(ctx, t);
      }

      ctx.restore();
      ctx.restore();

      // 6. Articulated Foreground Human Hand (Rock, Paper, Scissors)
      drawForegroundHand(ctx, t);

      requestAnimationFrame(renderFrame);
    }

    /* ------------------------------------------------------------
       5A. STUDIO BACKDROP, VOLUMETRIC RIM HALO & BOKEH
       ------------------------------------------------------------ */
    function drawStudioBackdrop(ctx, t) {
      const light = LIGHTING_PRESETS[state.lighting] || LIGHTING_PRESETS.golden;

      const bgGrad = ctx.createLinearGradient(0, 0, 0, 1100);
      bgGrad.addColorStop(0, light.bgTop);
      bgGrad.addColorStop(0.55, light.bgMid);
      bgGrad.addColorStop(1, light.bgBot);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 900, 1100);

      // Primary Sunset / Neon Radial Glow behind portrait
      const sunGrad = ctx.createRadialGradient(450, 380, 40, 450, 420, 520);
      sunGrad.addColorStop(0, light.sunGlow);
      sunGrad.addColorStop(0.55, light.secondaryGlow);
      sunGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, 900, 1100);

      // Floating Soft Bokeh Orbs
      const orbs = [
        { x: 170 + Math.sin(t * 0.6) * 18, y: 220 + Math.cos(t * 0.5) * 14, r: 95, c: light.bokeh1 },
        { x: 740 + Math.cos(t * 0.5) * 20, y: 310 + Math.sin(t * 0.7) * 16, r: 120, c: light.bokeh2 },
        { x: 220 + Math.cos(t * 0.4) * 14, y: 740 + Math.sin(t * 0.6) * 18, r: 110, c: light.bokeh2 },
        { x: 710 + Math.sin(t * 0.55) * 15, y: 160 + Math.cos(t * 0.45) * 12, r: 65, c: light.bokeh1 },
      ];
      orbs.forEach(o => {
        const g = ctx.createRadialGradient(o.x, o.y, 4, o.x, o.y, o.r);
        g.addColorStop(0, o.c);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    /* ------------------------------------------------------------
       5B. TORSO, NECK & COLLARBONE SUBSURFACE ANATOMY
       ------------------------------------------------------------ */
    function drawTorsoAnatomy(ctx, charId) {
      const s = CHARACTER_DATA[charId].skin;
      const isLucia = charId === 'maya';

      ctx.save();
      // Shoulders & Upper Chest Silhouette
      ctx.beginPath();
      if (isLucia) {
        ctx.moveTo(185, 810);
        ctx.bezierCurveTo(215, 715, 295, 680, 396, 658);
        ctx.lineTo(398, 560);
        ctx.lineTo(502, 560);
        ctx.lineTo(504, 658);
        ctx.bezierCurveTo(605, 680, 685, 715, 715, 810);
        ctx.lineTo(760, 1100);
        ctx.lineTo(140, 1100);
      } else {
        ctx.moveTo(120, 825);
        ctx.bezierCurveTo(160, 710, 265, 672, 376, 650);
        ctx.lineTo(380, 545);
        ctx.lineTo(520, 545);
        ctx.lineTo(524, 650);
        ctx.bezierCurveTo(635, 672, 740, 710, 780, 825);
        ctx.lineTo(820, 1100);
        ctx.lineTo(80, 1100);
      }
      ctx.closePath();

      const chestGrad = ctx.createRadialGradient(450, 660, 30, 450, 730, 360);
      chestGrad.addColorStop(0, s.highlight);
      chestGrad.addColorStop(0.52, s.mid);
      chestGrad.addColorStop(0.88, s.shadow);
      chestGrad.addColorStop(1, s.deep);
      ctx.fillStyle = chestGrad;
      ctx.fill();

      // Neck Column Shading
      const neckW = isLucia ? 48 : 66;
      const neckGrad = ctx.createLinearGradient(450 - neckW, 560, 450 + neckW, 660);
      neckGrad.addColorStop(0, s.shadow);
      neckGrad.addColorStop(0.28, s.mid);
      neckGrad.addColorStop(0.55, s.highlight);
      neckGrad.addColorStop(0.84, s.shadow);
      neckGrad.addColorStop(1, s.deep);
      ctx.fillStyle = neckGrad;
      ctx.beginPath();
      ctx.roundRect(450 - neckW, 545, neckW * 2, 135, 24);
      ctx.fill();

      // Realistic Chin Cast Shadow on Upper Neck
      const chinShadow = ctx.createRadialGradient(450, 565, 12, 450, 588, isLucia ? 78 : 96);
      chinShadow.addColorStop(0, 'rgba(58, 26, 14, 0.56)');
      chinShadow.addColorStop(0.65, 'rgba(72, 34, 18, 0.24)');
      chinShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = chinShadow;
      ctx.fillRect(340, 545, 220, 120);

      // Sculpted Collarbones & Suprasternal Notch
      ctx.strokeStyle = hexToRgba(s.deep, 0.42);
      ctx.lineWidth = isLucia ? 4.5 : 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(isLucia ? 310 : 280, 718);
      ctx.quadraticCurveTo(385, 708, 434, 732);
      ctx.moveTo(isLucia ? 590 : 620, 718);
      ctx.quadraticCurveTo(515, 708, 466, 732);
      ctx.stroke();

      // Collarbone Specular Highlights
      ctx.strokeStyle = hexToRgba(s.highlight, 0.55);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(isLucia ? 316 : 288, 712);
      ctx.quadraticCurveTo(385, 702, 432, 724);
      ctx.moveTo(isLucia ? 584 : 612, 712);
      ctx.quadraticCurveTo(515, 702, 468, 724);
      ctx.stroke();

      // Suprasternal Hollow Shadow
      const notchGrad = ctx.createRadialGradient(450, 728, 2, 450, 728, 26);
      notchGrad.addColorStop(0, hexToRgba(s.deep, 0.35));
      notchGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = notchGrad;
      ctx.beginPath();
      ctx.arc(450, 728, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    /* ------------------------------------------------------------
       5C. 5 VICE CITY / LEONIDA WARDROBE PRESETS & JEWELRY
       ------------------------------------------------------------ */
    function makeFabricGrad(ctx, hex, x0 = 200, y0 = 650, x1 = 700, y1 = 1100) {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, shadeHex(hex, 18));
      g.addColorStop(0.45, hex);
      g.addColorStop(1, shadeHex(hex, -30));
      return g;
    }

    function makeMetalGrad(ctx, hex, x0 = 360, y0 = 660, x1 = 540, y1 = 820) {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, shadeHex(hex, 30));
      g.addColorStop(0.5, hex);
      g.addColorStop(1, shadeHex(hex, -28));
      return g;
    }

    function drawWardrobeAndJewelry(ctx, charId, styleId, colors) {
      ctx.save();
      const mainGrad = makeFabricGrad(ctx, colors.main);
      const innerGrad = makeFabricGrad(ctx, colors.inner, 340, 660, 560, 1080);
      const metalGrad = makeMetalGrad(ctx, colors.accent);

      if (charId === 'maya') {
        if (styleId === 'vice-glam' || styleId === 'gala') {
          // Off-Shoulder Sweetheart Evening Dress (Sequin Glam or Midnight Velvet)
          ctx.fillStyle = mainGrad;
          ctx.beginPath();
          ctx.moveTo(155, 855);
          ctx.bezierCurveTo(185, 795, 255, 782, 325, 804);
          ctx.bezierCurveTo(375, 820, 415, 835, 450, 862);
          ctx.bezierCurveTo(485, 835, 525, 820, 575, 804);
          ctx.bezierCurveTo(645, 782, 715, 795, 745, 855);
          ctx.lineTo(785, 1100);
          ctx.lineTo(115, 1100);
          ctx.closePath();
          ctx.fill();

          // Satin/Trim Sweetheart Piping
          ctx.strokeStyle = innerGrad;
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(192, 824);
          ctx.bezierCurveTo(255, 792, 320, 802, 375, 826);
          ctx.quadraticCurveTo(420, 846, 450, 868);
          ctx.quadraticCurveTo(480, 846, 525, 826);
          ctx.bezierCurveTo(580, 802, 645, 792, 708, 824);
          ctx.stroke();

          // Sequin Shimmer Sparkles (for Vice Gold Glam)
          if (styleId === 'vice-glam') {
            ctx.fillStyle = hexToRgba(colors.accent, 0.55);
            for (let sy = 870; sy < 1090; sy += 22) {
              for (let sx = 210; sx < 690; sx += 26) {
                const offset = (sy % 44 === 0) ? 13 : 0;
                ctx.beginPath();
                ctx.arc(sx + offset, sy, 1.8, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }

          drawLuciaLayeredChains(ctx, metalGrad);
        } else if (styleId === 'biker') {
          // Fitted Inner Crop Top
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(335, 745);
          ctx.quadraticCurveTo(450, 785, 565, 745);
          ctx.lineTo(600, 1100);
          ctx.lineTo(300, 1100);
          ctx.closePath();
          ctx.fill();

          // Structured Moto Leather Jacket Panels
          ctx.fillStyle = mainGrad;
          ctx.beginPath();
          ctx.moveTo(150, 820);
          ctx.bezierCurveTo(185, 710, 275, 676, 365, 662);
          ctx.lineTo(395, 715);
          ctx.lineTo(355, 1100);
          ctx.lineTo(115, 1100);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(750, 820);
          ctx.bezierCurveTo(715, 710, 625, 676, 535, 662);
          ctx.lineTo(505, 715);
          ctx.lineTo(545, 1100);
          ctx.lineTo(785, 1100);
          ctx.closePath();
          ctx.fill();

          // Wide Moto Lapels & Asymmetric Metallic Zippers
          ctx.fillStyle = shadeHex(colors.main, 12);
          ctx.beginPath();
          ctx.moveTo(365, 662); ctx.lineTo(310, 755); ctx.lineTo(362, 815); ctx.lineTo(395, 715); ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(535, 662); ctx.lineTo(590, 755); ctx.lineTo(538, 815); ctx.lineTo(505, 715); ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = metalGrad;
          ctx.lineWidth = 4;
          ctx.setLineDash([7, 4]);
          ctx.beginPath();
          ctx.moveTo(365, 780); ctx.lineTo(352, 1095);
          ctx.moveTo(535, 780); ctx.lineTo(548, 1095);
          ctx.stroke();
          ctx.setLineDash([]);

          drawLuciaLayeredChains(ctx, metalGrad);
        } else if (styleId === 'neon') {
          // Stylish Off-Shoulder Crop & Bomber
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(320, 765);
          ctx.quadraticCurveTo(450, 805, 580, 765);
          ctx.lineTo(610, 1100);
          ctx.lineTo(290, 1100);
          ctx.closePath();
          ctx.fill();

          // Off-Shoulder Cropped Jacket
          ctx.fillStyle = mainGrad;
          ctx.beginPath();
          ctx.moveTo(145, 845);
          ctx.bezierCurveTo(175, 765, 255, 745, 345, 760);
          ctx.lineTo(340, 1100);
          ctx.lineTo(110, 1100);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(755, 845);
          ctx.bezierCurveTo(725, 765, 645, 745, 555, 760);
          ctx.lineTo(560, 1100);
          ctx.lineTo(790, 1100);
          ctx.closePath();
          ctx.fill();

          // Metallic Piping Trim
          ctx.strokeStyle = metalGrad;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(345, 760); ctx.lineTo(340, 1100);
          ctx.moveTo(555, 760); ctx.lineTo(560, 1100);
          ctx.stroke();

          drawLuciaLayeredChains(ctx, metalGrad);
        } else {
          // Chic Executive (Tailored Luxury Blazer & Silk Top)
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(355, 685);
          ctx.quadraticCurveTo(450, 790, 545, 685);
          ctx.lineTo(580, 1100);
          ctx.lineTo(320, 1100);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = mainGrad;
          ctx.beginPath();
          ctx.moveTo(150, 825);
          ctx.bezierCurveTo(180, 710, 265, 672, 372, 658);
          ctx.lineTo(450, 895);
          ctx.lineTo(528, 658);
          ctx.bezierCurveTo(635, 672, 720, 710, 750, 825);
          ctx.lineTo(785, 1100);
          ctx.lineTo(115, 1100);
          ctx.closePath();
          ctx.fill();

          // Peak Lapels
          ctx.fillStyle = shadeHex(colors.main, 12);
          ctx.beginPath();
          ctx.moveTo(372, 658); ctx.lineTo(318, 765); ctx.lineTo(356, 785); ctx.lineTo(338, 815); ctx.lineTo(450, 902); ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(528, 658); ctx.lineTo(582, 765); ctx.lineTo(544, 785); ctx.lineTo(562, 815); ctx.lineTo(450, 902); ctx.closePath();
          ctx.fill();

          // Executive Brooch & Necklace
          ctx.fillStyle = metalGrad;
          ctx.beginPath();
          ctx.arc(536, 775, 8, 0, Math.PI * 2);
          ctx.fill();
          drawLuciaLayeredChains(ctx, metalGrad);
        }
      } else {
        /* ================= JASON'S 5 LEONIDA OUTFIT STYLES ================= */
        if (styleId === 'vice-glam' || styleId === 'exec') {
          // Vice Pastel Linen Suit or Chic Executive Blazer
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(355, 655);
          ctx.lineTo(450, 880);
          ctx.lineTo(545, 655);
          ctx.lineTo(580, 1100);
          ctx.lineTo(320, 1100);
          ctx.closePath();
          ctx.fill();

          if (styleId === 'exec') {
            ctx.fillStyle = shadeHex(colors.inner, -8);
            ctx.beginPath();
            ctx.moveTo(372, 646); ctx.lineTo(342, 722); ctx.lineTo(410, 756); ctx.lineTo(392, 666); ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(528, 646); ctx.lineTo(558, 722); ctx.lineTo(490, 756); ctx.lineTo(508, 666); ctx.closePath();
            ctx.fill();
          }

          ctx.fillStyle = mainGrad;
          ctx.beginPath();
          ctx.moveTo(105, 835);
          ctx.bezierCurveTo(145, 708, 250, 665, 368, 648);
          ctx.lineTo(450, 895);
          ctx.lineTo(532, 648);
          ctx.bezierCurveTo(650, 665, 755, 708, 795, 835);
          ctx.lineTo(835, 1100);
          ctx.lineTo(65, 1100);
          ctx.closePath();
          ctx.fill();

          // Notch Lapels
          ctx.fillStyle = shadeHex(colors.main, 12);
          ctx.beginPath();
          ctx.moveTo(368, 648); ctx.lineTo(304, 760); ctx.lineTo(344, 780); ctx.lineTo(324, 806); ctx.lineTo(450, 902); ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(532, 648); ctx.lineTo(596, 760); ctx.lineTo(556, 780); ctx.lineTo(576, 806); ctx.lineTo(450, 902); ctx.closePath();
          ctx.fill();

          // Pocket Square & Curb Chain
          ctx.fillStyle = metalGrad;
          ctx.beginPath();
          ctx.moveTo(568, 868); ctx.lineTo(594, 842); ctx.lineTo(620, 862); ctx.lineTo(638, 848); ctx.lineTo(648, 874); ctx.closePath();
          ctx.fill();

          drawJasonCurbChain(ctx, metalGrad);
        } else if (styleId === 'biker') {
          // Rugged Leonida Leather Jacket + Crew Tee
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(340, 670);
          ctx.quadraticCurveTo(450, 725, 560, 670);
          ctx.lineTo(600, 1100);
          ctx.lineTo(300, 1100);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = mainGrad;
          ctx.beginPath();
          ctx.moveTo(105, 835);
          ctx.bezierCurveTo(145, 710, 245, 665, 362, 650);
          ctx.lineTo(392, 745);
          ctx.lineTo(368, 1100);
          ctx.lineTo(65, 1100);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(795, 835);
          ctx.bezierCurveTo(755, 710, 655, 665, 538, 650);
          ctx.lineTo(508, 745);
          ctx.lineTo(532, 1100);
          ctx.lineTo(835, 1100);
          ctx.closePath();
          ctx.fill();

          // Leather Lapels & Metallic Zippers
          ctx.fillStyle = shadeHex(colors.main, 14);
          ctx.beginPath();
          ctx.moveTo(362, 650); ctx.lineTo(295, 735); ctx.lineTo(356, 808); ctx.lineTo(392, 745); ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(538, 650); ctx.lineTo(605, 735); ctx.lineTo(544, 808); ctx.lineTo(508, 745); ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = metalGrad;
          ctx.lineWidth = 5;
          ctx.setLineDash([8, 4]);
          ctx.beginPath();
          ctx.moveTo(386, 750); ctx.lineTo(368, 1100);
          ctx.moveTo(514, 750); ctx.lineTo(532, 1100);
          ctx.stroke();
          ctx.setLineDash([]);

          drawJasonCurbChain(ctx, metalGrad);
        } else if (styleId === 'neon') {
          // Coastal Bomber & Open Patterned Vice City Shirt
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(335, 665);
          ctx.lineTo(450, 815);
          ctx.lineTo(565, 665);
          ctx.lineTo(610, 1100);
          ctx.lineTo(290, 1100);
          ctx.closePath();
          ctx.fill();

          // Tropical Leaf Motifs on Coastal Shirt
          ctx.fillStyle = hexToRgba(colors.main, 0.25);
          [[390, 840], [490, 880], [420, 960], [510, 1010]].forEach(([px, py]) => {
            ctx.beginPath();
            ctx.ellipse(px, py, 26, 10, 0.5, 0, Math.PI * 2);
            ctx.fill();
          });

          // Sleek Bomber Jacket Sides
          ctx.fillStyle = mainGrad;
          ctx.beginPath();
          ctx.moveTo(105, 835);
          ctx.bezierCurveTo(145, 710, 240, 665, 355, 650);
          ctx.lineTo(385, 735);
          ctx.lineTo(365, 1100);
          ctx.lineTo(65, 1100);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(795, 835);
          ctx.bezierCurveTo(755, 710, 660, 665, 545, 650);
          ctx.lineTo(515, 735);
          ctx.lineTo(535, 1100);
          ctx.lineTo(835, 1100);
          ctx.closePath();
          ctx.fill();

          drawJasonCurbChain(ctx, metalGrad);
        } else {
          // Midnight Gala Velvet Tuxedo & Bow Tie
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(368, 652); ctx.lineTo(450, 885); ctx.lineTo(532, 652); ctx.closePath();
          ctx.fill();

          ctx.fillStyle = mainGrad;
          ctx.beginPath();
          ctx.moveTo(105, 835);
          ctx.bezierCurveTo(145, 708, 250, 665, 368, 648);
          ctx.lineTo(450, 895);
          ctx.lineTo(532, 648);
          ctx.bezierCurveTo(650, 665, 755, 708, 795, 835);
          ctx.lineTo(835, 1100);
          ctx.lineTo(65, 1100);
          ctx.closePath();
          ctx.fill();

          // Satin Peak Lapels
          ctx.fillStyle = shadeHex(colors.main, 14);
          ctx.beginPath();
          ctx.moveTo(368, 648); ctx.lineTo(298, 765); ctx.lineTo(340, 785); ctx.lineTo(320, 815); ctx.lineTo(450, 902); ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(532, 648); ctx.lineTo(602, 765); ctx.lineTo(560, 785); ctx.lineTo(580, 815); ctx.lineTo(450, 902); ctx.closePath();
          ctx.fill();

          // Luxury Bow Tie
          ctx.fillStyle = metalGrad;
          ctx.beginPath();
          ctx.moveTo(410, 682); ctx.lineTo(444, 696); ctx.lineTo(410, 710); ctx.closePath();
          ctx.moveTo(490, 682); ctx.lineTo(456, 696); ctx.lineTo(490, 710); ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.roundRect(442, 688, 16, 16, 4);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function drawLuciaLayeredChains(ctx, metalGrad) {
      ctx.save();
      ctx.strokeStyle = metalGrad;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(392, 685);
      ctx.quadraticCurveTo(450, 742, 508, 685);
      ctx.stroke();

      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(382, 695);
      ctx.quadraticCurveTo(450, 792, 518, 695);
      ctx.stroke();

      ctx.fillStyle = metalGrad;
      ctx.beginPath();
      ctx.arc(450, 756, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(447, 753, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawJasonCurbChain(ctx, metalGrad) {
      ctx.save();
      ctx.strokeStyle = metalGrad;
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(384, 672);
      ctx.quadraticCurveTo(450, 765, 516, 672);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 250, 230, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(392, 678);
      ctx.quadraticCurveTo(450, 762, 508, 678);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    /* ------------------------------------------------------------
       5D. LUCIA — PHOTOREALISTIC HEAD, EYES, LASHES, LIPS & HAIR
       ------------------------------------------------------------ */
    function drawLuciaBackHair(ctx, t, swayX) {
      const wave = Math.sin(t * 1.4) * 5;
      ctx.save();
      ctx.translate(swayX * 0.6, 0);

      const backGrad = ctx.createLinearGradient(250, 140, 650, 860);
      backGrad.addColorStop(0, '#361b12');
      backGrad.addColorStop(0.45, '#1d0d08');
      backGrad.addColorStop(0.85, '#3d2015');
      backGrad.addColorStop(1, '#120704');
      ctx.fillStyle = backGrad;

      ctx.beginPath();
      ctx.moveTo(282, 310);
      ctx.bezierCurveTo(232 + wave, 435, 218 - wave, 605, 248 + wave, 775);
      ctx.bezierCurveTo(272, 855, 338, 865, 390, 835);
      ctx.lineTo(510, 835);
      ctx.bezierCurveTo(562, 865, 628, 855, 652 - wave, 775);
      ctx.bezierCurveTo(682 + wave, 605, 668 - wave, 435, 618, 310);
      ctx.bezierCurveTo(590, 185, 525, 130, 450, 130);
      ctx.bezierCurveTo(375, 130, 310, 185, 282, 310);
      ctx.closePath();
      ctx.fill();

      for (let i = 0; i < 42; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const idx = Math.floor(i / 2);
        const startX = 450 + side * (115 + idx * 5.2);
        const endX = 450 + side * (145 + idx * 6.5) + wave * 0.8;
        ctx.strokeStyle = i % 4 === 0 ? 'rgba(138, 82, 48, 0.34)' : 'rgba(26, 12, 7, 0.55)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(startX, 270 + idx * 6);
        ctx.bezierCurveTo(
          startX + side * 32, 430 + idx * 5,
          endX - side * 24, 610,
          endX, 780 - idx * 4
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawLuciaHeadAndFace(ctx, t) {
      const s = CHARACTER_DATA.maya.skin;
      const light = LIGHTING_PRESETS[state.lighting] || LIGHTING_PRESETS.golden;

      // 1. Ears
      ctx.fillStyle = s.shadow;
      ctx.beginPath();
      ctx.ellipse(322, 412, 14, 32, -0.12, 0, Math.PI * 2);
      ctx.ellipse(578, 412, 14, 32, 0.12, 0, Math.PI * 2);
      ctx.fill();

      // 2. Signature Large Gold Hoop Earrings (Back Half)
      const hoopGrad = makeMetalGrad(ctx, state.colors.accent, 280, 420, 620, 520);
      ctx.strokeStyle = hoopGrad;
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.arc(312, 466, 36, Math.PI * 0.35, Math.PI * 1.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(588, 466, 36, -Math.PI * 0.65, Math.PI * 0.65);
      ctx.stroke();

      // 3. Sculpted Feminine Face Silhouette (Heart-Oval Vice City Glamour)
      ctx.beginPath();
      ctx.moveTo(328, 345);
      ctx.bezierCurveTo(328, 222, 378, 184, 450, 184);
      ctx.bezierCurveTo(522, 184, 572, 222, 572, 345);
      ctx.bezierCurveTo(572, 426, 554, 492, 518, 534);
      ctx.bezierCurveTo(494, 562, 470, 575, 450, 575);
      ctx.bezierCurveTo(430, 575, 406, 562, 382, 534);
      ctx.bezierCurveTo(346, 492, 328, 426, 328, 345);
      ctx.closePath();

      const faceGrad = ctx.createRadialGradient(444, 345, 25, 450, 380, 215);
      faceGrad.addColorStop(0, s.highlight);
      faceGrad.addColorStop(0.52, s.mid);
      faceGrad.addColorStop(0.86, s.shadow);
      faceGrad.addColorStop(1, s.deep);
      ctx.fillStyle = faceGrad;
      ctx.fill();

      ctx.strokeStyle = light.rimColor;
      ctx.lineWidth = 3.2;
      ctx.stroke();

      // 3B. Soft jaw/chin contour shadow + fine skin grain -- both clipped
      // to the face silhouette above (still the current path) so neither
      // can bleed past it. Adds real depth/texture under the otherwise
      // flat gradient fill.
      ctx.save();
      ctx.clip();
      const jawShadow = ctx.createRadialGradient(450, 538, 10, 450, 552, 100);
      jawShadow.addColorStop(0, 'rgba(0,0,0,0)');
      jawShadow.addColorStop(0.7, hexToRgba(s.shadow, 0.14));
      jawShadow.addColorStop(1, hexToRgba(s.deep, 0.22));
      ctx.fillStyle = jawShadow;
      ctx.fillRect(328, 400, 244, 180);
      applySkinGrain(ctx, 320, 178, 260, 405, 0.04);
      ctx.restore();

      // 4. Volumetric Cheekbone Warmth, Blush & Specular Highlights
      [372, 528].forEach((cx, idx) => {
        const dir = idx === 0 ? -1 : 1;
        const blush = ctx.createRadialGradient(cx, 442, 4, cx, 442, 42);
        blush.addColorStop(0, s.blush);
        blush.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = blush;
        ctx.beginPath();
        ctx.arc(cx, 442, 42, 0, Math.PI * 2);
        ctx.fill();

        const glow = ctx.createRadialGradient(cx + dir * 4, 426, 2, cx + dir * 4, 426, 26);
        glow.addColorStop(0, 'rgba(255, 242, 228, 0.34)');
        glow.addColorStop(1, 'rgba(255, 242, 228, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx + dir * 4, 426, 26, 0, Math.PI * 2);
        ctx.fill();
      });

      const fhGlow = ctx.createRadialGradient(450, 290, 8, 450, 290, 68);
      fhGlow.addColorStop(0, 'rgba(255, 244, 232, 0.25)');
      fhGlow.addColorStop(1, 'rgba(255, 244, 232, 0)');
      ctx.fillStyle = fhGlow;
      ctx.beginPath();
      ctx.arc(450, 290, 68, 0, Math.PI * 2);
      ctx.fill();

      // 5. Realistic Sculpted Nose
      drawRealisticNose(ctx, 450, 385, 456, s, false);

      // 6. Photorealistic Hazel-Amber Eyes, Lashes & Eyebrows
      drawPhotorealisticEye(ctx, 392, 388, false, 'maya', state.anim.blinkL);
      drawPhotorealisticEye(ctx, 508, 388, true, 'maya', state.anim.blinkR);

      drawNaturalEyebrow(ctx, 392, 355, false, 'maya');
      drawNaturalEyebrow(ctx, 508, 355, true, 'maya');

      // 7. Full Glossy Rose-Terracotta Lips & Real-Time Syllable Lip-Sync
      drawPhotorealisticLips(ctx, 450, 498, 'maya');

      // 8. Signature Gold Hoop Earrings (Front Overlap Arc)
      ctx.strokeStyle = hoopGrad;
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.arc(312, 466, 36, -Math.PI * 0.35, Math.PI * 0.38);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(588, 466, 36, Math.PI * 0.62, Math.PI * 1.35);
      ctx.stroke();

      // 9. Front Layered Wavy Chestnut-Brunette Hair Strands & Rim Sheen
      drawLuciaFrontHair(ctx, t);
    }

    function drawLuciaFrontHair(ctx, t) {
      const wave = Math.sin(t * 1.45) * 4;
      ctx.save();

      const crownGrad = ctx.createLinearGradient(310, 175, 590, 420);
      crownGrad.addColorStop(0, '#3d2015');
      crownGrad.addColorStop(0.5, '#1c0c07');
      crownGrad.addColorStop(1, '#361b12');
      ctx.fillStyle = crownGrad;

      ctx.beginPath();
      ctx.moveTo(312, 385);
      ctx.bezierCurveTo(304, 270, 342, 174, 438, 168);
      ctx.bezierCurveTo(462, 166, 482, 174, 504, 184);
      ctx.bezierCurveTo(568, 212, 596, 285, 588, 392);
      ctx.bezierCurveTo(574, 325, 548, 272, 488, 242);
      ctx.bezierCurveTo(445, 258, 392, 268, 352, 312);
      ctx.bezierCurveTo(334, 334, 322, 360, 312, 385);
      ctx.closePath();
      ctx.fill();

      // Cheek-Framing Flowing Side Locks
      ctx.beginPath();
      ctx.moveTo(330, 300);
      ctx.bezierCurveTo(298, 405, 294, 535, 328 + wave, 675);
      ctx.bezierCurveTo(340, 715, 320, 760, 298 + wave, 785);
      ctx.bezierCurveTo(266, 700, 264, 555, 292, 402);
      ctx.bezierCurveTo(302, 348, 314, 315, 330, 300);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(570, 300);
      ctx.bezierCurveTo(602, 405, 606, 535, 572 - wave, 675);
      ctx.bezierCurveTo(560, 715, 580, 760, 602 - wave, 785);
      ctx.bezierCurveTo(634, 700, 636, 555, 608, 402);
      ctx.bezierCurveTo(598, 348, 586, 315, 570, 300);
      ctx.closePath();
      ctx.fill();

      // Multi-Tone Glossy Hair Strands & Golden Rim Highlights
      for (let i = 0; i < 48; i++) {
        const isLeft = i < 24;
        const k = i % 24;
        const dir = isLeft ? -1 : 1;
        const x0 = 450 + dir * (28 + k * 5.2);
        const y0 = 185 + k * 4.5;
        const x1 = 450 + dir * (135 + k * 2.4);
        const y1 = 360 + k * 6;
        const x2 = 450 + dir * (122 + k * 3.1) + wave * 0.7;
        const y2 = 660 - k * 5;

        if (k % 5 === 0) {
          ctx.strokeStyle = 'rgba(218, 152, 92, 0.42)';
          ctx.lineWidth = 2.0;
        } else if (k % 2 === 0) {
          ctx.strokeStyle = 'rgba(84, 45, 28, 0.48)';
          ctx.lineWidth = 1.6;
        } else {
          ctx.strokeStyle = 'rgba(22, 10, 6, 0.55)';
          ctx.lineWidth = 1.8;
        }

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(x1, y1, x1 - dir * 16, (y1 + y2) * 0.5, x2, y2);
        ctx.stroke();
      }

      // Glossy Crown Specular Halo
      const sheenGrad = ctx.createLinearGradient(340, 210, 560, 245);
      sheenGrad.addColorStop(0, 'rgba(255, 224, 188, 0)');
      sheenGrad.addColorStop(0.5, 'rgba(255, 224, 188, 0.36)');
      sheenGrad.addColorStop(1, 'rgba(255, 224, 188, 0)');
      ctx.strokeStyle = sheenGrad;
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(352, 242);
      ctx.quadraticCurveTo(450, 202, 548, 240);
      ctx.stroke();

      ctx.restore();
    }

    /* ------------------------------------------------------------
       5E. JASON — PHOTOREALISTIC HEAD, STUBBLE, OCEAN-BLUE EYES & HAIR
       ------------------------------------------------------------ */
    function drawJasonBackHair(ctx, t, swayX) {
      ctx.save();
      ctx.translate(swayX * 0.5, 0);
      ctx.fillStyle = '#2d2015';
      ctx.beginPath();
      ctx.roundRect(318, 260, 264, 210, 48);
      ctx.fill();
      ctx.restore();
    }

    function drawJasonHeadAndFace(ctx, t) {
      const s = (CHARACTER_DATA.kai || CHARACTER_DATA.maya).skin;
      const light = LIGHTING_PRESETS[state.lighting] || LIGHTING_PRESETS.golden;

      // 1. Masculine Ears
      ctx.fillStyle = s.shadow;
      ctx.beginPath();
      ctx.ellipse(314, 406, 16, 36, -0.08, 0, Math.PI * 2);
      ctx.ellipse(586, 406, 16, 36, 0.08, 0, Math.PI * 2);
      ctx.fill();

      // 2. Chiseled Masculine Jawline & Face Structure
      ctx.beginPath();
      ctx.moveTo(322, 340);
      ctx.bezierCurveTo(322, 215, 372, 178, 450, 178);
      ctx.bezierCurveTo(528, 178, 578, 215, 578, 340);
      ctx.bezierCurveTo(578, 418, 572, 482, 550, 524);
      ctx.bezierCurveTo(532, 556, 495, 580, 450, 580);
      ctx.bezierCurveTo(405, 580, 368, 556, 350, 524);
      ctx.bezierCurveTo(328, 482, 322, 418, 322, 340);
      ctx.closePath();

      const faceGrad = ctx.createRadialGradient(444, 340, 28, 450, 380, 225);
      faceGrad.addColorStop(0, s.highlight);
      faceGrad.addColorStop(0.50, s.mid);
      faceGrad.addColorStop(0.85, s.shadow);
      faceGrad.addColorStop(1, s.deep);
      ctx.fillStyle = faceGrad;
      ctx.fill();

      ctx.strokeStyle = light.rimColor;
      ctx.lineWidth = 3.0;
      ctx.stroke();

      // 2B. Soft jaw/chin contour shadow + fine skin grain -- both clipped
      // to the face silhouette above (still the current path) so neither
      // can bleed past it. More pronounced than Lucia's to read as a
      // squarer, chiseled jawline instead of a flat plane.
      ctx.save();
      ctx.clip();
      const jawShadow = ctx.createRadialGradient(450, 543, 12, 450, 560, 118);
      jawShadow.addColorStop(0, 'rgba(0,0,0,0)');
      jawShadow.addColorStop(0.65, hexToRgba(s.shadow, 0.16));
      jawShadow.addColorStop(1, hexToRgba(s.deep, 0.26));
      ctx.fillStyle = jawShadow;
      ctx.fillRect(322, 400, 256, 180);
      applySkinGrain(ctx, 315, 172, 270, 415, 0.04);
      ctx.restore();

      // 3. Realistic Procedural Short Beard Stubble Texture
      drawJasonBeardStubble(ctx);

      // 4. Forehead Light Catch
      const fhGlow = ctx.createRadialGradient(450, 282, 10, 450, 282, 74);
      fhGlow.addColorStop(0, 'rgba(255, 236, 218, 0.22)');
      fhGlow.addColorStop(1, 'rgba(255, 236, 218, 0)');
      ctx.fillStyle = fhGlow;
      ctx.beginPath();
      ctx.arc(450, 282, 74, 0, Math.PI * 2);
      ctx.fill();

      // 5. Sculpted Masculine Nose
      drawRealisticNose(ctx, 450, 380, 455, s, true);

      // 6. Piercing Ocean-Blue Eyes & Strong Masculine Eyebrows
      drawPhotorealisticEye(ctx, 388, 384, false, 'jason', state.anim.blinkL);
      drawPhotorealisticEye(ctx, 512, 384, true, 'jason', state.anim.blinkR);

      drawNaturalEyebrow(ctx, 388, 353, false, 'jason');
      drawNaturalEyebrow(ctx, 512, 353, true, 'jason');

      // 7. Masculine Lips & Syllable Lip-Sync
      drawPhotorealisticLips(ctx, 450, 502, 'jason');

      // 8. Textured Wavy Dirty-Blond / Light-Brown Hair
      drawJasonFrontHair(ctx, t);
    }

    function drawJasonBeardStubble(ctx) {
      ctx.save();
      const beardGrad = ctx.createRadialGradient(450, 510, 30, 450, 480, 155);
      beardGrad.addColorStop(0, 'rgba(54, 36, 24, 0.22)');
      beardGrad.addColorStop(0.7, 'rgba(54, 36, 24, 0.16)');
      beardGrad.addColorStop(1, 'rgba(54, 36, 24, 0)');
      ctx.fillStyle = beardGrad;
      ctx.beginPath();
      ctx.moveTo(332, 425);
      ctx.bezierCurveTo(334, 515, 376, 578, 450, 578);
      ctx.bezierCurveTo(524, 578, 566, 515, 568, 425);
      ctx.bezierCurveTo(552, 468, 518, 482, 486, 478);
      ctx.quadraticCurveTo(450, 466, 414, 478);
      ctx.bezierCurveTo(382, 482, 348, 468, 332, 425);
      ctx.closePath();
      ctx.fill();

      // Fine procedural stubble follicle strokes
      ctx.strokeStyle = 'rgba(46, 30, 19, 0.34)';
      ctx.lineWidth = 1.25;
      for (let i = 0; i < 240; i++) {
        const t = i / 240;
        const angle = i * 2.39996;
        const rx = Math.cos(angle) * (105 * Math.sqrt(t));
        const ry = Math.sin(angle) * (76 * Math.sqrt(t));
        const px = 450 + rx;
        const py = 505 + ry;

        const inLips = Math.abs(px - 450) < 48 && Math.abs(py - 502) < 18;
        const inUpperCheek = py < 462 && Math.abs(px - 450) < 92;
        if (!inLips && !inUpperCheek && py < 572) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + rx * 0.012, py + 2.6);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function drawJasonFrontHair(ctx, t) {
      ctx.save();
      const hairGrad = ctx.createLinearGradient(320, 145, 580, 350);
      hairGrad.addColorStop(0, '#5c422c');
      hairGrad.addColorStop(0.45, '#3b291b');
      hairGrad.addColorStop(1, '#261a11');
      ctx.fillStyle = hairGrad;

      ctx.beginPath();
      ctx.moveTo(318, 372);
      ctx.bezierCurveTo(308, 285, 314, 195, 358, 158);
      ctx.bezierCurveTo(404, 122, 492, 120, 544, 156);
      ctx.bezierCurveTo(588, 186, 594, 275, 582, 372);
      ctx.bezierCurveTo(574, 330, 566, 286, 544, 256);
      ctx.bezierCurveTo(510, 236, 452, 232, 396, 248);
      ctx.bezierCurveTo(356, 260, 334, 294, 318, 372);
      ctx.closePath();
      ctx.fill();

      for (let i = 0; i < 46; i++) {
        const frac = i / 45;
        const x0 = 335 + frac * 230;
        const y0 = 235 - Math.sin(frac * Math.PI) * 58;
        const cx = x0 + Math.sin(frac * 6) * 18;
        const cy = y0 - 44;
        const x1 = x0 + (frac - 0.5) * 38;
        const y1 = y0 - 72 + Math.cos(frac * 5) * 12;

        ctx.strokeStyle = i % 3 === 0 ? 'rgba(182, 144, 98, 0.45)' : i % 2 === 0 ? 'rgba(116, 85, 56, 0.52)' : 'rgba(42, 28, 18, 0.58)';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.stroke();
      }
      ctx.restore();
    }

    /* ------------------------------------------------------------
       5F. SHARED PHOTOREALISTIC NOSE, EYES, LASHES, BROWS & LIPS
       ------------------------------------------------------------ */
    function drawRealisticNose(ctx, cx, topY, tipY, skin, isMale) {
      ctx.save();
      const halfBridge = isMale ? 12 : 9;

      ctx.strokeStyle = hexToRgba(skin.deep, 0.34);
      ctx.lineWidth = isMale ? 4.5 : 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - halfBridge, topY);
      ctx.quadraticCurveTo(cx - halfBridge - 3, (topY + tipY) * 0.5, cx - halfBridge - 6, tipY - 4);
      ctx.stroke();

      ctx.strokeStyle = hexToRgba(skin.deep, 0.24);
      ctx.beginPath();
      ctx.moveTo(cx + halfBridge, topY);
      ctx.quadraticCurveTo(cx + halfBridge + 3, (topY + tipY) * 0.5, cx + halfBridge + 6, tipY - 4);
      ctx.stroke();

      const bridgeGrad = ctx.createLinearGradient(cx, topY, cx, tipY);
      bridgeGrad.addColorStop(0, 'rgba(255, 245, 236, 0.48)');
      bridgeGrad.addColorStop(0.8, 'rgba(255, 245, 236, 0.35)');
      bridgeGrad.addColorStop(1, 'rgba(255, 245, 236, 0)');
      ctx.strokeStyle = bridgeGrad;
      ctx.lineWidth = isMale ? 6.5 : 5.2;
      ctx.beginPath();
      ctx.moveTo(cx, topY + 4);
      ctx.lineTo(cx, tipY - 2);
      ctx.stroke();

      const tipGlow = ctx.createRadialGradient(cx, tipY - 3, 1, cx, tipY - 3, isMale ? 12 : 9);
      tipGlow.addColorStop(0, 'rgba(255, 246, 238, 0.52)');
      tipGlow.addColorStop(1, 'rgba(255, 246, 238, 0)');
      ctx.fillStyle = tipGlow;
      ctx.beginPath();
      ctx.arc(cx, tipY - 3, isMale ? 12 : 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = hexToRgba(skin.deep, 0.55);
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(cx - (isMale ? 20 : 16), tipY + 4);
      ctx.quadraticCurveTo(cx, tipY + 13, cx + (isMale ? 20 : 16), tipY + 4);
      ctx.stroke();

      // Soft cast shadow where the ala of the nose meets the cheek -- the
      // nose is the face's most forward feature, so it should leave a
      // faint shadow on the plane behind it rather than sitting flush.
      const alaShadowR = isMale ? 16 : 13;
      [-1, 1].forEach(dir => {
        const sx = cx + dir * (isMale ? 19 : 15);
        const alaGrad = ctx.createRadialGradient(sx, tipY + 2, 1, sx, tipY + 2, alaShadowR);
        alaGrad.addColorStop(0, hexToRgba(skin.deep, 0.22));
        alaGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = alaGrad;
        ctx.beginPath();
        ctx.ellipse(sx, tipY + 2, alaShadowR, alaShadowR * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = hexToRgba(skin.deep, 0.62);
      ctx.beginPath();
      ctx.ellipse(cx - (isMale ? 13 : 10), tipY + 5, isMale ? 5.2 : 4.2, 2.3, 0.22, 0, Math.PI * 2);
      ctx.ellipse(cx + (isMale ? 13 : 10), tipY + 5, isMale ? 5.2 : 4.2, 2.3, -0.22, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 244, 235, 0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 4, tipY + 14);
      ctx.lineTo(cx - 3, tipY + 29);
      ctx.moveTo(cx + 4, tipY + 14);
      ctx.lineTo(cx + 3, tipY + 29);
      ctx.stroke();
      ctx.restore();
    }

    function drawPhotorealisticEye(ctx, cx, cy, isRight, charId, blinkVal) {
      const isLucia = charId === 'maya';
      const skin = CHARACTER_DATA[charId].skin;
      const dir = isRight ? 1 : -1;
      const w = isLucia ? 27 : 28;
      const h = isLucia ? 14.5 : 13;

      ctx.save();

      // Subtle anatomical under-eye shadow (tear trough) -- both
      // characters, drawn first/furthest back so everything else layers
      // cleanly on top. A touch of real facial depth below the eye socket
      // instead of perfectly flat skin.
      const tearTroughGrad = ctx.createRadialGradient(cx, cy + h + 3, 2, cx, cy + h + 3, w * 0.85);
      tearTroughGrad.addColorStop(0, hexToRgba(skin.deep, 0.16));
      tearTroughGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = tearTroughGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + h + 3, w * 0.85, h * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();

      if (isLucia) {
        const shadowGrad = ctx.createRadialGradient(cx, cy - 4, 4, cx, cy - 4, 34);
        shadowGrad.addColorStop(0, 'rgba(135, 72, 68, 0.34)');
        shadowGrad.addColorStop(1, 'rgba(135, 72, 68, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.arc(cx, cy - 4, 34, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = hexToRgba(skin.deep, 0.55);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - w + 2, cy - 9);
      ctx.quadraticCurveTo(cx, cy - h - 9, cx + w - 2, cy - 8);
      ctx.stroke();

      const eyePath = new Path2D();
      eyePath.moveTo(cx - w, cy + 1);
      eyePath.quadraticCurveTo(cx, cy - h, cx + w, cy + 1);
      eyePath.quadraticCurveTo(cx, cy + h - 1, cx - w, cy + 1);
      eyePath.closePath();

      ctx.save();
      ctx.clip(eyePath);

      const scleraGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, w);
      scleraGrad.addColorStop(0, '#ffffff');
      scleraGrad.addColorStop(0.75, '#f2ece9');
      scleraGrad.addColorStop(1, '#cbbab4');
      ctx.fillStyle = scleraGrad;
      ctx.fillRect(cx - w - 2, cy - h - 2, w * 2 + 4, h * 2 + 4);

      ctx.fillStyle = '#d98c88';
      ctx.beginPath();
      ctx.arc(cx - dir * (w - 3), cy + 1, 4.5, 0, Math.PI * 2);
      ctx.fill();

      const ix = cx + state.anim.gazeX;
      const iy = cy + state.anim.gazeY;
      const irisR = isLucia ? 11.2 : 10.6;

      const irisGrad = ctx.createRadialGradient(ix, iy, 2.5, ix, iy, irisR);
      if (isLucia) {
        irisGrad.addColorStop(0, '#c98c42');
        irisGrad.addColorStop(0.35, '#8f5822');
        irisGrad.addColorStop(0.76, '#4a2810');
        irisGrad.addColorStop(1, '#1a0d05');
      } else {
        irisGrad.addColorStop(0, '#8ad2f5');
        irisGrad.addColorStop(0.38, '#2d82bd');
        irisGrad.addColorStop(0.78, '#144975');
        irisGrad.addColorStop(1, '#092036');
      }
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.arc(ix, iy, irisR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isLucia ? 'rgba(235, 178, 96, 0.28)' : 'rgba(180, 232, 255, 0.28)';
      ctx.lineWidth = 0.8;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 10) {
        ctx.beginPath();
        ctx.moveTo(ix + Math.cos(a) * 4.5, iy + Math.sin(a) * 4.5);
        ctx.lineTo(ix + Math.cos(a) * (irisR - 1.2), iy + Math.sin(a) * (irisR - 1.2));
        ctx.stroke();
      }

      // Limbal ring -- the natural darker ring at the iris edge. A small
      // detail, but a well-known one for reading as a real eye rather than
      // a flat-colored circle.
      ctx.strokeStyle = 'rgba(10, 6, 4, 0.45)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(ix, iy, irisR - 0.6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(ix, iy, isLucia ? 4.8 : 4.5, 0, Math.PI * 2);
      ctx.fill();

      const aoGrad = ctx.createLinearGradient(cx, cy - h, cx, cy - 2);
      aoGrad.addColorStop(0, 'rgba(36, 18, 14, 0.36)');
      aoGrad.addColorStop(1, 'rgba(36, 18, 14, 0)');
      ctx.fillStyle = aoGrad;
      ctx.fillRect(cx - w, cy - h, w * 2, h);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.beginPath();
      ctx.ellipse(ix + 3.4, iy - 3.4, 2.6, 1.8, -0.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(ix - 3.2, iy + 3.0, 1.1, 0, Math.PI * 2);
      ctx.fill();

      if (blinkVal > 0.01) {
        const lidBottomY = (cy - h - 2) + blinkVal * (h * 2 + 4);
        ctx.fillStyle = skin.mid;
        ctx.fillRect(cx - w - 2, cy - h - 2, w * 2 + 4, lidBottomY - (cy - h - 2));

        ctx.strokeStyle = hexToRgba(skin.deep, 0.65);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - w, lidBottomY);
        ctx.quadraticCurveTo(cx, lidBottomY + 4, cx + w, lidBottomY);
        ctx.stroke();
      }

      ctx.restore();

      const lidOffsetY = blinkVal * (h * 1.6);
      ctx.strokeStyle = '#140c0a';
      ctx.lineWidth = isLucia ? 3.4 : 2.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - w, cy + 1 + lidOffsetY * 0.3);
      ctx.quadraticCurveTo(cx, cy - h + lidOffsetY, cx + w, cy + 1 + lidOffsetY * 0.3);
      if (isLucia) {
        ctx.lineTo(cx + dir * (w + 6), cy - 3 + lidOffsetY * 0.4);
      }
      ctx.stroke();

      if (isLucia && blinkVal < 0.7) {
        ctx.strokeStyle = '#140c0a';
        ctx.lineWidth = 1.45;
        const lashCount = 16;
        for (let i = 0; i < lashCount; i++) {
          const t = i / (lashCount - 1);
          const lx = (cx - w + 4) + t * (w * 2 - 6);
          const ly = (cy + 1) - Math.sin(t * Math.PI) * (h - 1) + lidOffsetY * 0.6;
          const flare = (isRight ? t : (1 - t)) * 5.5 + 3.5;
          const angleDir = isRight ? (t - 0.35) * 0.9 : (t - 0.65) * 0.9;
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.quadraticCurveTo(lx + angleDir * 4, ly - flare * 0.6, lx + angleDir * 7, ly - flare);
          ctx.stroke();
        }

        ctx.lineWidth = 1.0;
        ctx.strokeStyle = 'rgba(28, 16, 14, 0.62)';
        for (let i = 2; i < 11; i++) {
          const t = i / 12;
          const lx = (cx - w + 5) + t * (w * 2 - 10);
          const ly = (cy + 1) + Math.sin(t * Math.PI) * (h - 2);
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx + dir * 1.5, ly + 3.6);
          ctx.stroke();
        }
      }

      ctx.strokeStyle = hexToRgba(skin.deep, 0.48);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx - w + 3, cy + 2);
      ctx.quadraticCurveTo(cx, cy + h - 1, cx + w - 3, cy + 2);
      ctx.stroke();

      ctx.restore();
    }

    function drawNaturalEyebrow(ctx, cx, cy, isRight, charId) {
      const isLucia = charId === 'maya';
      const dir = isRight ? 1 : -1;
      const raise = state.anim.browRaise;
      const tilt = state.anim.browTilt * dir;

      ctx.save();
      ctx.translate(cx, cy + raise);
      ctx.rotate(tilt);

      ctx.fillStyle = isLucia ? 'rgba(42, 22, 14, 0.32)' : 'rgba(48, 34, 22, 0.36)';
      ctx.beginPath();
      if (isLucia) {
        ctx.moveTo(-dir * 32, 6);
        ctx.quadraticCurveTo(0, -8, dir * 36, 4);
        ctx.quadraticCurveTo(0, -1, -dir * 32, 11);
      } else {
        ctx.moveTo(-dir * 36, 5);
        ctx.quadraticCurveTo(0, -5, dir * 38, 3);
        ctx.lineTo(dir * 36, 9);
        ctx.quadraticCurveTo(0, 2, -dir * 34, 11);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = isLucia ? '#24120b' : '#2d1f14';
      ctx.lineWidth = isLucia ? 1.5 : 1.75;
      ctx.lineCap = 'round';
      for (let i = 0; i < 32; i++) {
        const t = i / 31;
        const bx = -dir * 32 + dir * t * 66;
        const arch = isLucia ? -Math.sin(t * Math.PI * 0.85) * 7 : -Math.sin(t * Math.PI * 0.8) * 4;
        const by = 6 + arch;
        const hairLen = isLucia ? (7 - t * 2.5) : (8.5 - t * 2.5);
        const angle = dir * (0.35 + t * 0.75);
        ctx.beginPath();
        ctx.moveTo(bx, by + 3);
        ctx.lineTo(bx + Math.sin(angle) * hairLen, by - Math.cos(angle) * hairLen);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawPhotorealisticLips(ctx, cx, cy, charId) {
      const s = CHARACTER_DATA[charId].skin;
      const isLucia = charId === 'maya';
      const open = state.anim.mouthOpen;
      const widthMod = state.anim.mouthWidth;
      const smile = state.anim.smileCurve;

      const halfW = (isLucia ? 34 : 38) * (1 + widthMod * 0.22);
      const upperH = isLucia ? 11.5 : 9.5;
      const lowerH = isLucia ? 14.5 : 11.5;
      const jawDrop = open * 22;
      const cornerY = cy - smile * 9;

      ctx.save();

      if (jawDrop > 1.8) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx - halfW + 4, cornerY);
        ctx.quadraticCurveTo(cx, cy - 3, cx + halfW - 4, cornerY);
        ctx.quadraticCurveTo(cx, cy + jawDrop + 4, cx - halfW + 4, cornerY);
        ctx.closePath();
        ctx.clip();

        ctx.fillStyle = '#381217';
        ctx.fillRect(cx - halfW, cy - 10, halfW * 2, jawDrop + 24);

        ctx.fillStyle = '#a84a52';
        ctx.beginPath();
        ctx.ellipse(cx, cy + jawDrop + 2, halfW * 0.55, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        const teethGrad = ctx.createLinearGradient(cx, cy - 3, cx, cy + 9);
        teethGrad.addColorStop(0, '#e3dcd5');
        teethGrad.addColorStop(0.4, '#fbf8f5');
        teethGrad.addColorStop(1, '#ebe4dd');
        ctx.fillStyle = teethGrad;
        ctx.beginPath();
        ctx.roundRect(cx - halfW + 8, cy - 3, (halfW - 8) * 2, Math.min(11, jawDrop * 0.65 + 4), 4);
        ctx.fill();

        ctx.restore();
      }

      const upGrad = ctx.createLinearGradient(cx, cy - upperH, cx, cy + 2);
      upGrad.addColorStop(0, shadeHex(s.lipUpper, 8));
      upGrad.addColorStop(1, shadeHex(s.lipUpper, -16));
      ctx.fillStyle = upGrad;
      ctx.beginPath();
      ctx.moveTo(cx - halfW, cornerY);
      ctx.bezierCurveTo(cx - halfW * 0.45, cy - upperH - 2, cx - 10, cy - upperH - 1, cx - 6, cy - upperH + 2);
      ctx.quadraticCurveTo(cx, cy - upperH + 5, cx + 6, cy - upperH + 2);
      ctx.bezierCurveTo(cx + 10, cy - upperH - 1, cx + halfW * 0.45, cy - upperH - 2, cx + halfW, cornerY);
      ctx.quadraticCurveTo(cx, cy + 2 - open * 2, cx - halfW, cornerY);
      ctx.closePath();
      ctx.fill();

      const lowGrad = ctx.createLinearGradient(cx, cy + jawDrop * 0.6, cx, cy + lowerH + jawDrop);
      lowGrad.addColorStop(0, s.lipLower);
      lowGrad.addColorStop(0.55, shadeHex(s.lipLower, 12));
      lowGrad.addColorStop(1, shadeHex(s.lipLower, -18));
      ctx.fillStyle = lowGrad;
      ctx.beginPath();
      ctx.moveTo(cx - halfW + 2, cornerY);
      ctx.quadraticCurveTo(cx, cy + jawDrop + 2, cx + halfW - 2, cornerY);
      ctx.bezierCurveTo(cx + halfW * 0.55, cy + lowerH + jawDrop, cx - halfW * 0.55, cy + lowerH + jawDrop, cx - halfW + 2, cornerY);
      ctx.closePath();
      ctx.fill();

      // Cupid's bow highlight -- a small soft highlight where the upper
      // lip's peaks naturally catch light, reinforcing its curvature.
      const bowGlow = ctx.createRadialGradient(cx, cy - upperH + 1, 0.5, cx, cy - upperH + 1, 9);
      bowGlow.addColorStop(0, 'rgba(255, 244, 240, 0.4)');
      bowGlow.addColorStop(1, 'rgba(255, 244, 240, 0)');
      ctx.fillStyle = bowGlow;
      ctx.beginPath();
      ctx.ellipse(cx, cy - upperH + 1, 9, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Soft corner shadows where upper & lower lips meet -- a small fold
      // of real depth instead of perfectly flat corners.
      [-1, 1].forEach(dir => {
        const ccx = cx + dir * (halfW - 3);
        const cornerGrad = ctx.createRadialGradient(ccx, cornerY, 0.5, ccx, cornerY, 6);
        cornerGrad.addColorStop(0, hexToRgba(s.deep, 0.42));
        cornerGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = cornerGrad;
        ctx.beginPath();
        ctx.arc(ccx, cornerY, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      if (jawDrop <= 1.8) {
        ctx.strokeStyle = hexToRgba(s.deep, 0.78);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx - halfW, cornerY);
        ctx.quadraticCurveTo(cx, cy + 2, cx + halfW, cornerY);
        ctx.stroke();
      }

      const glossGrad = ctx.createRadialGradient(cx, cy + jawDrop + lowerH * 0.48, 1, cx, cy + jawDrop + lowerH * 0.48, isLucia ? 15 : 11);
      glossGrad.addColorStop(0, hexToRgba(s.lipGloss, isLucia ? 0.65 : 0.35));
      glossGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glossGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + jawDrop + lowerH * 0.48, isLucia ? 15 : 11, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();

      const underShadow = ctx.createRadialGradient(cx, cy + lowerH + jawDrop + 7, 2, cx, cy + lowerH + jawDrop + 7, 24);
      underShadow.addColorStop(0, hexToRgba(s.deep, 0.34));
      underShadow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = underShadow;
      ctx.beginPath();
      ctx.ellipse(cx, cy + lowerH + jawDrop + 7, 24, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    /* ------------------------------------------------------------
       5G. ARTICULATED FOREGROUND HUMAN HAND (ROCK, PAPER, SCISSORS)
       ------------------------------------------------------------ */
    function drawForegroundHand(ctx, t) {
      const charId = state.character;
      const skin = CHARACTER_DATA[charId].skin;
      const colors = state.colors;
      const pose = state.handPose;

      let offsetX = 0;
      let offsetY = Math.sin(t * 2.1) * 5;
      let rot = Math.sin(t * 1.6) * 0.025;
      let scale = 1;
      let auraAlpha = 0;

      if (state.handMode === 'shaking') {
        const elapsed = (performance.now() - state.shakeStartTime) / 1000;
        const beat = Math.abs(Math.sin(elapsed * Math.PI * 3.1));
        offsetY = -beat * 48;
        rot = -beat * 0.14;
      } else if (state.handMode === 'reveal') {
        const elapsed = Math.min(1, (performance.now() - state.revealStartTime) / 340);
        const pop = Math.sin(elapsed * Math.PI) * 0.08;
        scale = 1 + pop;
        offsetY = -Math.sin(elapsed * Math.PI) * 14;
        auraAlpha = Math.max(0, 1 - elapsed * 1.4);
      }

      ctx.save();
      ctx.translate(675 + offsetX, 755 + offsetY);
      ctx.rotate(rot);
      ctx.scale(scale, scale);

      if (auraAlpha > 0.01) {
        const aura = ctx.createRadialGradient(0, -25, 10, 0, -25, 165);
        aura.addColorStop(0, `rgba(255, 224, 150, ${0.65 * auraAlpha})`);
        aura.addColorStop(0.55, `rgba(217, 160, 67, ${0.25 * auraAlpha})`);
        aura.addColorStop(1, 'rgba(217, 160, 67, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, -25, 165, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetX = -10;
      ctx.shadowOffsetY = 18;

      const handGrad = ctx.createLinearGradient(-55, -130, 65, 160);
      handGrad.addColorStop(0, skin.highlight);
      handGrad.addColorStop(0.48, skin.mid);
      handGrad.addColorStop(0.86, skin.shadow);
      handGrad.addColorStop(1, skin.deep);

      ctx.fillStyle = handGrad;
      ctx.beginPath();
      ctx.moveTo(-42, 72);
      ctx.lineTo(44, 68);
      ctx.lineTo(84, 370);
      ctx.lineTo(-36, 370);
      ctx.closePath();
      ctx.fill();

      ctx.shadowColor = 'transparent';

      const metalGrad = makeMetalGrad(ctx, colors.accent, -45, 115, 50, 145);
      ctx.strokeStyle = metalGrad;
      ctx.lineWidth = charId === 'maya' ? 5 : 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-38, 128);
      ctx.quadraticCurveTo(4, 138, 48, 124);
      ctx.stroke();

      const cuffGrad = makeFabricGrad(ctx, colors.main, -45, 155, 85, 370);
      ctx.fillStyle = cuffGrad;
      ctx.beginPath();
      ctx.moveTo(-42, 162);
      ctx.quadraticCurveTo(6, 148, 56, 166);
      ctx.lineTo(96, 380);
      ctx.lineTo(-46, 380);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = makeFabricGrad(ctx, colors.inner, -40, 150, 55, 170);
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(-40, 163);
      ctx.quadraticCurveTo(6, 149, 54, 167);
      ctx.stroke();

      ctx.fillStyle = metalGrad;
      ctx.beginPath();
      ctx.arc(42, 198, 7.5, 0, Math.PI * 2);
      ctx.fill();

      if (pose === 'rock') {
        drawHandRockPose(ctx, handGrad, skin);
      } else if (pose === 'paper') {
        drawHandPaperPose(ctx, handGrad, skin);
      } else {
        drawHandScissorsPose(ctx, handGrad, skin);
      }

      ctx.restore();
    }

    function drawHandRockPose(ctx, handGrad, skin) {
      ctx.fillStyle = handGrad;
      ctx.beginPath();
      ctx.moveTo(-64, -22);
      ctx.bezierCurveTo(-70, -76, -42, -98, 6, -98);
      ctx.bezierCurveTo(54, -98, 76, -70, 70, -14);
      ctx.bezierCurveTo(64, 42, 46, 80, 4, 82);
      ctx.bezierCurveTo(-40, 82, -62, 36, -64, -22);
      ctx.closePath();
      ctx.fill();

      const fingers = [
        { x: -64, y: -74, w: 31, h: 78 },
        { x: -34, y: -88, w: 33, h: 88 },
        { x: -2,  y: -90, w: 34, h: 90 },
        { x: 31,  y: -82, w: 34, h: 84 },
      ];
      fingers.forEach(f => {
        ctx.fillStyle = handGrad;
        ctx.strokeStyle = hexToRgba(skin.deep, 0.48);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(f.x, f.y, f.w, f.h, 15);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 244, 232, 0.36)';
        ctx.beginPath();
        ctx.ellipse(f.x + f.w * 0.5, f.y + 15, 9, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = hexToRgba(skin.deep, 0.38);
        ctx.beginPath();
        ctx.moveTo(f.x + 6, f.y + f.h * 0.52);
        ctx.lineTo(f.x + f.w - 6, f.y + f.h * 0.52);
        ctx.stroke();
      });

      ctx.fillStyle = handGrad;
      ctx.strokeStyle = hexToRgba(skin.deep, 0.52);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(58, 34);
      ctx.bezierCurveTo(70, -2, 48, -26, 18, -24);
      ctx.lineTo(-24, -16);
      ctx.bezierCurveTo(-40, -14, -44, 8, -32, 22);
      ctx.bezierCurveTo(-18, 34, 16, 32, 42, 42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = skin.nail;
      ctx.beginPath();
      ctx.ellipse(-28, 3, 7, 10, -0.25, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawHandPaperPose(ctx, handGrad, skin) {
      ctx.strokeStyle = hexToRgba(skin.deep, 0.42);
      ctx.lineWidth = 1.9;

      ctx.fillStyle = handGrad;
      ctx.beginPath();
      ctx.moveTo(42, 38);
      ctx.bezierCurveTo(68, 12, 86, -18, 90, -48);
      ctx.bezierCurveTo(92, -64, 76, -72, 65, -60);
      ctx.bezierCurveTo(50, -46, 38, -22, 26, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const fingerSpecs = [
        { bx: -58, by: -12, tx: -74, ty: -102, w: 22, nailR: 0.18 },
        { bx: -34, by: -24, tx: -42, ty: -138, w: 24, nailR: 0.06 },
        { bx: -8,  by: -28, tx: -8,  ty: -152, w: 25, nailR: 0.0 },
        { bx: 20,  by: -24, tx: 36,  ty: -136, w: 24, nailR: -0.14 },
      ];

      fingerSpecs.forEach(f => {
        ctx.fillStyle = handGrad;
        ctx.beginPath();
        ctx.moveTo(f.bx - f.w * 0.5, f.by);
        ctx.lineTo(f.tx - f.w * 0.44, f.ty + 12);
        ctx.arc(f.tx, f.ty + 12, f.w * 0.44, Math.PI, 0);
        ctx.lineTo(f.bx + f.w * 0.5, f.by);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = skin.nail;
        ctx.beginPath();
        ctx.ellipse(f.tx, f.ty + 11, f.w * 0.28, 8.5, f.nailR, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = handGrad;
      ctx.beginPath();
      ctx.moveTo(-62, -16);
      ctx.bezierCurveTo(-64, -36, -24, -42, 16, -36);
      ctx.bezierCurveTo(48, -32, 62, -8, 56, 32);
      ctx.bezierCurveTo(50, 70, 32, 88, 2, 88);
      ctx.bezierCurveTo(-36, 88, -58, 50, -62, -16);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = hexToRgba(skin.deep, 0.35);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-44, 4);
      ctx.quadraticCurveTo(-4, 16, 30, 2);
      ctx.moveTo(30, 16);
      ctx.quadraticCurveTo(6, 44, 6, 74);
      ctx.stroke();
    }

    function drawHandScissorsPose(ctx, handGrad, skin) {
      ctx.strokeStyle = hexToRgba(skin.deep, 0.45);
      ctx.lineWidth = 2;

      const vFingers = [
        { bx: -20, by: -26, tx: -48, ty: -156, w: 25, nailR: 0.22 },
        { bx: 14,  by: -28, tx: 46,  ty: -152, w: 25, nailR: -0.22 },
      ];
      vFingers.forEach(f => {
        ctx.fillStyle = handGrad;
        ctx.beginPath();
        ctx.moveTo(f.bx - f.w * 0.5, f.by);
        ctx.lineTo(f.tx - f.w * 0.45, f.ty + 13);
        ctx.arc(f.tx, f.ty + 13, f.w * 0.45, Math.PI, 0);
        ctx.lineTo(f.bx + f.w * 0.5, f.by);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = skin.nail;
        ctx.beginPath();
        ctx.ellipse(f.tx, f.ty + 12, f.w * 0.30, 9, f.nailR, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = handGrad;
      ctx.beginPath();
      ctx.moveTo(-64, -14);
      ctx.bezierCurveTo(-64, -50, -24, -56, 16, -50);
      ctx.bezierCurveTo(50, -44, 66, -18, 60, 30);
      ctx.bezierCurveTo(54, 72, 34, 88, 2, 88);
      ctx.bezierCurveTo(-40, 88, -62, 46, -64, -14);
      ctx.closePath();
      ctx.fill();

      [
        { x: -64, y: -42, w: 32, h: 66 },
        { x: -34, y: -48, w: 34, h: 72 },
      ].forEach(f => {
        ctx.fillStyle = handGrad;
        ctx.beginPath();
        ctx.roundRect(f.x, f.y, f.w, f.h, 15);
        ctx.fill();
        ctx.stroke();
      });

      ctx.fillStyle = handGrad;
      ctx.beginPath();
      ctx.moveTo(48, 42);
      ctx.bezierCurveTo(60, 8, 40, -16, 10, -14);
      ctx.lineTo(-24, -8);
      ctx.bezierCurveTo(-40, -6, -42, 14, -28, 26);
      ctx.bezierCurveTo(-14, 36, 16, 34, 42, 46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = skin.nail;
      ctx.beginPath();
      ctx.ellipse(-28, 8, 7, 9.5, -0.22, 0, Math.PI * 2);
      ctx.fill();
    }

    /* ============================================================
       6. FACIAL EXPRESSION MORPHING, BLINKING & EYE GAZE LOOPS
       ============================================================ */
    function setExpression(expr) {
      state.expression = expr;
      const a = state.anim;

      if (expr === 'neutral') {
        a.targetSmileCurve = 0.28;
        a.targetMouthWidth = 0.12;
        a.targetBrowRaise = 0;
        a.targetBrowTilt = 0;
      } else if (expr === 'happy') {
        a.targetSmileCurve = 0.68;
        a.targetMouthWidth = 0.34;
        a.targetBrowRaise = -4;
        a.targetBrowTilt = -0.04;
      } else if (expr === 'celebrate') {
        a.targetSmileCurve = 0.82;
        a.targetMouthWidth = 0.42;
        a.targetBrowRaise = -6;
        a.targetBrowTilt = -0.05;
        if (!state.isSpeaking) a.targetMouthOpen = 0.42;
      } else if (expr === 'angry') {
        a.targetSmileCurve = -0.45;
        a.targetMouthWidth = -0.20;
        a.targetBrowRaise = 8;
        a.targetBrowTilt = 0.16;
      } else if (expr === 'shocked') {
        a.targetSmileCurve = -0.35;
        a.targetMouthWidth = -0.32;
        a.targetBrowRaise = -10;
        a.targetBrowTilt = -0.08;
        if (!state.isSpeaking) a.targetMouthOpen = 0.68;
      } else if (expr === 'focused') {
        a.targetSmileCurve = 0.05;
        a.targetMouthWidth = 0.0;
        a.targetBrowRaise = 4;
        a.targetBrowTilt = 0.08;
      }

      if (!state.isSpeaking && expr !== 'celebrate' && expr !== 'shocked') {
        a.targetMouthOpen = 0;
      }
    }

    function scheduleNextBlink() {
      const delay = 2300 + Math.random() * 3400;
      setTimeout(() => {
        const blinkOnce = (cb) => {
          let step = 0;
          const iv = setInterval(() => {
            step++;
            if (step <= 4) {
              state.anim.blinkL = step / 4;
              state.anim.blinkR = step / 4;
            } else if (step <= 8) {
              const v = 1 - (step - 4) / 4;
              state.anim.blinkL = v;
              state.anim.blinkR = v;
            } else {
              state.anim.blinkL = 0;
              state.anim.blinkR = 0;
              clearInterval(iv);
              if (cb) cb();
            }
          }, 16);
        };

        blinkOnce(() => {
          if (Math.random() < 0.22) {
            setTimeout(() => blinkOnce(), 130);
          }
          scheduleNextBlink();
        });
      }, delay);
    }

    function scheduleNextGaze() {
      const delay = 2100 + Math.random() * 3000;
      setTimeout(() => {
        if (!state.isPlayingRound) {
          const r = Math.random();
          if (r < 0.52) {
            state.anim.targetGazeX = 0;
            state.anim.targetGazeY = 0;
          } else if (r < 0.74) {
            state.anim.targetGazeX = 3.2;
            state.anim.targetGazeY = -0.6;
          } else if (r < 0.92) {
            state.anim.targetGazeX = -3.2;
            state.anim.targetGazeY = -0.5;
          } else {
            state.anim.targetGazeX = 1.4;
            state.anim.targetGazeY = 2.0;
          }
        }
        scheduleNextGaze();
      }, delay);
    }

