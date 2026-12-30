        /* ============================================================
       1. CHARACTERS, CLEAN ALL-AGES ROSTER & PALETTES
       ============================================================ */
    const CHARACTER_DATA = {
      maya: {
        name: 'Maya',
        role: 'Strategy Pro',
        skin: {
          highlight: '#f7d0b0',
          mid: '#e2a67d',
          shadow: '#be7d55',
          deep: '#8f5232',
          blush: 'rgba(210, 110, 95, 0.22)',
          lipUpper: '#a65c5e',
          lipLower: '#c47678',
          lipGloss: '#f5d2d4',
          nail: '#e5b9b4',
        },
        styles: [
          { id: 'signature', label: 'Sage Casual Blazer', sub: 'Her clean modern studio blazer', colors: { main: '#5b7263', inner: '#f7f7f5', accent: '#d9a756' } },
        ],
        lines: {
          intro: [
            "Hi! I'm Maya. Ready for a fair game of Rock, Paper, Scissors?",
            "Maya here! Think you can outsmart my strategy? Pick your move!",
          ],
          featured: [
            "Let's play a sharp round! Show me your best move.",
            "I'm ready whenever you are—Rock, Paper, or Scissors!",
            "Clean strategy beats luck every time. Let's go!",
          ],
          colorChange: [
            "Nice choice! That color looks super clean.",
            "Fresh look—now let's get back to the match!",
          ],
          styleChange: [
            "Looking sharp and ready to play.",
            "New look, same focus. Your move!",
          ],
          win: [
            "Yes! Victory is mine! Good round—want a rematch?",
            "Got that one! I read your pattern right on time.",
          ],
          lose: [
            "Whoa, nice move! You totally caught me off guard.",
            "Well played! You earned that point fair and square.",
          ],
          draw: [
            "A tie! Great minds think alike—let's go again.",
            "Dead even! Let's break this tie next round.",
          ],
          winStreak: [
            "Two in a row! I'm on a roll right now!",
            "Another win on the board! Try mixing up your next throw.",
          ],
          loseStreak: [
            "Argh, again?! Okay, no more messing around—I'm locking in!",
            "Two in a row?! That's it, I'm bringing my A-game now!",
          ],
          angry: [
            "Argh! You got me again—rematch right now!",
            "No way! I'm not losing the next round!",
          ],
        }
      },
      kai: {
        name: 'Kai',
        role: 'Arcade Rival',
        skin: {
          highlight: '#f4cfb0',
          mid: '#dca882',
          shadow: '#b37d58',
          deep: '#825436',
          blush: 'rgba(205, 108, 92, 0.16)',
          lipUpper: '#9e6358',
          lipLower: '#bc7d70',
          lipGloss: '#f2cfc6',
          nail: '#e0b79e',
        },
        styles: [
          { id: 'signature', label: 'Varsity Tech Hoodie', sub: 'His cobalt & gray gaming hoodie', colors: { main: '#2563eb', inner: '#6b7280', accent: '#38bdf8' } },
        ],
        lines: {
          intro: [
            "Yo, I'm Kai! Ready to jump into an arcade match?",
            "Kai here! Fast hands, quick reads—let's go!",
          ],
          featured: [
            "Let's run a quick set! Rock, Paper, or Scissors—go!",
            "Warming up the reflexes. Show me your best throw!",
            "Game on! Let's see who takes the lead.",
          ],
          colorChange: [
            "Whoa, that colorway looks awesome!",
            "Clean setup! Ready for the next round.",
          ],
          styleChange: [
            "Fresh gear! Let's queue up another round.",
            "Looking hyped—let's play!",
          ],
          win: [
            "Boom! Let's go! Point's mine!",
            "Called it! Too fast on the read—rematch?",
          ],
          lose: [
            "Whoa, nice counter! You got me clean!",
            "GG on that round! Okay, I'm waking up now.",
          ],
          draw: [
            "Mirror match! Same move—run it back!",
            "Tie round! Let's break the deadlock.",
          ],
          winStreak: [
            "Two-win streak! Unstoppable combo right now!",
            "Back-to-back wins! Think you can stop the streak?",
          ],
          loseStreak: [
            "No way, twice in a row?! Okay, try-hard mode activated!",
            "Argh! You're reading all my moves—I'm locking in!",
          ],
          angry: [
            "Argh! No way I'm losing again—run it back!",
            "Okay, now I'm fired up! Next point is mine!",
          ],
        }
      }
    };

    const SWATCH_PALETTES = {
      main: [
        { name: 'Crimson Velvet',  hex: '#821c36' },
        { name: 'Midnight Onyx',   hex: '#1a181d' },
        { name: 'Oceanic Teal',    hex: '#2b4c5e' },
        { name: 'Emerald Silk',    hex: '#153b34' },
        { name: 'Vice Orchid',     hex: '#4a1b54' },
        { name: 'Espresso Leather',hex: '#472a1e' },
        { name: 'Miami Coral',     hex: '#a84339' },
        { name: 'Pastel Ivory',    hex: '#d9ccb9' },
      ],
      inner: [
        { name: 'Pearl White',     hex: '#f8f5f0' },
        { name: 'Champagne Cream', hex: '#f9e6dc' },
        { name: 'Flamingo Pink',   hex: '#ff8fb8' },
        { name: 'Sunset Terracotta',hex:'#e8956b' },
        { name: 'Obsidian Black',  hex: '#18181d' },
        { name: 'Slate Mist',      hex: '#3b4252' },
      ],
      accent: [
        { name: '24K Gold',        hex: '#e5be6b' },
        { name: 'Rose Gold',       hex: '#e6a195' },
        { name: 'Platinum Silver', hex: '#d8dee9' },
        { name: 'Ruby Gem',        hex: '#d93850' },
        { name: 'Emerald Gem',     hex: '#2fb380' },
        { name: 'Neon Cyan',       hex: '#36e2f5' },
      ]
    };

    const LIGHTING_PRESETS = {
      golden: {
        bgTop: '#2b161b',
        bgMid: '#1c1114',
        bgBot: '#0b080c',
        sunGlow: 'rgba(255, 178, 92, 0.34)',
        secondaryGlow: 'rgba(232, 92, 118, 0.22)',
        rimColor: 'rgba(255, 206, 132, 0.55)',
        bokeh1: 'rgba(255, 198, 118, 0.24)',
        bokeh2: 'rgba(255, 134, 156, 0.16)',
      },
      neon: {
        bgTop: '#1f0d2b',
        bgMid: '#120a1f',
        bgBot: '#07060d',
        sunGlow: 'rgba(244, 63, 158, 0.34)',
        secondaryGlow: 'rgba(45, 212, 235, 0.26)',
        rimColor: 'rgba(255, 118, 204, 0.62)',
        bokeh1: 'rgba(244, 63, 158, 0.26)',
        bokeh2: 'rgba(56, 224, 245, 0.22)',
      },
      editorial: {
        bgTop: '#272a34',
        bgMid: '#171920',
        bgBot: '#0a0b0f',
        sunGlow: 'rgba(235, 242, 255, 0.24)',
        secondaryGlow: 'rgba(217, 177, 102, 0.16)',
        rimColor: 'rgba(245, 248, 255, 0.45)',
        bokeh1: 'rgba(255, 255, 255, 0.16)',
        bokeh2: 'rgba(217, 177, 102, 0.14)',
      }
    };

    /* ============================================================
       2. APPLICATION STATE & SMOOTH ANIMATION INTERPOLATORS
       ============================================================ */
    const MATCH_HISTORY_STORAGE_KEY = 'rpsArena.matchHistory.v1';
    const VALID_MOVES = ['rock', 'paper', 'scissors'];

    function loadMatchHistory() {
      try {
        const raw = localStorage.getItem(MATCH_HISTORY_STORAGE_KEY);
        if (!raw) return [];
        const saved = JSON.parse(raw);
        if (!Array.isArray(saved)) return [];
        return saved.filter((match) =>
          match && typeof match === 'object' &&
          VALID_MOVES.includes(match.playerMove) &&
          VALID_MOVES.includes(match.opponentMove) &&
          typeof match.opponentName === 'string' &&
          ['player', 'opp', 'draw'].includes(match.outcome) &&
          Number.isFinite(match.playedAt) && match.playedAt > 0
        ).slice(0, 50);
      } catch (error) {
        console.warn('Could not restore saved round history.', error);
        return [];
      }
    }

    const state = {
      character: 'maya',
      styleByChar: { maya: 'signature', kai: 'signature' },
      colors: { main: '#821c36', inner: '#f9e6dc', accent: '#e6c068' },
      lighting: 'golden',

      // Facial Expression & 60fps Interpolated Targets
      expression: 'neutral',
      anim: {
        mouthOpen: 0,
        targetMouthOpen: 0,
        mouthWidth: 0.15,
        targetMouthWidth: 0.15,
        mouthRound: 0,
        targetMouthRound: 0,
        mouthTeeth: 0,
        targetMouthTeeth: 0,
        smileCurve: 0.25,
        targetSmileCurve: 0.25,
        browRaise: 0,
        targetBrowRaise: 0,
        browTilt: 0,
        targetBrowTilt: 0,
        blinkL: 0,
        blinkR: 0,
        gazeX: 0,
        gazeY: 0,
        targetGazeX: 0,
        targetGazeY: 0,
      },

      // Foreground Articulated Hand State
      handPose: 'rock',
      handMode: 'idle', // 'idle' | 'shaking' | 'reveal'
      shakeStartTime: 0,
      revealStartTime: 0,

      // Game State
      isPlayingRound: false,
      scores: { player: 0, opp: 0, streak: 0, oppStreak: 0 },
      history: [],
      matchHistory: loadMatchHistory(),

      // 100% Guaranteed Audible Web Audio Melodious Synthesizer State
      muted: false,
      audioUnlocked: false,
      melodyMood: 'lyrical', // 'lyrical' | 'harp' | 'romantic'
      voiceParams: {
        maya: { pitch: 1.04, tempo: 1.00 },
        kai: { pitch: 1.02, tempo: 1.00 }
      },
      masterVolume: 0.85,
      audioCtx: null,
      compressor: null,
      masterGain: null,
      analyser: null,
      activeNodes: [],
      syllableTimers: [],
      isSpeaking: false,
      subtitleTimeout: null,

      // --- Voice engine selection & ElevenLabs settings (persisted to localStorage) ---
      voiceMode: 'browser', // 'browser' | 'elevenlabs' | 'melody' -- clean natural voice default
      browserVoiceURI: { maya: '', kai: '' },
      elevenLabsKey: '',
      elevenLabsVoiceIds: { maya: 'EXAVITQu4vr4xnSDxMaL', kai: 'TxGEqnHWrfWFTfGW9XjX' },
      elevenLabsModelId: 'eleven_turbo_v2_5',
      voiceGain: null,          // GainNode real spoken/browser audio is routed through
      voiceAnalyserSrc: null,   // MediaElementAudioSourceNode for the <audio> ElevenLabs player
      lipSyncRAF: null,
      _voiceEnvelope: 0,        // smoothed attack/release envelope for real-audio (ElevenLabs) lip sync
      _ttsTimeline: null,       // text-derived viseme schedule for browser-TTS lip sync (no real waveform to read)
      _ttsStartMs: 0,
      _ttsTotalDurationSec: 0,

      // --- Real one-shot sound effects (fall back to the synth tones above on error) ---
      useRealSfx: true,
      brokenSfx: {},

      // --- Background music systems ---
      musicGain: null,
      musicVolume: 0.35,
      musicPlaying: false,
      musicSystemIndex: -1, // -1 = off
      musicStopFns: []
    };

    /* ============================================================
       2B. SKIN MICRO-TEXTURE -- a small noise canvas, generated once
       and cached, composited at very low opacity over each face to
       break up the perfectly smooth gradient fill with believable
       pore/grain detail. Synthetic noise only (no photo references),
       consistent with this project's fully procedural approach.
       ============================================================ */
    let _skinNoiseCanvas = null;
    function getSkinNoiseTexture() {
      if (_skinNoiseCanvas) return _skinNoiseCanvas;
      const size = 256;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const tctx = c.getContext('2d');
      const imgData = tctx.createImageData(size, size);
      for (let i = 0; i < imgData.data.length; i += 4) {
        const n = 128 + (Math.random() - 0.5) * 70;
        imgData.data[i] = n;
        imgData.data[i + 1] = n;
        imgData.data[i + 2] = n;
        imgData.data[i + 3] = 255;
      }
      tctx.putImageData(imgData, 0, 0);
      _skinNoiseCanvas = c;
      return c;
    }

    /** Short vibration pulse, Android Chrome only (no-op everywhere else,
     * including iOS Safari which has no Vibration API) -- never required
     * for play, just an extra feel layer on top of the existing sound/
     * animation feedback for countdown beats and round outcomes. */
    function hapticPulse(pattern) {
      try {
        if (navigator.vibrate) navigator.vibrate(pattern);
      } catch (e) { /* ignore */ }
    }

    /** Lays the cached noise texture over the given box at low opacity with
     * a soft-light blend. Caller is expected to have already clipped `ctx`
     * to the face silhouette (via ctx.save() + ctx.clip()) so the grain
     * can't bleed past it; this function only touches fill/composite/alpha
     * state and resets them before returning. */
    function applySkinGrain(ctx, bx, by, bw, bh, opacity = 0.045) {
      ctx.globalAlpha = opacity;
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillStyle = ctx.createPattern(getSkinNoiseTexture(), 'repeat');
      ctx.fillRect(bx, by, bw, bh);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    /* ============================================================
       3. 100% GUARANTEED AUDIBLE WEB AUDIO MELODIOUS VOICE ENGINE
          (Compressor-Boosted Dual Formant Vocal + Rhodes/Harp Synth)
       ============================================================ */
    function initAudioEngine() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      if (!state.audioCtx) {
        state.audioCtx = new AudioCtx();

        // Studio Dynamics Compressor -> Master Gain -> Analyser -> Destination
        state.compressor = state.audioCtx.createDynamicsCompressor();
        state.compressor.threshold.setValueAtTime(-20, state.audioCtx.currentTime);
        state.compressor.knee.setValueAtTime(14, state.audioCtx.currentTime);
        state.compressor.ratio.setValueAtTime(4.5, state.audioCtx.currentTime);
        state.compressor.attack.setValueAtTime(0.004, state.audioCtx.currentTime);
        state.compressor.release.setValueAtTime(0.16, state.audioCtx.currentTime);

        state.masterGain = state.audioCtx.createGain();
        state.masterGain.gain.setValueAtTime(state.muted ? 0 : state.masterVolume, state.audioCtx.currentTime);

        state.analyser = state.audioCtx.createAnalyser();
        state.analyser.fftSize = 64;
        state.analyser.smoothingTimeConstant = 0.76;

        state.compressor.connect(state.masterGain);
        state.masterGain.connect(state.analyser);
        state.analyser.connect(state.audioCtx.destination);

        // Separate buses for real spoken audio (ElevenLabs/browser TTS) and the
        // generative background-music systems, so each can be leveled/muted on
        // its own while still sharing the compressor/analyser/mute chain above.
        state.voiceGain = state.audioCtx.createGain();
        // Boosted from unity (1.0) so real spoken audio (ElevenLabs) sits
        // forward in the mix rather than level with music/SFX -- the
        // dynamics compressor just downstream (threshold -20dB, 4.5:1,
        // 4ms attack) catches any peaks this creates, so it reads as a
        // more present, confident voice rather than something clipped
        // or harsh.
        state.voiceGain.gain.setValueAtTime(1.3, state.audioCtx.currentTime);
        state.voiceGain.connect(state.compressor);

        // Dedicated small analyser just for real spoken audio, so amplitude-driven
        // lip sync tracks the voice alone rather than the full mixed-down signal.
        state.voiceAnalyser = state.audioCtx.createAnalyser();
        state.voiceAnalyser.fftSize = 256;
        state.voiceAnalyser.smoothingTimeConstant = 0.6;

        // A bandpass tuned to the vocal range sits only in the analysis path
        // (never the audible one), so the amplitude lip sync reads reacts to
        // actual speech energy rather than low rumble or hiss -- that noise
        // was making the mouth twitch on parts of the waveform that aren't
        // really syllables.
        state.voiceBandpass = state.audioCtx.createBiquadFilter();
        state.voiceBandpass.type = 'bandpass';
        state.voiceBandpass.frequency.setValueAtTime(1500, state.audioCtx.currentTime);
        state.voiceBandpass.Q.setValueAtTime(0.7, state.audioCtx.currentTime);
        state.voiceBandpass.connect(state.voiceAnalyser);

        state.musicGain = state.audioCtx.createGain();
        state.musicGain.gain.setValueAtTime(state.musicVolume, state.audioCtx.currentTime);
        state.musicGain.connect(state.compressor);
      }

      if (state.audioCtx.state === 'suspended') {
        state.audioCtx.resume().catch(() => {});
      }

      return state.audioCtx;
    }

    function unlockAudio() {
      const ctx = initAudioEngine();
      if (!ctx) return;

      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      if (!state.audioUnlocked) {
        try {
          // Silent 1-sample buffer unlocks hardware output on iOS/Safari/iframes immediately
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch (e) {}
        if ('speechSynthesis' in window) {
          try {
            window.speechSynthesis.getVoices();
            if (window.speechSynthesis.paused) window.speechSynthesis.resume();
          } catch (e) {}
        }
        state.audioUnlocked = true;
        updateAudioStatusUI();
      }
    }

    function updateAudioStatusUI() {
      const dot = document.getElementById('hud-audio-dot');
      const label = document.getElementById('hud-audio-label');
      const panelStatus = document.getElementById('panel-audio-status');

      if (state.muted) {
        if (dot) dot.className = 'w-2 h-2 rounded-full bg-rose-400';
        if (label) label.textContent = 'Audio Muted';
        if (panelStatus) panelStatus.textContent = 'Muted • Click Voice On';
        return;
      }

      if (state.audioUnlocked) {
        if (dot) dot.className = 'w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]';
        if (label) label.textContent = 'Real Human Voice • Active';
        if (panelStatus) panelStatus.textContent = 'Real Human Voice • Studio + Natural Speech';
      } else {
        if (dot) dot.className = 'w-2 h-2 rounded-full bg-amber-400 animate-pulse';
        if (label) label.textContent = 'Tap to Unlock Voice';
        if (panelStatus) panelStatus.textContent = 'Tap once to enable Real Human Voice';
      }
    }

    // Unlock Web Audio + shared HTMLAudioElement on the very first user gesture anywhere
    // so mobile Safari/Chrome & desktop Chrome never block human voice playback after async countdowns.
    (function bindFirstGestureAudioUnlock() {
      const onFirstGesture = () => {
        try { unlockAudio(); } catch (e) {}
        try {
          if (!state._sharedAudioEl) {
            const a = new Audio();
            a.preload = 'auto';
            a.playsInline = true;
            state._sharedAudioEl = a;
          }
        } catch (e) {}
        try { preloadStudioVoiceClips(state.character || 'maya'); } catch (e) {}
      };
      ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
        document.addEventListener(evt, onFirstGesture, { once: true, passive: true });
      });
    })();

    state._studioBufferCache = state._studioBufferCache || new Map();
    state._studioBufferPending = state._studioBufferPending || new Map();
    state._studioPlayToken = 0;

    async function loadStudioAudioBuffer(src) {
      if (!src || location.protocol === 'file:') return null;
      if (state._studioBufferCache.has(src)) return state._studioBufferCache.get(src);
      if (state._studioBufferPending.has(src)) return state._studioBufferPending.get(src);
      const ctx = initAudioEngine();
      if (!ctx) return null;
      const promise = (async () => {
        try {
          const resp = await fetch(src, { cache: 'force-cache' });
          if (!resp.ok) return null;
          const arr = await resp.arrayBuffer();
          const buf = await ctx.decodeAudioData(arr);
          state._studioBufferCache.set(src, buf);
          return buf;
        } catch (e) {
          return null;
        } finally {
          state._studioBufferPending.delete(src);
        }
      })();
      state._studioBufferPending.set(src, promise);
      return promise;
    }

    function preloadStudioVoiceClips(charId) {
      const db = window.STUDIO_VOICE_TRACKS && window.STUDIO_VOICE_TRACKS[charId];
      if (!db || location.protocol === 'file:') return;
      const srcs = Object.values(db).map((t) => t && t.src).filter(Boolean).slice(0, 12);
      srcs.forEach((src) => { loadStudioAudioBuffer(src); });
    }

    function findStudioTrack(charId, text, cue, allowCueFallback = false) {
      const db = window.STUDIO_VOICE_TRACKS && window.STUDIO_VOICE_TRACKS[charId];
      if (!db) return null;
      const key = (text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      if (key && db[key] && db[key].src && db[key].v) return db[key];
      if (!allowCueFallback) return null;
      const cuePrefixMap = {
        intro: ['intro_', 'featured_'],
        featured: ['featured_', 'intro_'],
        win: ['win_', 'winStreak_'],
        lose: ['lose_', 'loseStreak_'],
        draw: ['draw_'],
        angry: ['angry_', 'loseStreak_'],
        rock: ['rock.mp3'],
        paper: ['paper.mp3'],
        scissors: ['scissors.mp3']
      };
      const prefixes = cuePrefixMap[cue] || ['featured_', 'intro_'];
      const candidates = Object.values(db).filter((t) =>
        t && t.src && t.v && prefixes.some((p) => t.src.includes('/' + p) || t.src.endsWith(p))
      );
      if (candidates.length) return candidates[Math.floor(Math.random() * candidates.length)];
      const anyTrack = Object.values(db).find((t) => t && t.src && t.v);
      return anyTrack || null;
    }

    function stopStudioNeuralAudio() {
      state._studioPlayToken = (state._studioPlayToken || 0) + 1;
      if (state._studioAudioRAF) { cancelAnimationFrame(state._studioAudioRAF); state._studioAudioRAF = null; }
      if (state._activeStudioSource) {
        try { state._activeStudioSource.onended = null; state._activeStudioSource.stop(); } catch (e) {}
        try { state._activeStudioSource.disconnect(); } catch (e) {}
        state._activeStudioSource = null;
      }
      if (state._activeStudioAudio) {
        try {
          state._activeStudioAudio.onplaying = null;
          state._activeStudioAudio.onended = null;
          state._activeStudioAudio.onerror = null;
          state._activeStudioAudio.pause();
          state._activeStudioAudio.currentTime = 0;
        } catch (e) {}
        state._activeStudioAudio = null;
      }
    }

    function playStudioNeuralAudio(charId, text, hooks = {}, allowCueFallback = false) {
      const cue = (hooks && hooks.cue) || '';
      const track = findStudioTrack(charId, text, cue, allowCueFallback);
      if (!track || !track.src || !track.v) return false;

      stopStudioNeuralAudio();
      const token = ++state._studioPlayToken;
      const VISEME_MAP = ['closed', 'talk_fv', 'talk_ee', 'talk_open', 'talk_wide', 'talk_oo'];
      const playbackRate = 1.0; // Exact native sample rate for 100% crystal-clear studio voice (no time-stretch artifacts)

      const moodTagEl = document.getElementById('subtitle-mood-tag');
      if (moodTagEl) moodTagEl.textContent = charId === 'maya' ? 'Real Voice · Maya Studio' : 'Real Voice · Kai Studio';

      let finished = false;
      const finish = () => {
        if (finished || token !== state._studioPlayToken) return;
        finished = true;
        if (state._studioAudioRAF) { cancelAnimationFrame(state._studioAudioRAF); state._studioAudioRAF = null; }
        state._activeStudioSource = null;
        state._activeStudioAudio = null;
        _endSpeaking();
        if (hooks && typeof hooks.onEnd === 'function') {
          try { hooks.onEnd(); } catch (e) {}
        }
      };

      const startVisemeLoop = (getElapsedSec) => {
        state.isSpeaking = true;
        if (hooks && typeof hooks.onStart === 'function') {
          try { hooks.onStart(); } catch (e) {}
        }
        let lastVisemeSwitchMs = 0;
        let heldViseme = 'closed';
        let smoothEnergy = 0;
        let silenceFrames = 0;
        const tick = () => {
          if (finished || token !== state._studioPlayToken) return;
          const nowMs = performance.now();
          const tSec = Math.max(0, getElapsedSec());
          const f = Math.min(track.v.length - 1, Math.floor(tSec * 60));
          const vCode = parseInt(track.v[f] || '0', 10) || 0;
          const rawE = (parseInt(track.e[f] || '0', 10) || 0) / 9.0;
          smoothEnergy += (rawE - smoothEnergy) * 0.13;

          // Relaxed natural pauses close lips smoothly between words & clauses
          const isQuiet = vCode === 0 || rawE < 0.16;
          silenceFrames = isQuiet ? (silenceFrames + 1) : 0;
          const wantClose = silenceFrames >= 2;

          let mapped = wantClose ? 'closed' : (VISEME_MAP[vCode] || 'closed');
          if (mapped === 'talk_oo' && rawE < 0.58) mapped = 'talk_open';
          if (mapped === 'talk_wide' && rawE < 0.78) mapped = 'talk_open';

          const minHold = wantClose ? 95 : 125;
          if (mapped !== heldViseme && (nowMs - lastVisemeSwitchMs >= minHold)) {
            heldViseme = mapped;
            lastVisemeSwitchMs = nowMs;
          }

          state.anim.activePhoneme = heldViseme;
          state.anim.targetMouthOpen = heldViseme === 'closed' ? 0 : Math.max(0.16, smoothEnergy * 0.85);
          state.anim.targetMouthRound = heldViseme === 'talk_oo' ? 0.72 : 0;
          state.anim.targetMouthWidth = heldViseme === 'talk_ee' ? 0.45 : 0.14;
          state.anim.targetMouthTeeth = (heldViseme === 'talk_fv' || heldViseme === 'talk_ee') ? 0.75 : 0.28;
          state._studioAudioRAF = requestAnimationFrame(tick);
        };
        tick();
      };

      const playViaHtmlAudio = () => {
        if (finished || token !== state._studioPlayToken) return;
        const audio = state._sharedAudioEl || new Audio();
        audio.src = track.src;
        audio.preload = 'auto';
        audio.playbackRate = playbackRate;
        audio.volume = state.muted ? 0 : Math.max(0, Math.min(1, state.masterVolume));
        state._activeStudioAudio = audio;
        audio.onplaying = () => {
          if (finished || token !== state._studioPlayToken) return;
          startVisemeLoop(() => audio.currentTime || 0);
        };
        audio.onended = finish;
        audio.onerror = () => {
          if (finished || token !== state._studioPlayToken) return;
          finished = true;
          state._activeStudioAudio = null;
          if (!allowCueFallback) speakWithBrowserTTS(text, charId, false, hooks);
          else _endSpeaking();
        };
        try {
          const p = audio.play();
          if (p && typeof p.catch === 'function') {
            p.catch(() => {
              if (!finished && token === state._studioPlayToken) {
                finished = true;
                state._activeStudioAudio = null;
                if (!allowCueFallback) speakWithBrowserTTS(text, charId, false, hooks);
                else _endSpeaking();
              }
            });
          }
        } catch (e) {
          if (!allowCueFallback) speakWithBrowserTTS(text, charId, false, hooks);
        }
      };

      // Prefer Web Audio API AudioBufferSourceNode at exact native 1.00x sample rate:
      // 100% decoded PCM in memory -> zero Android MediaPlayer stutter, zero time-stretch distortion,
      // and hardware-accurate ctx.currentTime lip-sync!
      const startDelayMs = typeof hooks.delayMs === 'number' ? hooks.delayMs : 0;
      const launchNow = () => {
        if (finished || token !== state._studioPlayToken) return;
        const ctx = initAudioEngine();
        if (ctx && state.voiceGain && location.protocol !== 'file:') {
          loadStudioAudioBuffer(track.src).then((buf) => {
            if (finished || token !== state._studioPlayToken) return;
            if (!buf) { playViaHtmlAudio(); return; }
            if (ctx.state === 'suspended') ctx.resume().catch(() => {});
            try {
              const srcNode = ctx.createBufferSource();
              srcNode.buffer = buf;
              srcNode.playbackRate.setValueAtTime(1.0, ctx.currentTime);
              srcNode.connect(state.voiceGain);
              state._activeStudioSource = srcNode;
              const startedAt = ctx.currentTime;
              srcNode.onended = finish;
              srcNode.start(0);
              startVisemeLoop(() => Math.max(0, ctx.currentTime - startedAt));
            } catch (e) {
              playViaHtmlAudio();
            }
          });
          return;
        }
        playViaHtmlAudio();
      };

      if (startDelayMs > 0) {
        setTimeout(launchNow, startDelayMs);
      } else {
        launchNow();
      }
      return true;
    }

    function stopCurrentVoice() {
      stopStudioNeuralAudio();
      state.activeNodes.forEach(node => {
        try { node.stop(); } catch (e) {}
        try { node.disconnect(); } catch (e) {}
      });
      state.activeNodes = [];
      state.syllableTimers.forEach(id => clearTimeout(id));
      state.syllableTimers = [];
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      try { if (window.AndroidTTS && typeof window.AndroidTTS.stop === 'function') window.AndroidTTS.stop(); } catch (e) {}
      if (state.browserSpeakDelayTimer) { clearTimeout(state.browserSpeakDelayTimer); state.browserSpeakDelayTimer = null; }
      if (state.browserStartWatchdog) { clearTimeout(state.browserStartWatchdog); state.browserStartWatchdog = null; }
      if (state.browserMaxTimer) { clearTimeout(state.browserMaxTimer); state.browserMaxTimer = null; }
      if (state.browserKeepaliveTimer) { clearInterval(state.browserKeepaliveTimer); state.browserKeepaliveTimer = null; }
      state._ttsTimeline = null;
      if (state.lipSyncRAF) { cancelAnimationFrame(state.lipSyncRAF); state.lipSyncRAF = null; }
      window.__activeUtterance = null;
      state.isSpeaking = false;
      state.anim.targetMouthOpen = 0;
      state.anim.targetMouthRound = 0;
      state.anim.activePhoneme = 'closed';
      state.anim.targetMouthTeeth = 0;
    }

    /* ============================================================
       3B. REAL AI VOICE: ELEVENLABS TEXT-TO-SPEECH (+ BROWSER FALLBACK)
       ============================================================ */

    const VOICE_SETTINGS_KEY = 'rpsArena.voiceSettings.v7';


    // Clean All-Ages MP4 Video Drop-In (Maya & Kai)
    // Drop the downloaded Maya & Kai MP4 clips into assets/avatar/videos/ as:
    //   assets/avatar/videos/maya_reactive.mp4
    //   assets/avatar/videos/kai_reactive.mp4
    // Auto-plays on intro/featured speech with native voice + lip-sync,
    // and falls back cleanly to Browser Speech if files are absent.
    const STUDIO_AVATAR_VIDEOS = {
      maya: {
        intro: 'assets/avatar/videos/maya_reactive.mp4',
        win:   'assets/avatar/videos/maya_win.mp4',
        angry: 'assets/avatar/videos/maya_angry.mp4',
      },
      kai: {
        intro: 'assets/avatar/videos/kai_reactive.mp4',
        win:   'assets/avatar/videos/kai_win.mp4',
        angry: 'assets/avatar/videos/kai_angry.mp4',
      },
    };
    const studioVideoPool = {};
    const studioVideoState = { active: false, charId: null, vid: null, alpha: 0, raf: null };

    function stopStudioAvatarVideo() {
      if (studioVideoState.raf) { cancelAnimationFrame(studioVideoState.raf); studioVideoState.raf = null; }
      if (studioVideoState.vid) {
        try { studioVideoState.vid.pause(); } catch (e) {}
      }
      studioVideoState.active = false;
      state.isSpeaking = false;
      state.anim.targetMouthOpen = 0;
    }

    function playStudioAvatarVideo(charId, text, cue = 'intro') {
      const charMap = STUDIO_AVATAR_VIDEOS[charId];
      const src = charMap && (charMap[cue] || charMap.intro);
      if (!src) return false;
      const poolKey = `${charId}:${cue}`;
      let vid = studioVideoPool[poolKey];
      if (!vid) {
        vid = document.createElement('video');
        vid.src = src;
        vid.playsInline = true;
        vid.preload = 'metadata';
        vid.crossOrigin = 'anonymous';
        vid.dataset.failed = '0';
        vid.addEventListener('error', () => { vid.dataset.failed = '1'; });
        studioVideoPool[poolKey] = vid;
      }
      if (vid.dataset.failed === '1') return false;
      stopStudioAvatarVideo();
      vid.muted = !!state.muted;
      vid.volume = Math.min(1, state.masterVolume || 0.85);
      try { vid.currentTime = 0; } catch (e) {}
      const p = vid.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          studioVideoState.active = true;
          studioVideoState.charId = charId;
          studioVideoState.vid = vid;
          state.isSpeaking = true;
          showSubtitle(text, 8500, 'Studio Video Voice');
          const tick = () => {
            if (!studioVideoState.active || studioVideoState.vid !== vid) return;
            if (vid.ended || vid.paused) {
              stopStudioAvatarVideo();
              return;
            }
            studioVideoState.raf = requestAnimationFrame(tick);
          };
          studioVideoState.raf = requestAnimationFrame(tick);
        }).catch(() => {
          vid.dataset.failed = '1';
          stopStudioAvatarVideo();
          speakWithBrowserTTS(text, charId);
        });
        return true;
      }
      return false;
    }

    function loadVoiceSettings() {
      try {
        const raw = localStorage.getItem(VOICE_SETTINGS_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (saved.voiceMode === 'elevenlabs' || saved.voiceMode === 'browser') state.voiceMode = saved.voiceMode;
        if (typeof saved.elevenLabsKey === 'string') state.elevenLabsKey = saved.elevenLabsKey;
        if (saved.elevenLabsVoiceIds) Object.assign(state.elevenLabsVoiceIds, saved.elevenLabsVoiceIds);
        if (saved.browserVoiceURI) Object.assign(state.browserVoiceURI, saved.browserVoiceURI);
      } catch (e) { /* ignore corrupt storage */ }
    }

    function saveVoiceSettings() {
      try {
        localStorage.setItem(VOICE_SETTINGS_KEY, JSON.stringify({
          voiceMode: state.voiceMode,
          elevenLabsKey: state.elevenLabsKey,
          elevenLabsVoiceIds: state.elevenLabsVoiceIds,
          browserVoiceURI: state.browserVoiceURI
        }));
      } catch (e) { /* storage unavailable (private mode, quota, etc.) -- non-fatal */ }
    }

    function setVoiceMode(mode) {
      state.voiceMode = mode;
      saveVoiceSettings();
    }

    function setElevenLabsKey(key) {
      state.elevenLabsKey = (key || '').trim();
      saveVoiceSettings();
    }

    function setElevenLabsVoiceId(charId, voiceId) {
      if (!state.elevenLabsVoiceIds[charId]) return;
      state.elevenLabsVoiceIds[charId] = (voiceId || '').trim() || state.elevenLabsVoiceIds[charId];
      saveVoiceSettings();
    }

    // Amplitude-driven lip sync for any real audio routed through state.voiceAnalyser
    // (used for ElevenLabs playback, which is a genuine decoded audio buffer).
    // The analyser itself only ever sees the signal after voiceBandpass (set
    // up in initAudioEngine), i.e. filtered down to roughly the vocal range,
    // so this is reading speech energy rather than low rumble or hiss.
    function _runLipSyncLoop() {
      if (!state.isSpeaking || !state.voiceAnalyser) { state.lipSyncRAF = null; return; }
      const fftSize = state.voiceAnalyser.fftSize;
      const timeData = new Uint8Array(fftSize);
      const freqData = new Uint8Array(state.voiceAnalyser.frequencyBinCount);
      state.voiceAnalyser.getByteTimeDomainData(timeData);
      state.voiceAnalyser.getByteFrequencyData(freqData);

      let sum = 0;
      for (let i = 0; i < timeData.length; i++) { const v = (timeData[i] - 128) / 128; sum += v * v; }
      const rms = Math.sqrt(sum / timeData.length);

      // 3-band formant FFT classifier (F1 jaw openness / F2 spread vs rounding / F3 fricative F/V)
      // Directly drives all 6 real-photo visemes locked to the exact live audio waveform!
      const nBins = freqData.length;
      const avg = (a, b) => {
        const hi = Math.min(nBins, b);
        if (hi <= a) return 0;
        let s = 0;
        for (let i = a; i < hi; i++) s += freqData[i];
        return s / (hi - a);
      };
      const f1 = avg(3, 12);    // ~250-950 Hz: OO / AA vowel energy
      const f2 = avg(13, 32);   // ~1000-2700 Hz: EE / IH spread vowel energy
      const f3 = avg(33, 62);   // ~2800-5200 Hz: F / V / S fricative energy
      const tot = f1 + f2 + f3 + 1;
      const f1r = f1 / tot;
      const f2r = f2 / tot;
      const f3r = f3 / tot;

      const gated = Math.max(0, rms - 0.015);
      const targetRms = Math.min(1, gated * 3.8);
      const prevEnv = state._voiceEnvelope || 0;
      const coeff = targetRms > prevEnv ? 0.72 : 0.30;
      const env = prevEnv + (targetRms - prevEnv) * coeff;
      state._voiceEnvelope = env;

      const mouthOpen = Math.min(1.0, env * 2.0);
      state.anim.targetMouthOpen = mouthOpen;
      state.anim.targetMouthWidth = (f2r - f1r) * 1.2 * Math.min(1, env * 1.6);
      state.anim.targetMouthRound = Math.max(0, (f1r - f2r - 0.08) * 2.4) * Math.min(1, env * 1.5);
      state.anim.targetMouthTeeth = Math.max(0, (f2r + f3r - 0.45) * 1.8) * Math.min(1, env * 1.4);

      if (env < 0.055) {
        state.anim.activePhoneme = 'closed';
      } else if (f3r > 0.34 && env < 0.36) {
        state.anim.activePhoneme = 'talk_fv';
      } else if (f1r > 0.56 && f2r < 0.28) {
        state.anim.activePhoneme = 'talk_oo';
      } else if (env > 0.54) {
        state.anim.activePhoneme = 'talk_wide';
      } else if (f2r > 0.38) {
        state.anim.activePhoneme = 'talk_ee';
      } else {
        state.anim.activePhoneme = 'talk_open';
      }
      state.lipSyncRAF = requestAnimationFrame(_runLipSyncLoop);
    }

    function _endSpeaking() {
      if (state.browserKeepaliveTimer) { clearInterval(state.browserKeepaliveTimer); state.browserKeepaliveTimer = null; }
      const wasSpeaking = !!state.isSpeaking;
      state.isSpeaking = false;
      state._musicDucked = false;
      if (typeof _applyMusicGain === 'function') _applyMusicGain(0.28);
      state.anim.targetMouthOpen = 0;
      state.anim.targetMouthRound = 0;
      state.anim.activePhoneme = 'closed';
      state.anim.targetMouthTeeth = 0;
      setExpression(state.expression);
      if (state.lipSyncRAF) { cancelAnimationFrame(state.lipSyncRAF); state.lipSyncRAF = null; }
      if (wasSpeaking) {
        try { window.dispatchEvent(new CustomEvent('rps:voiceEnded')); } catch (e) {}
      }
    }
    window.isArenaBusy = () => !!(state.isPlayingRound || state.isSpeaking);

    /**
     * Real AI voice via the ElevenLabs Text-to-Speech API
     * (POST /v1/text-to-speech/{voice_id}, auth header `xi-api-key`).
     * Requires the player's own ElevenLabs API key, entered in Voice Settings
     * and kept only in this browser's localStorage -- it is sent directly
     * from the browser to ElevenLabs and never touches any server of ours.
     * On any failure (bad key, offline, rate limit) this falls back to the
     * browser's built-in speech synthesis so the game never goes silent.
     */
    async function speakWithElevenLabs(text, charId, hooks = {}) {
      const ctx = initAudioEngine();
      if (!ctx || !state.voiceGain) { speakWithBrowserTTS(text, charId, false, hooks); return; }
      const voiceId = state.elevenLabsVoiceIds[charId] || state.elevenLabsVoiceIds.maya;

      state.isSpeaking = true;
      updateAudioStatusUI && updateAudioStatusUI();

      try {
        const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
          method: 'POST',
          headers: { 'xi-api-key': state.elevenLabsKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text,
            model_id: state.elevenLabsModelId,
            voice_settings: { stability: 0.45, similarity_boost: 0.82, style: 0.35, use_speaker_boost: true }
          })
        });
        if (!resp.ok) throw new Error('ElevenLabs HTTP ' + resp.status);
        const arrayBuf = await resp.arrayBuffer();
        const audioBuf = await ctx.decodeAudioData(arrayBuf);

        const src = ctx.createBufferSource();
        src.buffer = audioBuf;
        src.connect(state.voiceGain);
        // Analysis-only path: through the vocal-range bandpass, never
        // straight to voiceAnalyser (see initAudioEngine). Doesn't touch
        // the audible signal above, only what the lip sync reads.
        src.connect(state.voiceBandpass);
        state.activeNodes.push(src);

        state._voiceEnvelope = 0;
        src.onended = () => {
          _endSpeaking();
          if (hooks && typeof hooks.onEnd === 'function') {
            try { hooks.onEnd(); } catch (e) {}
          }
        };
        src.start();
        if (hooks && typeof hooks.onStart === 'function') {
          try { hooks.onStart(); } catch (e) {}
        }
        _runLipSyncLoop();
      } catch (err) {
        console.warn('[voice] ElevenLabs request failed, falling back to browser speech:', err);
        speakWithBrowserTTS(text, charId, false, hooks);
      }
    }

    function setBrowserVoiceURI(charId, uri) {
      if (!state.browserVoiceURI) state.browserVoiceURI = { maya: '', kai: '' };
      state.browserVoiceURI[charId] = uri || '';
      saveVoiceSettings();
    }
    window.setBrowserVoiceURI = setBrowserVoiceURI;

        if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          try { if (typeof populateBrowserVoiceDropdown === 'function') populateBrowserVoiceDropdown(); } catch (e) {}
        };
      } catch (e) {}
    }

    function getRankedBrowserVoices(charId, localOnly = false) {
      if (!('speechSynthesis' in window)) return [];
      const voices = window.speechSynthesis.getVoices() || [];
      const wantFemale = charId === 'maya';
      // Explicitly exclude OS novelty, robotic, and musical-instrument voices (e.g. macOS Cellos/Bells/Organ/Zarvox)
      const noveltyOrInstrumentRe = /cellos|bells|organ|pipe organ|bahh|boing|bubbles|good news|bad news|hysterical|trinoids|whisper|zarvox|albert|jester|superstar|wobble|ralph|kathy|junior|flo|grandma|grandpa|eddy|reed|rocko|sandy|shelley|espeak|festival|novelty|robot|sing|melody|music/i;
      const humanVoices = voices.filter((v) => !noveltyOrInstrumentRe.test((v.name || '') + ' ' + (v.voiceURI || '')));
      const baseVoices = humanVoices.length ? humanVoices : voices;

      const femaleRe = /\b(?:aria|jenny|ava|emma|sonia|libby|samantha|zira|hazel|susan|victoria|karen|moira|tessa|neerja|heera|allison|kate|serena|claire|fiona|veena|meijia|female|woman)\b/i;
      const maleRe = /\b(?:andrew|guy|brian|davis|ryan|christopher|eric|roger|steffan|daniel|david|mark|george|oliver|alex|prabhat|thomas|james|rishi|aaron|arthur|male|man)\b/i;
      const neuralRe = /natural|neural|online|aria|jenny|ava|emma|sonia|libby|guy|andrew|brian|ryan|google us english|google uk english|samantha|siri|enhanced|premium/i;
      const legacyRoboticRe = /microsoft zira|microsoft david|microsoft mark|microsoft hazel|microsoft george|espeak/i;

      const isEn = (v) => /^en/i.test(v.lang || '');
      const isGenderMatch = (v) => {
        const name = (v.name || '') + ' ' + (v.voiceURI || '');
        if (wantFemale) return femaleRe.test(name) && !maleRe.test(name);
        return maleRe.test(name) && !femaleRe.test(name);
      };

      // Keep the gender constraint even when no preferred locale or local voice is available.
      let pool = baseVoices.filter((v) => isEn(v) && isGenderMatch(v) && (!localOnly || v.localService));
      if (!pool.length) pool = baseVoices.filter((v) => isGenderMatch(v) && (!localOnly || v.localService));
      if (!pool.length && localOnly) pool = baseVoices.filter((v) => isEn(v) && isGenderMatch(v));

      const scoreVoice = (v) => {
        let s = 0;
        const name = (v.name || '') + ' ' + (v.voiceURI || '');
        if (/^en-US/i.test(v.lang || '')) s += 30;
        else if (/^en/i.test(v.lang || '')) s += 20;
        if (neuralRe.test(name)) s += 90;
        if (legacyRoboticRe.test(name)) s -= 25;
        if (v.localService) s += localOnly ? 60 : 14;
        if (isGenderMatch(v)) s += 100;
        return s;
      };

      return [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a));
    }

    function populateBrowserVoiceDropdown() {
      const sel = document.getElementById('browser-voice-select');
      if (!sel || !('speechSynthesis' in window)) return;
      const charId = state.character || 'maya';
      const ranked = getRankedBrowserVoices(charId);
      const savedURI = (state.browserVoiceURI && state.browserVoiceURI[charId]) || '';

      sel.innerHTML = '';
      const autoOpt = document.createElement('option');
      autoOpt.value = '';
      const topName = ranked[0] ? ` (${ranked[0].name})` : '';
      autoOpt.textContent = `Auto — Best Natural Voice${topName}`;
      sel.appendChild(autoOpt);

      ranked.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v.voiceURI;
        opt.textContent = `${v.name} [${v.lang}]`;
        if (v.voiceURI === savedURI) opt.selected = true;
        sel.appendChild(opt);
      });
    }
    window.populateBrowserVoiceDropdown = populateBrowserVoiceDropdown;

    // --- Text-driven viseme timeline, for voices with no real audio to --
    // --- analyse (browser SpeechSynthesis exposes no waveform/amplitude). -
    //
    // Without access to the actual audio, the best available cue is the
    // text itself: split into words and syllables, estimate how long the
    // utterance will take to speak, and schedule a mouth-open curve across
    // that duration with a shape (gentle vowel-dependent open, brief close
    // between syllables) that reads as talking instead of a jaw flapping on
    // a fixed timer. onboundary word events (where supported) resync this
    // clock to the engine's real progress, so drift between our estimate
    // and the actual speech doesn't build up over a long line.
    // Compact 9-viseme phoneme lookup table (open, width [-0.5..0.5], round [0..1], teeth [0..1])
    const VISEME_SHAPES = {
      MBP:  { open: 0.02, width:  0.04, round: 0.00, teeth: 0.00 },
      FV:   { open: 0.19, width:  0.16, round: 0.00, teeth: 0.90 },
      THL:  { open: 0.30, width:  0.22, round: 0.00, teeth: 0.68 },
      EE:   { open: 0.46, width:  0.46, round: 0.00, teeth: 0.80 },
      EH:   { open: 0.66, width:  0.34, round: 0.05, teeth: 0.50 },
      AH:   { open: 0.95, width:  0.18, round: 0.10, teeth: 0.38 },
      OH:   { open: 0.76, width: -0.28, round: 0.78, teeth: 0.10 },
      OO:   { open: 0.48, width: -0.46, round: 1.00, teeth: 0.04 },
      REST: { open: 0.03, width:  0.05, round: 0.00, teeth: 0.00 },
    };
    function classifyVisemeVowel(syl) {
      const s = (syl || '').toLowerCase();
      if (!s) return VISEME_SHAPES.AH;
      if (/oo|ou|u|w/.test(s)) return VISEME_SHAPES.OO;
      if (/o|aw|au/.test(s)) return VISEME_SHAPES.OH;
      if (/ee|ea|ie|i|y/.test(s)) return VISEME_SHAPES.EE;
      if (/e|ai|ay/.test(s)) return VISEME_SHAPES.EH;
      return VISEME_SHAPES.AH;
    }
    function classifyOnsetViseme(syl) {
      const s = (syl || '').toLowerCase();
      if (/^[mbp]/.test(s)) return VISEME_SHAPES.MBP;
      if (/^[fv]/.test(s)) return VISEME_SHAPES.FV;
      if (/^(th|ch|sh|s|z|t|d|n|l)/.test(s)) return VISEME_SHAPES.THL;
      return null;
    }
    function splitWordIntoSyllables(word) {
      const cleaned = (word || '').replace(/[^a-zA-Z']/g, '').toLowerCase();
      if (!cleaned) return [];
      const parts = cleaned.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))?/gi);
      return (parts && parts.length) ? parts : [cleaned];
    }
    function estimateSpeechDurationSec(text, rate = 1.0, isCloudNeural = false) {
      // Split on whitespace AND em/en dashes so "are—Rock" counts as 2 real words + pause
      const cleaned = (text || '').replace(/[—–]+/g, ' — ').trim();
      const words = cleaned.split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w));
      const safeRate = Math.max(0.55, rate || 1.0);
      const totalChars = words.reduce((acc, w) => acc + w.replace(/[^a-zA-Z]/g, '').length, 0);
      const commas = ((text || '').match(/[,;—–-]/g) || []).length;
      const stops = ((text || '').match(/[.!?]/g) || []).length;
      // Empirically calibrated to Microsoft Ava / Andrew Online & local English TTS
      if (isCloudNeural) {
        return Math.max(0.55, (totalChars / (13.2 * safeRate)) + commas * 0.14 + stops * 0.22 + 0.12);
      }
      return Math.max(0.60, (totalChars / (11.8 * safeRate)) + commas * 0.16 + stops * 0.25 + 0.14);
    }

    // Verified English word -> accurate lip viseme sequences (fixes "scissors", "you", "ready", "paper", "rock", etc.)
    const PHONEME_DICT = {
      rock:     [['talk_open', 1.2], ['talk_wide', 0.9], ['talk_open', 0.6]],
      paper:    [['closed', 0.45], ['talk_open', 1.0], ['closed', 0.45], ['talk_open', 0.9]],
      scissors: [['talk_ee', 0.9], ['talk_ee', 0.85], ['talk_open', 1.0], ['talk_ee', 0.6]],
      shoot:    [['talk_open', 0.6], ['talk_oo', 1.4], ['talk_open', 0.45]],
      ready:    [['talk_open', 1.0], ['talk_ee', 1.05]],
      whenever: [['talk_oo', 0.5], ['talk_open', 1.0], ['talk_fv', 0.65], ['talk_open', 0.9]],
      you:      [['talk_ee', 0.4], ['talk_oo', 1.35]],
      your:     [['talk_ee', 0.35], ['talk_oo', 1.2], ['talk_open', 0.5]],
      are:      [['talk_wide', 1.45]],
      im:       [['talk_wide', 1.0], ['closed', 0.55]],
      i:        [['talk_wide', 1.1], ['talk_ee', 0.65]],
      or:       [['talk_oo', 0.95], ['talk_open', 0.65]],
      maya:     [['closed', 0.45], ['talk_wide', 1.1], ['talk_ee', 0.7], ['talk_open', 0.9]],
      kai:      [['talk_wide', 1.15], ['talk_ee', 0.85]],
      yo:       [['talk_ee', 0.4], ['talk_oo', 1.35]],
      hi:       [['talk_open', 0.4], ['talk_wide', 1.0], ['talk_ee', 0.75]],
      hey:      [['talk_open', 0.5], ['talk_ee', 1.2]],
      good:     [['talk_oo', 1.05], ['talk_open', 0.55]],
      game:     [['talk_open', 1.05], ['talk_ee', 0.55], ['closed', 0.5]],
      fair:     [['talk_fv', 0.65], ['talk_open', 1.2]],
      win:      [['talk_oo', 0.5], ['talk_ee', 1.1]],
      wins:     [['talk_oo', 0.5], ['talk_ee', 1.2]],
      won:      [['talk_oo', 0.5], ['talk_open', 1.05]],
      nice:     [['talk_wide', 0.95], ['talk_ee', 0.95]],
      move:     [['closed', 0.45], ['talk_oo', 1.25], ['talk_fv', 0.65]],
      go:       [['talk_oo', 1.35]],
      lets:     [['talk_open', 1.0], ['talk_ee', 0.75]],
      jump:     [['talk_open', 1.0], ['closed', 0.55]],
      arcade:   [['talk_wide', 1.0], ['talk_open', 1.05], ['talk_ee', 0.6]],
      match:    [['closed', 0.45], ['talk_wide', 1.15], ['talk_open', 0.65]],
      clean:    [['talk_ee', 1.3]],
      strategy: [['talk_ee', 0.65], ['talk_wide', 1.05], ['talk_open', 0.85], ['talk_ee', 1.0]],
      beats:    [['closed', 0.45], ['talk_ee', 1.25]],
      luck:     [['talk_open', 1.15]],
      every:    [['talk_open', 0.95], ['talk_fv', 0.65], ['talk_ee', 0.95]],
      time:     [['talk_wide', 1.05], ['talk_ee', 0.6], ['closed', 0.5]],
      board:    [['closed', 0.45], ['talk_oo', 1.05], ['talk_open', 0.65]],
      another:  [['talk_open', 0.95], ['talk_open', 1.0], ['talk_open', 0.8]],
      try:      [['talk_wide', 0.95], ['talk_ee', 0.8]],
      mixing:   [['closed', 0.45], ['talk_ee', 0.9], ['talk_ee', 0.9]],
      up:       [['talk_open', 0.85], ['closed', 0.5]],
      next:     [['talk_open', 0.95], ['talk_ee', 0.75]],
      throw:    [['talk_open', 0.55], ['talk_oo', 1.3]],
      best:     [['closed', 0.45], ['talk_open', 0.95], ['talk_ee', 0.65]],
      show:     [['talk_open', 0.55], ['talk_oo', 1.3]],
      me:       [['closed', 0.45], ['talk_ee', 1.2]],
      my:       [['closed', 0.45], ['talk_wide', 0.9], ['talk_ee', 0.7]],
      we:       [['talk_oo', 0.45], ['talk_ee', 1.2]],
      to:       [['talk_oo', 1.05]],
      for:      [['talk_fv', 0.6], ['talk_oo', 0.8], ['talk_open', 0.5]],
      of:       [['talk_open', 0.75], ['talk_fv', 0.6]],
      off:      [['talk_open', 0.8], ['talk_fv', 0.65]],
      the:      [['talk_open', 0.9]],
      that:     [['talk_open', 1.05]],
      this:     [['talk_ee', 1.0]],
      with:     [['talk_oo', 0.45], ['talk_ee', 0.95]],
      warm:     [['talk_oo', 0.6], ['talk_open', 1.05], ['closed', 0.45]],
      warming:  [['talk_oo', 0.55], ['talk_open', 1.0], ['closed', 0.45], ['talk_ee', 0.9]],
      draw:     [['talk_wide', 1.25], ['talk_open', 0.5]],
      guard:    [['talk_wide', 1.2], ['talk_open', 0.55]],
      caught:   [['talk_wide', 1.25]],
      totally:  [['talk_oo', 0.9], ['talk_open', 0.9], ['talk_ee', 0.9]],
      reflexes: [['talk_ee', 0.9], ['talk_fv', 0.6], ['talk_open', 0.9], ['talk_ee', 0.95]],
    };

    const VISEME_PRESETS = {
      closed:    { viseme: 'closed',    open: 0.0,  width: 0.0,   round: 0.0,  teeth: 0.0 },
      talk_fv:   { viseme: 'talk_fv',   open: 0.18, width: 0.20,  round: 0.0,  teeth: 0.9 },
      talk_ee:   { viseme: 'talk_ee',   open: 0.44, width: 0.50,  round: 0.0,  teeth: 0.85 },
      talk_open: { viseme: 'talk_open', open: 0.52, width: 0.20,  round: 0.0,  teeth: 0.45 },
      talk_wide: { viseme: 'talk_wide', open: 0.86, width: 0.15,  round: 0.05, teeth: 0.45 },
      talk_oo:   { viseme: 'talk_oo',   open: 0.50, width: -0.28, round: 0.85, teeth: 0.0 },
    };

    // Nano-scale grapheme-to-viseme tokenizer with verified English dictionary
    function tokenizeWordToNanoPhonemes(word) {
      const w = (word || '').toLowerCase().replace(/[^a-z]/g, '');
      if (!w) return [];
      const dictHit = PHONEME_DICT[w];
      if (dictHit) {
        return dictHit.map(([vKey, durW]) => ({ ...VISEME_PRESETS[vKey], durW }));
      }
      const tokens = [];
      let i = 0;
      while (i < w.length) {
        const two = w.slice(i, i + 2);
        const ch = w[i];
        let v = null;
        let step = 1;
        if (two === 'or' && i >= w.length - 3 && w.length >= 4) {
          // Unstressed -or/-ors ("scissors", "color", "favor") is schwa /ər/, NOT rounded OO!
          v = { ...VISEME_PRESETS.talk_open, durW: 0.95 }; step = 2;
        } else if (two === 'er' || two === 'ir' || two === 'ur') {
          v = { ...VISEME_PRESETS.talk_open, durW: 0.95 }; step = 2;
        } else if (two === 'oo' || two === 'ou' || two === 'ow' || two === 'oa' || two === 'ue') {
          v = { ...VISEME_PRESETS.talk_oo, durW: 1.25 }; step = 2;
        } else if (two === 'ee' || two === 'ea' || two === 'ey' || two === 'ie') {
          v = { ...VISEME_PRESETS.talk_ee, durW: 1.25 }; step = 2;
        } else if (two === 'ai' || two === 'ay' || two === 'au' || two === 'aw' || two === 'ar') {
          v = { ...VISEME_PRESETS.talk_wide, durW: 1.25 }; step = 2;
        } else if (two === 'ph') {
          v = { ...VISEME_PRESETS.talk_fv, durW: 0.65 }; step = 2;
        } else if (two === 'th' || two === 'sh' || two === 'ch') {
          v = { ...VISEME_PRESETS.talk_open, durW: 0.6 }; step = 2;
        } else if (ch === 'm' || ch === 'b' || ch === 'p') {
          v = { ...VISEME_PRESETS.closed, durW: 0.50 };
        } else if (ch === 'f' || ch === 'v') {
          v = { ...VISEME_PRESETS.talk_fv, durW: 0.65 };
        } else if (ch === 'o') {
          const isRoundO = i === w.length - 1 || w[i + 1] === 'w' || w[i + 1] === 'o' || w[i + 1] === 'u';
          v = isRoundO
            ? { ...VISEME_PRESETS.talk_oo, durW: 1.0 }
            : { ...VISEME_PRESETS.talk_open, durW: 1.0 };
        } else if (ch === 'w' || ch === 'q') {
          v = { ...VISEME_PRESETS.talk_oo, durW: 0.55 };
        } else if (ch === 'a') {
          const isWideA = (i <= 2 && w.length >= 3) || w[i + 1] === 'r' || w[i + 1] === 'l';
          v = isWideA
            ? { ...VISEME_PRESETS.talk_wide, durW: 1.1 }
            : { ...VISEME_PRESETS.talk_open, durW: 1.0 };
        } else if (ch === 'i' || ch === 'y') {
          v = { ...VISEME_PRESETS.talk_ee, durW: 1.05 };
        } else if (ch === 'e') {
          if (i === w.length - 1 && w.length > 2) { i += 1; continue; }
          v = { ...VISEME_PRESETS.talk_open, durW: 1.0 };
        } else if (ch === 'u') {
          v = { ...VISEME_PRESETS.talk_open, durW: 1.0 };
        } else if (ch === 's' || ch === 'z' || ch === 'x') {
          v = { ...VISEME_PRESETS.talk_ee, durW: 0.55 };
        } else {
          // Inner-mouth consonants (t,d,n,l,r,k,g,j,h,c) coarticulate naturally
          i += 1;
          continue;
        }
        if (v) {
          if (tokens.length && tokens[tokens.length - 1].viseme === v.viseme) {
            tokens[tokens.length - 1].durW += v.durW * 0.45;
          } else {
            tokens.push(v);
          }
        }
        i += step;
      }
      if (!tokens.length) tokens.push({ ...VISEME_PRESETS.talk_open, durW: 1.0 });
      return tokens;
    }

    function buildVisemeTimeline(text, totalDurationSec) {
      // Split em/en dashes cleanly so "are—Rock," becomes ["are—", "Rock,"] with a real breath pause
      const normalized = (text || '').replace(/([—–-]+)/g, '$1 ').trim();
      const rawWords = normalized.split(/\s+/).filter(Boolean);
      if (!rawWords.length || !(totalDurationSec > 0)) return [];
      const weights = rawWords.map(w => {
        const letters = Math.max(2, w.replace(/[^a-zA-Z]/g, '').length);
        const pauseBoost = /[.!?]$/.test(w) ? 2.6 : /[,;—–-]$/.test(w) ? 1.8 : 0;
        return letters + pauseBoost;
      });
      const totalWeight = weights.reduce((a, b) => a + b, 0) || rawWords.length;
      const timeline = [];
      let cursor = 0;
      rawWords.forEach((word, wi) => {
        const hasStop = /[.!?]$/.test(word);
        const hasComma = /[,;—–-]$/.test(word);
        const isLastSingle = rawWords.length === 1;
        const totalWordDur = Math.max(0.14, totalDurationSec * (weights[wi] / totalWeight));
        const pauseDur = isLastSingle ? Math.min(0.05, totalWordDur * 0.10)
          : hasStop ? Math.min(0.20, totalWordDur * 0.24)
          : hasComma ? Math.min(0.13, totalWordDur * 0.19) : 0;
        const spokenDur = Math.max(0.09, totalWordDur - pauseDur);
        const tokens = tokenizeWordToNanoPhonemes(word);
        const sumW = tokens.reduce((a, b) => a + b.durW, 0) || 1;
        let wCur = cursor;
        tokens.forEach(tok => {
          const segDur = spokenDur * (tok.durW / sumW);
          timeline.push({
            start: wCur, peakAt: wCur + segDur * 0.18, closeAt: wCur + segDur * 0.85, end: wCur + segDur,
            viseme: tok.viseme, open: tok.open, width: tok.width, round: tok.round, teeth: tok.teeth, hold: true
          });
          wCur += segDur;
        });
        cursor += spokenDur;
        if (pauseDur > 0.02) {
          timeline.push({
            start: cursor, peakAt: cursor + pauseDur * 0.5, closeAt: cursor + pauseDur, end: cursor + pauseDur,
            viseme: 'closed', open: 0, width: 0, round: 0, teeth: 0, hold: true
          });
          cursor += pauseDur;
        }
      });
      return timeline;
    }
    function sampleVisemeTimeline(timeline, elapsedSec) {
      if (!timeline || !timeline.length) return VISEME_SHAPES.REST;
      for (let i = 0; i < timeline.length; i++) {
        const seg = timeline[i];
        if (elapsedSec >= seg.start && elapsedSec < seg.end) {
          if (seg.hold) return { viseme: seg.viseme || 'talk_open', open: seg.open, width: seg.width, round: seg.round, teeth: seg.teeth };
          let amt;
          if (elapsedSec < seg.peakAt) amt = (elapsedSec - seg.start) / Math.max(0.001, seg.peakAt - seg.start);
          else if (elapsedSec < seg.closeAt) amt = 1;
          else amt = 1 - (elapsedSec - seg.closeAt) / Math.max(0.001, seg.end - seg.closeAt);
          amt = Math.max(0, Math.min(1, amt));
          // Ease-out curve keeps vowels legible instead of triangular spikes
          const shaped = Math.sin(amt * Math.PI * 0.5);
          return {
            open: seg.open * shaped,
            width: seg.width * shaped,
            round: (seg.round || 0) * shaped,
            teeth: (seg.teeth || 0) * shaped,
          };
        }
      }
      return VISEME_SHAPES.REST;
    }
    function _runBrowserLipSyncLoop() {
      if (!state.isSpeaking || !state._ttsTimeline) { state.lipSyncRAF = null; return; }
      const elapsedSec = (performance.now() - state._ttsStartMs) / 1000;
      const shape = sampleVisemeTimeline(state._ttsTimeline, elapsedSec);
      state.anim.targetMouthOpen = shape.open;
      state.anim.targetMouthWidth = shape.width;
      state.anim.targetMouthRound = shape.round || 0;
      state.anim.targetMouthTeeth = shape.teeth || 0;
      state.anim.activePhoneme = shape.viseme || (shape.open > 0.14 ? 'talk_open' : 'closed');
      state.lipSyncRAF = requestAnimationFrame(_runBrowserLipSyncLoop);
    }

    /**
     * Pure Browser Speech Synthesis Engine:
     * - Prioritizes instant local OS voices (zero network delay) while supporting any selected browser voice
     * - Handles Chromium's cancel()+speak() race cleanly and prevents utterance garbage collection
     * - If a chosen remote voice stalls (>2.4s), retries once with native OS default voice (utter.voice = null)
     * - Animates Lucia's lips strictly while speech is playing and always cleans up cleanly
     */
    function speakWithBrowserTTS(text, charId, retryWithDefault = false, hooks = {}) {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        if (!playStudioNeuralAudio(charId, text, hooks, true)) {
          _endSpeaking();
          if (hooks && typeof hooks.onEnd === 'function') {
            try { hooks.onEnd(); } catch (e) {}
          }
        }
        return;
      }

      if (state.browserSpeakDelayTimer) { clearTimeout(state.browserSpeakDelayTimer); state.browserSpeakDelayTimer = null; }
      if (state.browserStartWatchdog) { clearTimeout(state.browserStartWatchdog); state.browserStartWatchdog = null; }
      if (state.browserMaxTimer) { clearTimeout(state.browserMaxTimer); state.browserMaxTimer = null; }
      state._ttsTimeline = null;

      const synth = window.speechSynthesis;
      const wasBusy = synth.speaking || synth.pending;
      try { synth.cancel(); } catch (e) {}

      const launchSpeak = () => {
        const utter = new SpeechSynthesisUtterance(text);

        let chosenLabel = 'Browser Voice';
        const ranked = getRankedBrowserVoices(charId, !!retryWithDefault);
        const savedURI = (!retryWithDefault && state.browserVoiceURI && state.browserVoiceURI[charId]) || '';
        const pick = (savedURI && ranked.find(v => v.voiceURI === savedURI)) || ranked[0];
        if (!pick) {
          const exactStudioTrack = findStudioTrack(charId, text, '', false);
          if (exactStudioTrack) {
            playStudioNeuralAudio(charId, text, hooks, true);
          } else {
            console.warn(`[voice] no gender-matched browser voice or exact studio track for ${charId}`);
            _endSpeaking();
            if (hooks && typeof hooks.onEnd === 'function') {
              try { hooks.onEnd(); } catch (e) {}
            }
          }
          return;
        }
        window.__activeUtterance = utter;
        utter.voice = pick;
        utter.lang = pick.lang || 'en-US';
        chosenLabel = `Browser · ${pick.name.split(' ').slice(0, 2).join(' ')}`;

        const moodTagEl = document.getElementById('subtitle-mood-tag');
        if (moodTagEl) moodTagEl.textContent = chosenLabel;

        const params = state.voiceParams[charId] || { pitch: 1.0, tempo: 1.0 };
        const basePitch = charId === 'kai' ? 1.00 : 1.08;
        const baseRate = charId === 'kai' ? 0.93 : 0.91;
        utter.pitch = Math.max(0.5, Math.min(1.8, basePitch * (params.pitch || 1.0)));
        utter.rate = Math.max(0.75, Math.min(1.45, baseRate * (params.tempo || 1.0)));
        // Same "voice sits forward" boost as the ElevenLabs path above,
        // applied here as a multiplier on the master volume rather than a
        // separate Web Audio gain node (native speechSynthesis voices
        // don't run through the Web Audio graph at all) -- still clamped
        // to the API's 0-1 ceiling, so it can't distort or exceed full.
        utter.volume = Math.max(0, Math.min(1, state.muted ? 0 : state.masterVolume * 1.3));

        let started = false;
        let finished = false;

        const cleanupSpeech = () => {
          if (finished) return;
          finished = true;
          if (state.browserStartWatchdog) { clearTimeout(state.browserStartWatchdog); state.browserStartWatchdog = null; }
          if (state.browserMaxTimer) { clearTimeout(state.browserMaxTimer); state.browserMaxTimer = null; }
          state._ttsTimeline = null;
          window.__activeUtterance = null;
          _endSpeaking();
          if (hooks && typeof hooks.onEnd === 'function') {
            try { hooks.onEnd(); } catch (e) {}
          }
        };

        const startVisemePlayback = () => {
          state.isSpeaking = true;
          const isCloudNeural = !!(utter.voice && !utter.voice.localService);
          const estSec = estimateSpeechDurationSec(text, utter.rate, isCloudNeural);
          state._ttsTimeline = buildVisemeTimeline(text, estSec);
          state._ttsStartMs = performance.now();
          state._ttsTotalDurationSec = estSec;
          if (!state.lipSyncRAF) _runBrowserLipSyncLoop();
          if (state.browserMaxTimer) clearTimeout(state.browserMaxTimer);
          const maxMs = Math.max(2800, Math.min(10500, estSec * 1000 + 1100));
          state.browserMaxTimer = setTimeout(cleanupSpeech, maxMs);
        };

        utter.onstart = () => {
          if (finished) return;
          started = true;
          if (state.browserStartWatchdog) { clearTimeout(state.browserStartWatchdog); state.browserStartWatchdog = null; }
          if (hooks && typeof hooks.onStart === 'function') {
            try { hooks.onStart(); } catch (e) {}
          }
          startVisemePlayback();
          // Chrome keepalive: prevents Chromium from silently pausing speechSynthesis mid-utterance
          if (state.browserKeepaliveTimer) clearInterval(state.browserKeepaliveTimer);
          state.browserKeepaliveTimer = setInterval(() => {
            try { if (synth.speaking && synth.paused) synth.resume(); } catch (e) {}
          }, 3500);
        };

        let lastBoundaryMs = 0;
        let lastBoundarySyls = 1;
        let adaptiveMsPerSyl = 270;
        const totalWordCount = (text || '').trim().split(/\s+/).filter(Boolean).length;

        utter.onboundary = (event) => {
          if (!started || finished) return;
          if (event && typeof event.charIndex === 'number' && text.length > 0) {
            const slice = text.slice(event.charIndex);
            const mWord = slice.match(/^[^\s]+/);
            const curWord = mWord ? mWord[0] : '';
            if (curWord) {
              const nowMs = performance.now();
              if (lastBoundaryMs > 0) {
                const measuredPerSyl = (nowMs - lastBoundaryMs) / Math.max(1, lastBoundarySyls);
                if (measuredPerSyl >= 95 && measuredPerSyl <= 420) {
                  adaptiveMsPerSyl = adaptiveMsPerSyl * 0.55 + measuredPerSyl * 0.45;
                }
              }
              const syls = splitWordIntoSyllables(curWord);
              const sylCount = Math.max(1, syls.length);
              const rate = Math.max(0.65, utter.rate || 1.0);
              const minDur = totalWordCount === 1 ? 0.58 : 0.28;
              const wordDur = Math.max(minDur, Math.min(1.05, (0.08 + sylCount * (adaptiveMsPerSyl / 1000)) / rate));
              lastBoundaryMs = nowMs;
              lastBoundarySyls = sylCount;
              state._ttsTimeline = buildVisemeTimeline(curWord, wordDur);
              state._ttsStartMs = nowMs;
              if (!state.lipSyncRAF) _runBrowserLipSyncLoop();
            }
          }
        };

        utter.onend = cleanupSpeech;
        utter.onerror = () => {
          if (!started && !finished && !retryWithDefault) {
            finished = true;
            if (state.browserStartWatchdog) { clearTimeout(state.browserStartWatchdog); state.browserStartWatchdog = null; }
            window.__activeUtterance = null;
            speakWithBrowserTTS(text, charId, true, hooks);
          } else {
            cleanupSpeech();
          }
        };

        // Watchdog for stalled/missing OS voices: retries local human voice once,
        // then falls back to a real-human Studio Neural MP3 clip (never musical instrument tones).
        state.browserStartWatchdog = setTimeout(() => {
          if (!started && !finished) {
            finished = true;
            try { synth.cancel(); } catch (e) {}
            window.__activeUtterance = null;
            if (!retryWithDefault) {
              speakWithBrowserTTS(text, charId, true, hooks);
            } else if (!playStudioNeuralAudio(charId, text, hooks, true)) {
              cleanupSpeech();
            }
          }
        }, retryWithDefault ? 1500 : 2400);

        try {
          if (synth.paused) synth.resume();
          synth.speak(utter);
        } catch (err) {
          cleanupSpeech();
        }
      };

      const startWhenVoicesReady = () => {
        const existing = synth.getVoices ? synth.getVoices() : [];
        if (existing && existing.length > 0) {
          launchSpeak();
          return;
        }
        // Chrome/Edge/Android often populate getVoices() asynchronously right after first call
        let waited = 0;
        const poll = () => {
          const list = synth.getVoices ? synth.getVoices() : [];
          if ((list && list.length > 0) || waited >= 420) {
            launchSpeak();
          } else {
            waited += 60;
            state.browserSpeakDelayTimer = setTimeout(poll, 60);
          }
        };
        state.browserSpeakDelayTimer = setTimeout(poll, 60);
      };

      if (wasBusy) {
        state.browserSpeakDelayTimer = setTimeout(startWhenVoicesReady, 65);
      } else {
        startWhenVoicesReady();
      }
    }

    /**
     * Public entry point every character line goes through. Shows the subtitle
     * once, then routes to whichever voice engine is active: ElevenLabs AI
     * voice (real words, needs the player's own API key), native browser
     * speech (real words, zero setup), or the original offline "Stylized
     * Melody" synth below (no real words, but always works).
     */
    function speakMelodious(text, options = {}) {
      unlockAudio();
      stopCurrentVoice();
      state._musicDucked = true;
      if (typeof _applyMusicGain === 'function') _applyMusicGain(0.12);

      const charId = state.character;
      const modeTag = state.voiceMode === 'elevenlabs' && state.elevenLabsKey
        ? 'ElevenLabs AI'
        : 'Real Human Voice';
      showSubtitle(text, Math.max(2800, Math.min(7500, text.length * 68)), modeTag);
      if (state.voiceMode === 'elevenlabs' && state.elevenLabsKey) {
        speakWithElevenLabs(text, charId, options);
        return;
      }
      // 1. Exact studio human neural MP3 clip (instant, crisp, 60fps viseme-locked)
      if (playStudioNeuralAudio(charId, text, options, false)) return;
      // 2. Hardened natural browser human speech (novelty/instrument voices blacklisted, falls back to cue studio clip)
      speakWithBrowserTTS(text, charId, false, options);
    }

    /**
     * Synthesizes a lush, sweet, crystal-clear musical singing voice phrase
     * with 3 vowel formant bandpass filters (F1/F2/F3), vibrato, stereo shimmer delay,
     * and Rhodes electric piano / celestial harp chords. This is the original,
     * fully offline "Stylized Melody" voice mode -- no real words, but it never
     * depends on a network connection or an API key.
     */
    function _speakMelodySynth(text, options = {}) {
      const charId = state.character;
      const ctx = initAudioEngine();
      if (!ctx || !state.compressor) return;

      const params = state.voiceParams[charId] || { pitch: 1.0, tempo: 1.0 };
      const pitchMult = (options.pitch ?? params.pitch);
      const tempoMult = (options.tempo ?? params.tempo);
      const mood = state.melodyMood;

      // Parse text into expressive vowel-guided syllables
      const words = text.replace(/[^a-zA-Z0-9\s']/g, '').trim().split(/\s+/).filter(Boolean);
      const syllables = [];
      words.forEach(word => {
        const parts = word.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))?/gi) || [word];
        parts.forEach(p => syllables.push(p.toLowerCase()));
      });
      const phrase = syllables.slice(0, 14);
      if (!phrase.length) phrase.push('ah');

      const stepDur = Math.max(0.17, Math.min(0.28, 0.23 / tempoMult));
      const totalDur = phrase.length * stepDur + 0.55;
      const now = ctx.currentTime + 0.015;

      // Stereo Shimmer Delay Bus
      const delay = ctx.createDelay(0.6);
      delay.delayTime.setValueAtTime(0.21, now);
      const delayLP = ctx.createBiquadFilter();
      delayLP.type = 'lowpass';
      delayLP.frequency.setValueAtTime(2200, now);
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.26, now);
      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.34, now);

      delay.connect(delayLP);
      delayLP.connect(feedback);
      feedback.connect(delay);
      delayLP.connect(wetGain);
      wetGain.connect(state.compressor);

      // Melodic Scale Intervals (Semitones from Root)
      // Lucia/Sapphire: Sweet lyrical soprano (F4 = 349.23 Hz -> E5)
      // Jason: Warm velvet baritone-tenor (A2 = 110.00 Hz -> G3)
      const isFemaleVoice = charId === 'maya';
      const baseRoot = (isFemaleVoice ? 349.23 : 110.00) * pitchMult;
      const scales = {
        lyrical:  [0, 4, 7, 9, 11, 12, 9, 7, 4, 7, 11, 12],
        harp:     [0, 7, 12, 14, 16, 19, 16, 14, 12, 7, 12, 14],
        romantic: [0, 3, 7, 10, 14, 12, 10, 7, 5, 7, 10, 12]
      };
      const intervals = scales[mood] || scales.lyrical;

      // Vowel Formant Frequencies [F1, F2, F3] for 'Ah', 'Oh', 'Ooh', 'Eh'
      const vowelFormants = {
        ah:  [760, 1220, 2600],
        oh:  [480, 920,  2450],
        ooh: [350, 820,  2300],
        eh:  [540, 1860, 2520]
      };
      const detectVowel = (syl) => {
        if (syl.includes('o') && !syl.includes('oo')) return { name: 'oh', freqs: vowelFormants.oh, open: 0.72, width: -0.25 };
        if (syl.includes('oo') || syl.includes('u') || syl.includes('w')) return { name: 'ooh', freqs: vowelFormants.ooh, open: 0.48, width: -0.45 };
        if (syl.includes('e') || syl.includes('i') || syl.includes('y')) return { name: 'eh', freqs: vowelFormants.eh, open: 0.62, width: 0.35 };
        return { name: 'ah', freqs: vowelFormants.ah, open: 0.88, width: 0.15 };
      };

      // Dual Detuned Warm Vocal Oscillators + Chest Fundamental Sine
      const oscSaw = ctx.createOscillator();
      const oscTri = ctx.createOscillator();
      const oscSub = ctx.createOscillator();
      oscSaw.type = 'sawtooth';
      oscTri.type = 'triangle';
      oscSub.type = 'sine';
      oscTri.detune.setValueAtTime(isFemaleVoice ? 8 : 6, now);

      // Gentle Pitch Vibrato LFO
      const vibOsc = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vibOsc.frequency.setValueAtTime(isFemaleVoice ? 5.6 : 4.7, now);
      vibGain.gain.setValueAtTime(isFemaleVoice ? 5.0 : 2.4, now);
      vibOsc.connect(vibGain);
      vibGain.connect(oscSaw.frequency);
      vibGain.connect(oscTri.frequency);
      vibGain.connect(oscSub.frequency);

      // 3 Parallel Vowel Formant Bandpass Filters (F1, F2, F3)
      const f1 = ctx.createBiquadFilter();
      const f2 = ctx.createBiquadFilter();
      const f3 = ctx.createBiquadFilter();
      [f1, f2, f3].forEach((filt, i) => {
        filt.type = 'bandpass';
        filt.Q.setValueAtTime(i === 0 ? 4.8 : i === 1 ? 6.2 : 7.5, now);
      });

      const g1 = ctx.createGain(); g1.gain.setValueAtTime(0.75, now);
      const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.48, now);
      const g3 = ctx.createGain(); g3.gain.setValueAtTime(0.24, now);
      const gSub = ctx.createGain(); gSub.gain.setValueAtTime(0.42, now);

      // Vocal Amplitude VCA
      const vocalVCA = ctx.createGain();
      vocalVCA.gain.setValueAtTime(0.0001, now);

      oscSaw.connect(f1); oscSaw.connect(f2); oscSaw.connect(f3);
      oscTri.connect(f1); oscTri.connect(f2); oscTri.connect(f3);
      oscSub.connect(gSub);

      f1.connect(g1); f2.connect(g2); f3.connect(g3);
      g1.connect(vocalVCA); g2.connect(vocalVCA); g3.connect(vocalVCA); gSub.connect(vocalVCA);

      vocalVCA.connect(state.compressor);
      vocalVCA.connect(delay);

      state.isSpeaking = true;

      // Schedule Each Syllable Note, Vowel Formant Glide, Rhodes/Harp Chord & Lip-Sync
      phrase.forEach((syl, idx) => {
        const t0 = now + idx * stepDur;
        const t1 = t0 + stepDur * 0.90;
        const semi = intervals[idx % intervals.length];
        const freq = baseRoot * Math.pow(2, semi / 12);
        const vowel = detectVowel(syl);

        // Smooth portamento pitch glide
        oscSaw.frequency.setTargetAtTime(freq, t0, 0.024);
        oscTri.frequency.setTargetAtTime(freq, t0, 0.024);
        oscSub.frequency.setTargetAtTime(freq, t0, 0.024);

        // Smooth vowel formant morphing
        f1.frequency.setTargetAtTime(vowel.freqs[0], t0, 0.028);
        f2.frequency.setTargetAtTime(vowel.freqs[1], t0, 0.028);
        f3.frequency.setTargetAtTime(vowel.freqs[2], t0, 0.028);

        // Expressive syllable envelope -- raised ~25% alongside the
        // ElevenLabs/browser-TTS voice boosts above, so the melody-synth
        // fallback voice sits at the same forward presence as the other
        // two paths instead of sounding comparatively quiet.
        const peak = isFemaleVoice ? 0.70 : 0.82;
        vocalVCA.gain.setValueAtTime(0.04, t0);
        vocalVCA.gain.linearRampToValueAtTime(peak, t0 + 0.032);
        vocalVCA.gain.exponentialRampToValueAtTime(0.045, t1);

        // Lush Rhodes Electric Piano / Celestial Harp Chord Accompaniment
        if (idx % 2 === 0 || idx === phrase.length - 1) {
          const chordRatios = mood === 'harp' ? [1, 1.5, 2] : [1, 1.25, 1.5];
          chordRatios.forEach((ratio, cIdx) => {
            const noteTime = t0 + (mood === 'harp' ? cIdx * 0.035 : 0);
            const cOsc = ctx.createOscillator();
            const cGain = ctx.createGain();
            cOsc.type = mood === 'harp' ? 'sine' : 'triangle';
            const chordFreq = (isFemaleVoice ? freq * 0.5 : freq * 2) * ratio;
            cOsc.frequency.setValueAtTime(chordFreq, noteTime);

            cGain.gain.setValueAtTime(0.0001, noteTime);
            cGain.gain.exponentialRampToValueAtTime(0.085, noteTime + 0.025);
            cGain.gain.exponentialRampToValueAtTime(0.0001, noteTime + stepDur * 2.6);

            cOsc.connect(cGain);
            cGain.connect(state.compressor);
            cGain.connect(delay);
            cOsc.start(noteTime);
            cOsc.stop(noteTime + stepDur * 2.7);
            state.activeNodes.push(cOsc);
          });
        }

        // Real-Time Syllable Lip-Sync to Portrait Mouth (4-channel viseme)
        const vShape = classifyVisemeVowel(syl);
        const timer = setTimeout(() => {
          if (!state.isSpeaking) return;
          state.anim.targetMouthOpen = vShape.open;
          state.anim.targetMouthWidth = vShape.width;
          state.anim.targetMouthRound = vShape.round;
          state.anim.targetMouthTeeth = vShape.teeth;
        }, idx * stepDur * 1000);
        state.syllableTimers.push(timer);
      });

      // Gentle release at end of phrase
      vocalVCA.gain.exponentialRampToValueAtTime(0.0001, now + totalDur);

      oscSaw.start(now);
      oscTri.start(now);
      oscSub.start(now);
      vibOsc.start(now);

      oscSaw.stop(now + totalDur + 0.05);
      oscTri.stop(now + totalDur + 0.05);
      oscSub.stop(now + totalDur + 0.05);
      vibOsc.stop(now + totalDur + 0.05);

      state.activeNodes.push(oscSaw, oscTri, oscSub, vibOsc);

      const endTimer = setTimeout(() => {
        state.isSpeaking = false;
        state.anim.targetMouthOpen = 0;
        setExpression(state.expression);
      }, totalDur * 1000);
      state.syllableTimers.push(endTimer);
    }

    // Crisp Studio Sound Effects (Countdown Ticks, Shoot Chord, Win/Lose Fanfare)
    // Real, licensed one-shot sound effects (Mixkit -- free, no attribution
    // required). Each is tried first; if a clip is blocked, offline, or 404s
    // for any reason, that type is flagged "broken" once and every future call
    // falls back to the original synthesized tone below, so the game is never
    // silently silent.
    const REAL_SFX_URLS = {
      click:  'https://assets.mixkit.co/sfx/preview/mixkit-mouse-click-close-1113.mp3',
      tick:   'https://assets.mixkit.co/sfx/preview/mixkit-clock-countdown-bleeps-916.mp3',
      shoot:  'https://assets.mixkit.co/sfx/preview/mixkit-game-show-suspense-waiting-667.mp3',
      win:    'https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3',
      lose:   'https://assets.mixkit.co/sfx/preview/mixkit-retro-arcade-game-over-470.mp3',
      draw:   'https://assets.mixkit.co/sfx/preview/mixkit-positive-interface-beep-221.mp3'
    };
    const _sfxPool = {};

    function playStudioSFX(type) {
      if (state.muted) return;

      if (state.useRealSfx && !state.brokenSfx[type] && REAL_SFX_URLS[type]) {
        try {
          let audio = _sfxPool[type];
          if (!audio) {
            audio = new Audio(REAL_SFX_URLS[type]);
            audio.preload = 'auto';
            audio.volume = 0.8;
            audio.addEventListener('error', () => { state.brokenSfx[type] = true; });
            _sfxPool[type] = audio;
          }
          audio.currentTime = 0;
          const playPromise = audio.play();
          if (playPromise && playPromise.catch) {
            playPromise.catch(() => { state.brokenSfx[type] = true; _playSynthSFX(type); });
          }
          return;
        } catch (e) {
          state.brokenSfx[type] = true;
          // fall through to the synth tone below
        }
      }
      _playSynthSFX(type);
    }

    function _playSynthSFX(type) {
      if (state.muted) return;
      const ctx = initAudioEngine();
      if (!ctx || !state.compressor) return;

      const now = ctx.currentTime;
      const tone = (freq, start, dur, vol = 0.14, wave = 'sine') => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(vol, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(state.compressor);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      };

      if (type === 'tick') {
        tone(392.00, now, 0.12, 0.12, 'triangle');
      } else if (type === 'shoot') {
        tone(523.25, now, 0.25, 0.16, 'triangle');
        tone(783.99, now + 0.02, 0.28, 0.14, 'sine');
      } else if (type === 'win') {
        tone(523.25, now, 0.22, 0.15, 'sine');
        tone(659.25, now + 0.08, 0.24, 0.15, 'sine');
        tone(783.99, now + 0.16, 0.42, 0.17, 'sine');
      } else if (type === 'lose') {
        tone(392.00, now, 0.24, 0.14, 'sine');
        tone(329.63, now + 0.11, 0.36, 0.14, 'sine');
      } else if (type === 'draw') {
        tone(440.00, now, 0.18, 0.12, 'sine');
        tone(554.37, now + 0.12, 0.24, 0.12, 'sine');
      } else if (type === 'click') {
        tone(659.25, now, 0.06, 0.07, 'sine');
      }
    }

    /* ============================================================
       3C. GENERATIVE BACKGROUND MUSIC -- 5 DISTINCT SYSTEMS
       ============================================================
       Fully self-contained Web Audio generative music (no external audio
       files to fetch, so there is nothing that can 404 or stall mid-match).
       Each system is a tiny step-sequencer: a root frequency, a scale, a
       bass pattern and a lead/arp pattern, all rendered with oscillators +
       a lowpass filter so the five genuinely differ in mood/tempo/timbre. */
    const MUSIC_SYSTEMS = [
      {
        id: 'arena-lobby-theme', name: 'Classic Lobby Theme', mood: 'Legendary · 2017 Battle Anthem', bpm: 120,
        audioSrc: 'assets/audio/arena-lobby-theme.mp3', gain: 0.90
      },
      {
        id: 'golden-hour', name: 'Golden Hour', mood: 'Warm · Sunset · Mellow', bpm: 72,
        root: 174.61, scale: [0, 4, 7, 9, 12, 9, 7, 4], wave: 'sine', leadWave: 'triangle',
        filterHz: 1600, bassEvery: 4, restChance: 0.08, gain: 0.05
      },
      {
        id: 'neon-miami', name: 'Neon Miami', mood: 'Driving · Synthwave · Energetic', bpm: 128,
        root: 110.00, scale: [0, 3, 7, 10, 12, 10, 7, 3], wave: 'sawtooth', leadWave: 'square',
        filterHz: 2600, bassEvery: 2, restChance: 0.04, gain: 0.045
      },
      {
        id: 'leonida-lofi', name: 'Leonida Lo-Fi', mood: 'Chill · Swung · Relaxed', bpm: 84,
        root: 130.81, scale: [0, 3, 5, 7, 10, 7, 5, 3], wave: 'triangle', leadWave: 'sine',
        filterHz: 900, bassEvery: 4, restChance: 0.22, gain: 0.05, swing: true
      },
      {
        id: 'midnight-noir', name: 'Midnight Noir', mood: 'Dark · Sparse · Tense', bpm: 58,
        root: 98.00, scale: [0, 2, 3, 7, 8, 7, 3, 2], wave: 'sine', leadWave: 'sine',
        filterHz: 650, bassEvery: 8, restChance: 0.4, gain: 0.055
      },
      {
        id: 'arcade-heat', name: 'Arcade Heat', mood: 'Fast · Chiptune · Playful', bpm: 150,
        root: 220.00, scale: [0, 4, 7, 11, 12, 11, 7, 4], wave: 'square', leadWave: 'square',
        filterHz: 3200, bassEvery: 2, restChance: 0.05, gain: 0.035
      }
    ];

    function _applyMusicGain(timeConstant = 0.08) {
      const duck = (state.isSpeaking || state._musicDucked) ? 0.24 : 1.0;
      const target = state.muted ? 0 : Math.max(0, Math.min(1, state.musicVolume * duck));
      if (state.musicGain && state.audioCtx) {
        try {
          state.musicGain.gain.setTargetAtTime(target, state.audioCtx.currentTime, timeConstant);
        } catch (e) {}
      }
      if (state._activeMusicAudioEl) {
        try {
          state._activeMusicAudioEl.volume = Math.max(0, Math.min(1, target * (state._activeMusicTrackGain || 1.0)));
        } catch (e) {}
      }
    }

    function stopBackgroundMusic() {
      state._musicStartToken = (state._musicStartToken || 0) + 1;
      state.musicStopFns.forEach(fn => { try { fn(); } catch (e) {} });
      state.musicStopFns = [];
      if (state._activeMusicAudioEl) {
        try { state._activeMusicAudioEl.pause(); state._activeMusicAudioEl.currentTime = 0; } catch (e) {}
        state._activeMusicAudioEl = null;
      }
      state.musicPlaying = false;
      state.musicSystemIndex = -1;
      try { window.dispatchEvent(new CustomEvent('rps:musicChanged')); } catch (e) {}
    }

    function setMusicVolume(v) {
      state.musicVolume = Math.max(0, Math.min(1, v));
      _applyMusicGain(0.05);
    }

    function startBackgroundMusic(index) {
      stopBackgroundMusic();
      const sys = MUSIC_SYSTEMS[index];
      if (!sys) { state.musicSystemIndex = -1; return; }
      state.musicSystemIndex = index;
      const token = (state._musicStartToken = (state._musicStartToken || 0) + 1);

      const ctx = initAudioEngine();
      if (!ctx || !state.musicGain) return;
      if (ctx.state === 'suspended') {
        try { ctx.resume().catch(() => {}); } catch (e) {}
      }
      _applyMusicGain(0.05);

      if (sys.audioSrc) {
        state.musicPlaying = true;
        state._activeMusicTrackGain = sys.gain || 1.0;
        try { window.dispatchEvent(new CustomEvent('rps:musicChanged')); } catch (e) {}

        const startHtmlFallback = () => {
          if (token !== state._musicStartToken || state._isBackgrounded) return;
          try {
            const audio = new Audio(sys.audioSrc);
            audio.loop = true;
            audio.preload = 'auto';
            state._activeMusicAudioEl = audio;
            _applyMusicGain(0.05);
            const p = audio.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
            state.musicStopFns.push(() => {
              try { audio.pause(); audio.currentTime = 0; } catch (e) {}
              if (state._activeMusicAudioEl === audio) state._activeMusicAudioEl = null;
            });
          } catch (e) {}
        };

        const playDecodedBuffer = (audioBuf) => {
          if (token !== state._musicStartToken || state._isBackgrounded) return;
          try {
            const src = ctx.createBufferSource();
            const trackGain = ctx.createGain();
            src.buffer = audioBuf;
            src.loop = true;
            trackGain.gain.setValueAtTime(sys.gain || 1.0, ctx.currentTime);
            src.connect(trackGain);
            trackGain.connect(state.musicGain);
            src.start(0);
            state.musicStopFns.push(() => {
              try { src.stop(); } catch (e) {}
              try { src.disconnect(); trackGain.disconnect(); } catch (e) {}
            });
          } catch (e) {
            startHtmlFallback();
          }
        };

        state._musicBuffers = state._musicBuffers || {};
        if (state._musicBuffers[sys.audioSrc]) {
          playDecodedBuffer(state._musicBuffers[sys.audioSrc]);
        } else {
          fetch(sys.audioSrc)
            .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
            .then(ab => ctx.decodeAudioData(ab))
            .then(decoded => {
              state._musicBuffers[sys.audioSrc] = decoded;
              playDecodedBuffer(decoded);
            })
            .catch(() => startHtmlFallback());
        }
        return;
      }

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(sys.filterHz, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);
      filter.connect(state.musicGain);

      const stepDur = 60 / sys.bpm / 2; // eighth notes
      let step = 0;
      let stopped = false;

      const playNote = (freq, start, dur, vol, wave) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(vol, start + Math.min(0.03, dur * 0.3));
        g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(g);
        g.connect(filter);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      };

      const tickFn = () => {
        if (stopped) return;
        const now = ctx.currentTime + 0.02;
        const swungDur = sys.swing && step % 2 === 1 ? stepDur * 1.35 : stepDur;

        // Bass note every N steps, on the root (or a fifth every other hit)
        if (step % sys.bassEvery === 0) {
          const semis = (step / sys.bassEvery) % 2 === 0 ? 0 : 7;
          playNote(sys.root * Math.pow(2, semis / 12) / 2, now, swungDur * (sys.bassEvery - 0.3), sys.gain * 1.3, sys.wave);
        }

        // Lead/arp note, occasionally resting for breathing room
        if (Math.random() > sys.restChance) {
          const semi = sys.scale[step % sys.scale.length];
          playNote(sys.root * Math.pow(2, semi / 12) * 2, now, swungDur * 0.92, sys.gain, sys.leadWave);
        }

        step++;
      };

      const intervalMs = stepDur * 1000;
      const handle = setInterval(tickFn, intervalMs);
      tickFn();

      state.musicStopFns.push(() => { stopped = true; clearInterval(handle); filter.disconnect(); });
      state.musicPlaying = true;
      try { window.dispatchEvent(new CustomEvent('rps:musicChanged')); } catch (e) {}
    }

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

    /* ============================================================
       7. CHARACTER, WARDROBE, COLOR & LIGHTING CONTROLS
       ============================================================ */
    function selectCharacter(charId, silent = false) {
      if (!CHARACTER_DATA[charId]) charId = 'maya';
      state.character = charId;
      const charInfo = CHARACTER_DATA[charId];

      const nameEl = document.getElementById('stage-char-name');
      const roleEl = document.getElementById('stage-char-role');
      const oppEl = document.getElementById('score-opp-label');
      if (nameEl) nameEl.textContent = charInfo.name;
      if (roleEl) roleEl.textContent = charInfo.role;
      if (oppEl) oppEl.textContent = charInfo.name;

      // Generic over every character in CHARACTER_DATA (not just a
      // hardcoded Lucia/Jason pair) so a newly added character's HUD
      // toggle and setup card get the same active/inactive styling
      // without another hardcoded list to remember to update.
      Object.keys(CHARACTER_DATA).forEach(id => {
        const active = id === charId;
        const hudBtn = document.getElementById(`hud-btn-${id}`);
        if (hudBtn) {
          hudBtn.className = active
            ? 'px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-400/22 text-amber-200 border border-amber-300/40 transition-all flex items-center gap-1.5'
            : 'px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-all flex items-center gap-1.5';
        }

        const card = document.getElementById(`card-${id}`);
        if (card) {
          card.className = active
            ? 'p-3.5 rounded-2xl border border-amber-300/65 bg-amber-400/[0.12] text-left transition-all flex flex-col gap-1 shadow-lg shadow-amber-950/35'
            : 'p-3.5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] text-left transition-all flex flex-col gap-1';
        }
      });

      clearHumanAvatarTimers();
      stopCurrentVoice();
      renderStyleGrid();
      if (HUMAN_AVATAR_CONFIG.enabledFor[charId]) {
        setHumanAvatarDress(state.styleByChar[charId], true);
      }
      applyStyle(state.styleByChar[charId], false);
      syncVoiceSlidersUI();
      populateBrowserVoiceDropdown();
      resetHumanAvatarToIdle(true);

      if (!silent) {
        speakMelodious(pickRandom(charInfo.lines.intro), { cue: 'intro' });
      }
    }

    /** Visual wardrobe/lookbook grid: one card per outfit style, each showing
     * a live thumbnail photo of that exact look (pulled straight from its
     * dress folder's idle shot) so the player can actually see the glam
     * outfit before wearing it, instead of picking a plain text label blind.
     * Falls back gracefully to a plain (no-photo) card for any style whose
     * charId isn't wired into HUMAN_AVATAR_CONFIG.dressFolders yet. */
    function renderStyleGrid() {
      const charInfo = CHARACTER_DATA[state.character];
      const activeId = state.styleByChar[state.character];
      const grid = document.getElementById('style-grid');
      if (!grid) return;
      grid.innerHTML = '';

      const dressFolders = (HUMAN_AVATAR_CONFIG.dressFolders && HUMAN_AVATAR_CONFIG.dressFolders[state.character]) || {};

      // Keep the section heading's look-count honest -- it used to be a
      // static "(5 Looks)" that was only ever true for Lucia/Jason; a
      // character with a different number of styles (Sapphire has 1 today)
      // would otherwise show a count that's simply wrong.
      const countLabel = document.getElementById('wardrobe-look-count');
      if (countLabel) {
        const n = charInfo.styles.length;
        countLabel.textContent = `(${n} Look${n === 1 ? '' : 's'})`;
      }

      charInfo.styles.forEach(st => {
        const isSel = st.id === activeId;
        const btn = document.createElement('button');
        btn.className = isSel
          ? 'wardrobe-card p-1.5 rounded-xl border border-amber-300/60 bg-amber-400/14 text-left transition-all overflow-hidden'
          : 'wardrobe-card p-1.5 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-left transition-all overflow-hidden';

        const folder = dressFolders[st.id];
        const thumbHtml = folder
          ? `<div class="relative w-full aspect-square rounded-lg overflow-hidden mb-1.5 bg-black/30">
               <img src="${folder}/idle.jpg" alt="${st.label}" loading="lazy" decoding="async"
                    class="w-full h-full object-cover object-top" />
               ${isSel ? '<span class="absolute top-1 right-1 w-5 h-5 rounded-full bg-amber-400 text-[10px] font-bold text-black flex items-center justify-center shadow-lg">&#10003;</span>' : ''}
             </div>`
          : '';

        btn.innerHTML = `
          ${thumbHtml}
          <div class="text-xs font-semibold ${isSel ? 'text-amber-200' : 'text-zinc-200'} px-0.5">${st.label}</div>
          <div class="text-[10px] text-zinc-400 mt-0.5 leading-snug px-0.5">${st.sub}</div>
        `;
        btn.onclick = () => applyStyle(st.id, true);
        grid.appendChild(btn);
      });
    }

    function applyStyle(styleId, speakReaction = false) {
      const charInfo = CHARACTER_DATA[state.character];
      const styleObj = charInfo.styles.find(s => s.id === styleId) || charInfo.styles[0];
      state.styleByChar[state.character] = styleObj.id;
      state.colors = { ...styleObj.colors };

      const styleLbl = document.getElementById('stage-style-label');
      if (styleLbl) styleLbl.textContent = styleObj.label;
      if (HUMAN_AVATAR_CONFIG.enabledFor[state.character]) {
        setHumanAvatarDress(styleObj.id);
      }
      applyOutfitColors(false);
      renderStyleGrid();

      if (speakReaction) {
        clearHumanAvatarTimers();
        setExpression('happy');
        if (HUMAN_AVATAR_CONFIG.enabledFor[state.character] && !state.isPlayingRound) {
          state.handMode = 'idle';
          setHumanAvatarState('win');
          scheduleHumanTimer(() => {
            if (!state.isPlayingRound && state.handMode === 'idle') setHumanAvatarState('idle');
          }, 950);
        }
        speakMelodious(pickRandom(charInfo.lines.styleChange));
      }
    }

    function applyOutfitColors(speakReaction = false) {
      const { main, inner, accent } = state.colors;
      { const _h = document.getElementById('hex-main'); if (_h) _h.textContent = main.toUpperCase(); }
      { const _h = document.getElementById('hex-inner'); if (_h) _h.textContent = inner.toUpperCase(); }
      { const _h = document.getElementById('hex-accent'); if (_h) _h.textContent = accent.toUpperCase(); }

      ['main', 'inner', 'accent'].forEach(slot => {
        const container = document.getElementById(`swatches-${slot}`);
        if (!container) return;
        container.querySelectorAll('.color-swatch').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.hex.toLowerCase() === state.colors[slot].toLowerCase());
        });
        const picker = container.querySelector('input[type="color"]');
        if (picker) picker.value = state.colors[slot];
      });

      if (speakReaction) {
        setExpression('happy');
        speakMelodious(pickRandom(CHARACTER_DATA[state.character].lines.colorChange));
      }
    }

    function renderColorSwatches() {
      ['main', 'inner', 'accent'].forEach(slot => {
        const container = document.getElementById(`swatches-${slot}`);
        if (!container) return;
        container.innerHTML = '';

        SWATCH_PALETTES[slot].forEach(item => {
          const btn = document.createElement('button');
          btn.className = 'color-swatch';
          btn.style.backgroundColor = item.hex;
          btn.title = item.name;
          btn.dataset.hex = item.hex;
          btn.onclick = () => {
            state.colors[slot] = item.hex;
            applyOutfitColors(true);
          };
          container.appendChild(btn);
        });

        const picker = document.createElement('input');
        picker.type = 'color';
        picker.title = `Custom ${slot} color`;
        picker.className = 'custom-color-picker';
        picker.value = state.colors[slot];
        picker.oninput = (e) => {
          state.colors[slot] = e.target.value;
          applyOutfitColors(false);
        };
        picker.onchange = () => {
          speakMelodious(pickRandom(CHARACTER_DATA[state.character].lines.colorChange));
        };
        container.appendChild(picker);
      });
    }

    function setLighting(presetKey, silent = false) {
      state.lighting = presetKey;
      document.querySelectorAll('.light-btn').forEach(btn => {
        const active = btn.dataset.light === presetKey;
        btn.className = active
          ? 'light-btn px-2.5 py-2 rounded-xl border border-amber-300/65 bg-amber-400/14 text-amber-100 text-[11px] font-medium text-left flex items-center gap-1.5 transition-all'
          : 'light-btn px-2.5 py-2 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-zinc-300 text-[11px] font-medium text-left flex items-center gap-1.5 transition-all';
      });
      if (!silent) playStudioSFX('click');
    }

    function randomizeLook() {
      const charInfo = CHARACTER_DATA[state.character];
      const randomStyle = pickRandom(charInfo.styles);
      applyStyle(randomStyle.id, false);

      state.colors.main = pickRandom(SWATCH_PALETTES.main).hex;
      state.colors.inner = pickRandom(SWATCH_PALETTES.inner).hex;
      state.colors.accent = pickRandom(SWATCH_PALETTES.accent).hex;
      applyOutfitColors(false);

      setLighting(pickRandom(Object.keys(LIGHTING_PRESETS)), true);
      setExpression('happy');
      speakMelodious(pickRandom(charInfo.lines.colorChange));
    }

    /* ============================================================
       8. VOICE STUDIO CONTROLS & SUBTITLE TOAST
       ============================================================ */
    function syncVoiceSlidersUI() {
      const params = state.voiceParams[state.character] || { pitch: 1.0, tempo: 1.0 };
      const pEl = document.getElementById('pitch-slider');
      const rEl = document.getElementById('rate-slider');
      const pVal = document.getElementById('pitch-val');
      const rVal = document.getElementById('rate-val');
      const vEl = document.getElementById('vol-slider');
      const vVal = document.getElementById('vol-val');
      if (pEl) pEl.value = params.pitch;
      if (rEl) rEl.value = params.tempo;
      if (pVal) pVal.textContent = params.pitch.toFixed(2);
      if (rVal) rVal.textContent = params.tempo.toFixed(2);
      if (vEl) vEl.value = state.masterVolume;
      if (vVal) vVal.textContent = `${Math.round(state.masterVolume * 100)}%`;
      const moodSel = document.getElementById('melody-mood-select');
      if (moodSel) moodSel.value = state.melodyMood;
    }

    function onMelodyMoodChange() {
      const moodSel = document.getElementById('melody-mood-select');
      if (moodSel) state.melodyMood = moodSel.value;
      playFeaturedVoice();
    }

    function updateVoiceParams() {
      const pEl = document.getElementById('pitch-slider');
      const rEl = document.getElementById('rate-slider');
      const vEl = document.getElementById('vol-slider');
      const cur = state.voiceParams[state.character] || { pitch: 1.0, tempo: 1.0 };
      const pitch = pEl ? parseFloat(pEl.value) : cur.pitch;
      const tempo = rEl ? parseFloat(rEl.value) : cur.tempo;
      const vol = vEl ? parseFloat(vEl.value) : state.masterVolume;
      state.voiceParams[state.character] = { pitch, tempo };
      state.masterVolume = vol;

      if (state.masterGain && !state.muted) {
        state.masterGain.gain.setValueAtTime(vol, state.audioCtx.currentTime);
      }
      const pVal = document.getElementById('pitch-val');
      const rVal = document.getElementById('rate-val');
      const vVal = document.getElementById('vol-val');
      if (pVal) pVal.textContent = pitch.toFixed(2);
      if (rVal) rVal.textContent = tempo.toFixed(2);
      if (vVal) vVal.textContent = `${Math.round(vol * 100)}%`;
    }

    function toggleMute() {
      unlockAudio();
      state.muted = !state.muted;
      document.getElementById('mute-icon').textContent = state.muted ? '🔇' : '🔊';
      document.getElementById('mute-label').textContent = state.muted ? 'Muted' : 'Voice On';
      if (state.masterGain) {
        state.masterGain.gain.setValueAtTime(state.muted ? 0 : state.masterVolume, state.audioCtx.currentTime);
      }
      if (state.muted) stopCurrentVoice();
      if (typeof _applyMusicGain === 'function') _applyMusicGain(0.05);
      updateAudioStatusUI();
    }

    function showSubtitle(text, durationMs = 3800, moodTag = 'Lyrical Velvet') {
      const toast = document.getElementById('subtitle-toast');
      const spEl = document.getElementById('subtitle-speaker');
      const mtEl = document.getElementById('subtitle-mood-tag');
      const txEl = document.getElementById('subtitle-text');
      if (spEl) spEl.textContent = (CHARACTER_DATA[state.character] || CHARACTER_DATA.maya).name;
      if (mtEl) mtEl.textContent = moodTag;
      if (txEl) txEl.textContent = `“${text}”`;

      toast.classList.remove('opacity-0', 'translate-y-2');
      toast.classList.add('opacity-100', 'translate-y-0');

      if (state.subtitleTimeout) clearTimeout(state.subtitleTimeout);
      state.subtitleTimeout = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        toast.classList.remove('opacity-100', 'translate-y-0');
      }, durationMs);
    }

    function playFeaturedVoice() {
      clearHumanAvatarTimers();
      state.handMode = 'idle';
      const lines = CHARACTER_DATA[state.character].lines.featured;
      setExpression('happy');
      if (HUMAN_AVATAR_CONFIG.enabledFor[state.character]) setHumanAvatarState('idle');
      speakMelodious(pickRandom(lines), { cue: 'intro' });
      scheduleHumanTimer(() => {
        if (!state.isPlayingRound) resetHumanAvatarToIdle(false);
      }, 3200);
    }

    function triggerQuickLine(lineText, expr = 'happy') {
      clearHumanAvatarTimers();
      state.handMode = 'idle';
      setExpression(expr);
      if (HUMAN_AVATAR_CONFIG.enabledFor[state.character]) {
        const map = { happy: 'win', win: 'win', celebrate: 'win', angry: 'angry', lose: 'lose', shocked: 'lose', focused: 'idle' };
        setHumanAvatarState(map[expr] || 'win');
      }
      speakMelodious(lineText);
      scheduleHumanTimer(() => {
        if (!state.isPlayingRound) resetHumanAvatarToIdle(false);
      }, 2800);
    }

    /* ============================================================
       9. POSE INSPECTOR & PLAYABLE ROCK-PAPER-SCISSORS GAME LOOP
       ============================================================ */
    function setHandPose(poseName, mode = 'reveal') {
      state.handPose = poseName;
      state.handMode = mode;
      if (mode === 'shaking') state.shakeStartTime = performance.now();
      if (mode === 'reveal') state.revealStartTime = performance.now();
    }

    function previewPose(poseKey) {
      if (state.isPlayingRound) return;
      playStudioSFX('click');

      document.querySelectorAll('.pose-chip').forEach(btn => {
        const active = btn.dataset.pose === poseKey;
        btn.classList.toggle('border-amber-300/65', active);
        btn.classList.toggle('text-amber-200', active);
        btn.classList.toggle('bg-amber-400/15', active);
      });

      hideBanner();

      clearHumanAvatarTimers();
      if (poseKey === 'idle') {
        setExpression('neutral');
        state.anim.targetGazeX = 0;
        state.anim.targetGazeY = 0;
        setHandPose('rock', 'idle');
        setHumanAvatarState('idle');
      } else if (poseKey === 'shake') {
        setExpression('focused');
        state.anim.targetGazeX = 2.5;
        state.anim.targetGazeY = 2.0;
        setHandPose('rock', 'shaking');
        setHumanAvatarState('idle');
      } else if (poseKey === 'rock' || poseKey === 'paper' || poseKey === 'scissors') {
        setExpression('happy');
        state.anim.targetGazeX = 2.8;
        state.anim.targetGazeY = 2.2;
        setHandPose(poseKey, 'reveal');
        setHumanAvatarState(poseKey);
        speakMelodious(`${poseKey.charAt(0).toUpperCase() + poseKey.slice(1)}!`);
      } else if (poseKey === 'celebrate' || poseKey === 'win') {
        setExpression('celebrate');
        setHandPose('scissors', 'reveal');
        setHumanAvatarState('win');
        speakMelodious(pickRandom(CHARACTER_DATA[state.character].lines.win));
      } else if (poseKey === 'angry') {
        setExpression('angry');
        setHandPose('rock', 'idle');
        setHumanAvatarState('angry');
        const angryLines = CHARACTER_DATA[state.character].lines.angry || CHARACTER_DATA[state.character].lines.loseStreak;
        speakMelodious(pickRandom(angryLines));
      } else if (poseKey === 'shocked' || poseKey === 'lose') {
        setExpression('shocked');
        setHandPose('paper', 'reveal');
        setHumanAvatarState('lose');
        speakMelodious(pickRandom(CHARACTER_DATA[state.character].lines.lose));
      }
    }

    let matchBannerTimeout;

    function showBanner(text, accentClass = 'text-amber-100 border-amber-300/45', result = null) {
      const banner = document.getElementById('match-banner');
      const inner = document.getElementById('match-banner-inner');
      const label = document.getElementById('match-banner-text');
      const details = document.getElementById('match-result-details');

      clearTimeout(matchBannerTimeout);
      label.textContent = text;
      inner.className = `glass-pill px-6 py-2.5 rounded-full border shadow-2xl flex items-center gap-3 ${accentClass}`;
      details.classList.toggle('hidden', !result);
      label.classList.toggle('hidden', Boolean(result));
      inner.classList.toggle('match-result-card', Boolean(result));
      if (result) {
        document.getElementById('match-player-move').textContent = result.playerMove;
        document.getElementById('match-opponent-label').textContent = result.opponentName;
        document.getElementById('match-opponent-move').textContent = result.opponentMove;
        const outcome = document.getElementById('match-result-outcome');
        outcome.textContent = result.outcome;
        outcome.className = `result-${result.kind}`;
      }
      banner.classList.remove('hidden', 'result-badge-pop');
      void banner.offsetWidth;
      banner.classList.add('result-badge-pop');

      // Auto-hide banner after 2 seconds
      matchBannerTimeout = setTimeout(hideBanner, 2000);
    }

    function hideBanner() {
      clearTimeout(matchBannerTimeout);
      matchBannerTimeout = null;
      document.getElementById('match-banner').classList.add('hidden');
    }

    function showRoundResult(playerMove, oppMove, outcome, opponentName) {
      const result = outcome === 'player'
        ? { outcome: 'You Win!', kind: 'win' }
        : outcome === 'opp'
        ? { outcome: `${opponentName} Wins · You Lose!`, kind: 'loss' }
        : { outcome: "It's a Draw!", kind: 'draw' };
      const accent = result.kind === 'win'
        ? 'text-emerald-200 border-emerald-400/55 bg-emerald-950/65'
        : result.kind === 'loss'
        ? 'text-rose-200 border-rose-400/55 bg-rose-950/65'
        : 'text-amber-200 border-amber-400/55 bg-amber-950/55';

      const moveEmoji = { rock: '✊', paper: '✋', scissors: '✌️' };
      const cap = (m) => `${moveEmoji[m] || ''} ${m.charAt(0).toUpperCase() + m.slice(1)}`.trim();
      showBanner('', accent, {
        playerMove: cap(playerMove),
        opponentName,
        opponentMove: cap(oppMove),
        ...result,
      });
    }

    function setGameButtonsDisabled(disabled) {
      ['play-rock', 'play-paper', 'play-scissors'].forEach(id => {
        document.getElementById(id).disabled = disabled;
      });
    }

    function playRound(playerMove, forcedOppMove) {
      if (state.isPlayingRound) return;
      unlockAudio();
      state.isPlayingRound = true;
      setGameButtonsDisabled(true);
      try { window.dispatchEvent(new CustomEvent('rps:roundStarted')); } catch (e) {}

      document.querySelectorAll('.pose-chip').forEach(btn => {
        btn.classList.remove('border-amber-300/65', 'text-amber-200', 'bg-amber-400/15');
      });

      // forcedOppMove lets app.js hand in a move chosen by the trained adaptive
      // opponent (js/ai.js) instead of a coin flip, when that engine is wired up.
      const oppMove = forcedOppMove || pickRandom(['rock', 'paper', 'scissors']);

      clearHumanAvatarTimers();
      setExpression('focused');
      state.anim.targetGazeX = 3.0;
      state.anim.targetGazeY = 2.0;
      setHandPose('rock', 'shaking');
      setHumanAvatarState('idle');

      // 3-Beat Countdown with Melodic Chime Ticks
      showBanner("Rock...", "text-amber-100 border-amber-300/45");
      playStudioSFX('tick');
      hapticPulse(8);

      setTimeout(() => {
        showBanner("Paper...", "text-amber-100 border-amber-300/45");
        playStudioSFX('tick');
        hapticPulse(8);
      }, 500);

      setTimeout(() => {
        showBanner("Scissors...", "text-amber-100 border-amber-300/45");
        playStudioSFX('tick');
        hapticPulse(8);
      }, 1000);

      // Reveal on Beat 4 ("Shoot!")
      setTimeout(() => {
        playStudioSFX('shoot');
        hapticPulse(20);
        setHandPose(oppMove, 'reveal');
        setHumanAvatarState(oppMove, true);
        state.anim.targetGazeX = 0;
        state.anim.targetGazeY = 0;

        const outcome = evaluateRPS(playerMove, oppMove);
        const charInfo = CHARACTER_DATA[state.character];
        let reactionState = 'idle';

        let reactionEntered = false;
        const enterReactionNow = () => {
          if (reactionEntered) return;
          reactionEntered = true;
          state.handMode = 'idle';
          setHumanAvatarState(reactionState);
        };
        const scheduleRelaxAfterSpeech = () => {
          enterReactionNow();
          scheduleHumanTimer(() => {
            if (!state.isPlayingRound && !state.isSpeaking) {
              resetHumanAvatarToIdle(false);
            }
          }, 680);
        };

        if (outcome === 'player') {
          state.scores.player++;
          state.scores.streak++;
          state.scores.oppStreak = 0;
          state.history.push('W');
          setExpression(state.scores.streak >= 2 ? 'angry' : 'shocked');
          reactionState = state.scores.streak >= 2 ? 'angry' : 'lose';
          playStudioSFX('win');
          hapticPulse([30, 40, 30]);
          showRoundResult(playerMove, oppMove, outcome, charInfo.name);
          const losePool = (state.scores.streak >= 2 && charInfo.lines.loseStreak) ? charInfo.lines.loseStreak : charInfo.lines.lose;
          speakMelodious(pickRandom(losePool), { cue: 'lose', delayMs: 520, onStart: enterReactionNow, onEnd: scheduleRelaxAfterSpeech });
        } else if (outcome === 'opp') {
          state.scores.opp++;
          state.scores.streak = 0;
          state.scores.oppStreak = (state.scores.oppStreak || 0) + 1;
          state.history.push('L');
          setExpression('celebrate');
          reactionState = state.scores.oppStreak >= 2 ? 'win_streak' : 'win';
          playStudioSFX('lose');
          hapticPulse(70);
          showRoundResult(playerMove, oppMove, outcome, charInfo.name);
          const winPool = (state.scores.oppStreak >= 2 && charInfo.lines.winStreak) ? charInfo.lines.winStreak : charInfo.lines.win;
          speakMelodious(pickRandom(winPool), { cue: 'win', delayMs: 520, onStart: enterReactionNow, onEnd: scheduleRelaxAfterSpeech });
        } else {
          state.history.push('D');
          setExpression('focused');
          reactionState = 'idle';
          playStudioSFX('draw');
          hapticPulse(15);
          showRoundResult(playerMove, oppMove, outcome, charInfo.name);
          speakMelodious(pickRandom(charInfo.lines.draw), { cue: 'draw', delayMs: 520, onStart: enterReactionNow, onEnd: scheduleRelaxAfterSpeech });
        }

        state.matchHistory.unshift({
          playerMove,
          opponentMove: oppMove,
          opponentName: charInfo.name,
          outcome,
          playedAt: Date.now(),
        });
        state.matchHistory.length = Math.min(state.matchHistory.length, 50);
        saveMatchHistory();
        window.dispatchEvent(new CustomEvent('rps:roundComplete', {
          detail: { playerMove, outcome },
        }));
        renderMatchHistory();

        // Safety net if the audio engine never reports completion.
        scheduleHumanTimer(() => {
          if (!state.isSpeaking) enterReactionNow();
        }, 5000);
        scheduleHumanTimer(() => {
          if (!state.isPlayingRound && !state.isSpeaking) {
            resetHumanAvatarToIdle(false);
          }
        }, 3200);

        state.bestStreak = Math.max(state.bestStreak || 0, state.scores.streak || 0);
        updateScoreHUD();
        checkSeriesCompletion(charInfo.name);

        setTimeout(() => {
          state.isPlayingRound = false;
          setGameButtonsDisabled(false);
          try { window.dispatchEvent(new CustomEvent('rps:roundUnlocked')); } catch (e) {}
        }, 680);
      }, 1500);
    }

    function evaluateRPS(player, opp) {
      if (player === opp) return 'draw';
      if (
        (player === 'rock' && opp === 'scissors') ||
        (player === 'paper' && opp === 'rock') ||
        (player === 'scissors' && opp === 'paper')
      ) {
        return 'player';
      }
      return 'opp';
    }

    function updateScoreHUD() {
      document.getElementById('score-player').textContent = state.scores.player;
      document.getElementById('score-opp').textContent = state.scores.opp;
      document.getElementById('score-streak').innerHTML = `<span>${state.scores.streak}</span><span class="text-amber-400 text-xs">★</span>`;

      const chips = document.getElementById('history-chips');
      chips.innerHTML = '';
      state.history.slice(-5).forEach(res => {
        const dot = document.createElement('span');
        dot.textContent = res;
        dot.className = res === 'W'
          ? 'w-5 h-5 rounded-full bg-emerald-500/25 border border-emerald-400/50 text-emerald-200 text-[10px] font-bold flex items-center justify-center'
          : res === 'L'
          ? 'w-5 h-5 rounded-full bg-rose-500/25 border border-rose-400/50 text-rose-200 text-[10px] font-bold flex items-center justify-center'
          : 'w-5 h-5 rounded-full bg-amber-500/25 border border-amber-400/50 text-amber-200 text-[10px] font-bold flex items-center justify-center';
        chips.appendChild(dot);
      });
    }

    function renderMatchHistory() {
      const list = document.getElementById('match-history-list');
      const summary = document.getElementById('match-history-summary');
      const profileList = document.getElementById('profile-history-list');
      const profileSummary = document.getElementById('profile-history-summary');

      const wins = state.matchHistory.filter(match => match.outcome === 'player').length;
      const losses = state.matchHistory.filter(match => match.outcome === 'opp').length;
      const draws = state.matchHistory.filter(match => match.outcome === 'draw').length;
      const summaryText = `${state.matchHistory.length} saved rounds · ${wins} wins · ${losses} losses · ${draws} draws`;
      if (summary) summary.textContent = summaryText;
      if (profileSummary) profileSummary.textContent = summaryText;

      if (state.matchHistory.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'history-empty';
        empty.textContent = 'Your rounds will be saved here on this device.';
        [list, profileList].filter(Boolean).forEach((target) => {
          target.replaceChildren(empty.cloneNode(true));
        });
        return;
      }

      [list, profileList].filter(Boolean).forEach((target) => target.replaceChildren());
      state.matchHistory.forEach((match) => {
        const targets = [list, profileList].filter(Boolean);
        targets.forEach((target) => {
          const item = document.createElement('li');
          item.className = 'history-entry';

          const details = document.createElement('div');
          const moves = document.createElement('strong');
          moves.textContent = `You: ${match.playerMove} · ${match.opponentName}: ${match.opponentMove}`;
          const time = document.createElement('time');
          const playedAt = new Date(match.playedAt);
          time.dateTime = playedAt.toISOString();
          time.textContent = playedAt.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
          details.append(moves, time);

          const result = document.createElement('span');
          result.className = `history-result history-${match.outcome}`;
          result.textContent = match.outcome === 'player' ? 'Win' : match.outcome === 'opp' ? 'Loss' : 'Draw';

          item.append(details, result);
          target.appendChild(item);
        });
      });
    }

    function saveMatchHistory() {
      try {
        localStorage.setItem(MATCH_HISTORY_STORAGE_KEY, JSON.stringify(state.matchHistory));
        return true;
      } catch (error) {
        console.error('Could not save round history.', error);
        if (window.showToast) window.showToast('Round history could not be saved on this device.', 3600);
        return false;
      }
    }

    function clearMatchHistory() {
      try {
        localStorage.removeItem(MATCH_HISTORY_STORAGE_KEY);
      } catch (error) {
        console.error('Could not clear saved round history.', error);
        if (window.showToast) window.showToast('Round history could not be cleared on this device.', 3600);
        return false;
      }
      state.matchHistory = [];
      renderMatchHistory();
      return true;
    }

    window.clearMatchHistory = clearMatchHistory;

    function resetScores() {
      playStudioSFX('click');
      clearHumanAvatarTimers();
      state.scores = { player: 0, opp: 0, streak: 0, oppStreak: 0 };
      state.history = [];
      updateScoreHUD();
      hideBanner();
      setExpression('neutral');
      setHandPose('rock', 'idle');
      setHumanAvatarState('idle');
      showSubtitle("Scores cleared — fresh match in Vice City!", 2400);
    }

    /* ============================================================
       10. UTILITIES & INITIALIZATION
       ============================================================ */
    function pickRandom(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    // Called once by js/onboarding.js as soon as the DOM is ready, instead of a
    // DOMContentLoaded listener firing on its own -- this lets the onboarding
    // flow (name/gender -> AI gender -> customization) decide *when* the
    // character engine should boot and which character to start on.
    function initCharacterEngine(startCharId = 'maya') {
      initHumanAvatarAssets();
      loadVoiceSettings();
      renderColorSwatches();
      setLighting('golden', true);
      selectCharacter(startCharId, true);
      setHandPose('rock', 'idle');
      renderMatchHistory();

      // Unlock AudioContext on first user gesture anywhere on page
      ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(evt => {
        window.addEventListener(evt, unlockAudio, { passive: true });
      });

      // Load & populate Browser Speech Voices (handles async voice loading in Chrome/Edge/Safari)
      if ('speechSynthesis' in window) {
        populateBrowserVoiceDropdown();
        window.speechSynthesis.addEventListener('voiceschanged', populateBrowserVoiceDropdown);
        setTimeout(populateBrowserVoiceDropdown, 400);
      }

      // Start 60fps Photorealistic Canvas Render Loop & Living Facial Micro-Animations
      requestAnimationFrame(renderFrame);
      scheduleNextBlink();
      scheduleNextGaze();
    }
    /* ============================================================
       11. NANO LIPS & EXPRESSION CHECKER (WITH VOICE)
       ============================================================ */
    function checkNanoViseme(visemeKey) {
      unlockAudio();
      stopCurrentVoice();
      clearHumanAvatarTimers();
      state.handMode = 'idle';
      setHumanAvatarState('idle');
      const map = {
        closed: { viseme: 'closed',    open: 0.0,  width: 0.0,  round: 0.0,  teeth: 0.0, label: 'M / B / P (Closed)', say: '' },
        fv:     { viseme: 'talk_fv',   open: 0.18, width: 0.20, round: 0.0,  teeth: 0.9, label: 'F / V (Lip Bite)',   say: 'Fair victory!' },
        ee:     { viseme: 'talk_ee',   open: 0.48, width: 0.55, round: 0.0,  teeth: 0.85,label: 'EE / I (Wide Teeth)',say: 'See me keep the lead!' },
        oo:     { viseme: 'talk_oo',   open: 0.56, width: -0.4, round: 0.95, teeth: 0.0, label: 'OH / OO (Round)',    say: 'Whoa, good move!' },
        ah:     { viseme: 'talk_wide', open: 0.96, width: 0.16, round: 0.08, teeth: 0.45,label: 'AH (Wide Open)',     say: 'Aha! Nice move!' },
        auto:   { viseme: 'closed',    open: 0.0,  width: 0.1,  round: 0.0,  teeth: 0.0, label: 'Auto Live Lip-Sync', say: '' },
      };
      const v = map[visemeKey] || map.auto;
      const status = document.getElementById('nano-checker-status');
      if (status) status.textContent = `Active Lip Viseme: ${v.label}`;
      if (visemeKey === 'auto' || visemeKey === 'closed') {
        state.isSpeaking = false;
        state.anim.targetMouthOpen = 0;
        state.anim.targetMouthWidth = 0.1;
        state.anim.targetMouthRound = 0;
        return;
      }
      // Hold viseme visibly on canvas for 1.6s, then speak a matching test phrase if voice is on
      state.isSpeaking = true;
      state.anim.targetMouthOpen = v.open;
      state.anim.targetMouthWidth = v.width;
      state.anim.targetMouthRound = v.round;
      state.anim.targetMouthTeeth = v.teeth;
      state.anim.activePhoneme = v.viseme || 'talk_open';
      scheduleHumanTimer(() => {
        state.isSpeaking = false;
        state.anim.targetMouthOpen = 0;
        state.anim.targetMouthRound = 0;
      }, 1600);
    }
    window.checkNanoViseme = checkNanoViseme;

    function checkAvatarExpression(exprKey) {
      unlockAudio();
      clearHumanAvatarTimers();
      const charInfo = CHARACTER_DATA[state.character] || CHARACTER_DATA.maya;
      const status = document.getElementById('nano-checker-status');
      if (status) status.textContent = `Checking ${charInfo.name}: ${exprKey.replace('_', ' ').toUpperCase()}`;

      if (exprKey === 'blink') {
        state.handMode = 'idle';
        setHumanAvatarState('idle');
        state.anim.blinkL = 1; state.anim.blinkR = 1;
        scheduleHumanTimer(() => { state.anim.blinkL = 0; state.anim.blinkR = 0; }, 260);
        return;
      }
      if (exprKey === 'shake') {
        setHandPose('rock', 'shaking');
        setHumanAvatarState('idle');
        playStudioSFX('tick');
        return;
      }
      if (exprKey === 'rock' || exprKey === 'paper' || exprKey === 'scissors') {
        setHandPose(exprKey, 'reveal');
        setHumanAvatarState(exprKey, true);
        playStudioSFX('shoot');
        speakMelodious(`${exprKey.charAt(0).toUpperCase() + exprKey.slice(1)}!`);
        return;
      }

      state.handMode = 'idle';
      setHumanAvatarState(exprKey, true);
      if (exprKey === 'win' || exprKey === 'win_streak') {
        speakMelodious(pickRandom(charInfo.lines.win), { cue: 'win' });
      } else if (exprKey === 'angry') {
        setExpression('angry');
        const pool = charInfo.lines.angry || charInfo.lines.loseStreak || charInfo.lines.lose;
        speakMelodious(pickRandom(pool), { cue: 'lose' });
      } else if (exprKey === 'lose' || exprKey === 'lose_streak') {
        setExpression('shocked');
        speakMelodious(pickRandom(charInfo.lines.lose), { cue: 'lose' });
      } else if (exprKey === 'idle') {
        speakMelodious(pickRandom(charInfo.lines.intro), { cue: 'intro' });
      }
    }
    window.checkAvatarExpression = checkAvatarExpression;

    function speakCustomCheckerLine() {
      const inp = document.getElementById('nano-checker-input');
      const txt = (inp && inp.value.trim()) || "Ready for a fair round of Rock, Paper, Scissors?";
      const status = document.getElementById('nano-checker-status');
      if (status) status.textContent = `Speaking custom line: "${txt.slice(0, 36)}"`;
      // Force live browser/ElevenLabs/melody lip-sync for custom typed text
      const prevMode = state.voiceMode;
      speakMelodious(txt);
      state.voiceMode = prevMode;
    }
    window.speakCustomCheckerLine = speakCustomCheckerLine;

    window.initCharacterEngine = initCharacterEngine;

    /* ============================================================
       12. REAL-LIFE MATCH SERIES (BO3 / BO5 / ENDLESS), QUICK MUTE
           & ANDROID/BROWSER LIFECYCLE AUDIO/CAMERA TEARDOWN
       ============================================================ */
    state.matchFormat = 3; // 3 = Best of 3, 5 = Best of 5, 0 = Endless
    state.bestStreak = 0;
    state._resumeMusicIndex = -1;
    state._isBackgrounded = false;

    function syncMatchFormatButtons() {
      const btns = document.querySelectorAll('.match-fmt-btn, .onboard-match-card');
      btns.forEach((btn) => {
        const fmt = parseInt(btn.dataset.format, 10);
        const active = fmt === state.matchFormat;
        btn.classList.toggle('fmt-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    function setMatchFormat(fmt) {
      const valid = [0, 3, 5].includes(fmt) ? fmt : 3;
      state.matchFormat = valid;
      try { localStorage.setItem('rpsArena.matchFormat', String(valid)); } catch (e) {}
      syncMatchFormatButtons();
      playStudioSFX('click');
      const label = valid === 0 ? 'Endless Mode' : `Best of ${valid} (first to ${Math.ceil(valid / 2)})`;
      showSubtitle(`Match format: ${label}`, 2000);
    }
    window.setMatchFormat = setMatchFormat;

    function spawnVictoryConfetti() {
      const host = document.getElementById('series-confetti');
      if (!host) return;
      host.innerHTML = '';
      const colors = ['#f59e0b', '#fb7185', '#34d399', '#38bdf8', '#fde68a', '#c084fc'];
      for (let i = 0; i < 28; i++) {
        const p = document.createElement('span');
        p.className = 'confetti-piece';
        p.style.left = `${Math.random() * 100}%`;
        p.style.background = colors[i % colors.length];
        p.style.animationDelay = `${(Math.random() * 0.55).toFixed(2)}s`;
        p.style.animationDuration = `${(1.3 + Math.random() * 0.9).toFixed(2)}s`;
        host.appendChild(p);
      }
    }

    function checkSeriesCompletion(opponentName) {
      if (!state.matchFormat || state.matchFormat <= 0) return;
      const target = Math.ceil(state.matchFormat / 2);
      if (state.scores.player < target && state.scores.opp < target) return;

      const playerWon = state.scores.player >= target;
      const modal = document.getElementById('series-result-modal');
      if (!modal) return;

      const badge = document.getElementById('series-result-badge');
      const title = document.getElementById('series-result-title');
      const sub = document.getElementById('series-result-sub');
      const scoreEl = document.getElementById('series-result-score');
      const streakEl = document.getElementById('series-result-streak');

      if (badge) badge.textContent = playerWon ? '🏆' : '⚔️';
      if (title) title.textContent = playerWon ? 'Match Victory!' : `${opponentName} Takes the Match`;
      if (sub) {
        sub.textContent = playerWon
          ? `You clinched the Best-of-${state.matchFormat} series against ${opponentName}!`
          : `${opponentName} won the Best-of-${state.matchFormat} series. Ready for a rematch?`;
      }
      if (scoreEl) scoreEl.textContent = `${state.scores.player} – ${state.scores.opp}`;
      if (streakEl) streakEl.textContent = `${state.bestStreak || state.scores.streak || 0} ★`;

      // Pause auto-play while victory card is showing
      if (window.setAutoPlay) {
        try {
          const autoBtn = document.getElementById('btn-auto-mode');
          if (autoBtn && autoBtn.getAttribute('aria-pressed') === 'true') {
            modal.dataset.resumeAuto = '1';
            window.setAutoPlay(false, false);
          } else {
            delete modal.dataset.resumeAuto;
          }
        } catch (e) {}
      }

      setTimeout(() => {
        modal.classList.remove('hidden');
        if (playerWon) {
          spawnVictoryConfetti();
          hapticPulse([40, 50, 40, 50, 80]);
        } else {
          const host = document.getElementById('series-confetti');
          if (host) host.innerHTML = '';
        }
      }, 950);
    }

    function closeSeriesModal(startFresh = true) {
      const modal = document.getElementById('series-result-modal');
      if (modal) {
        const shouldResumeAuto = modal.dataset.resumeAuto === '1';
        delete modal.dataset.resumeAuto;
        modal.classList.add('hidden');
        if (startFresh) {
          resetScores();
          if (shouldResumeAuto && window.setAutoPlay) window.setAutoPlay(true, true);
        }
      }
    }
    window.closeSeriesModal = closeSeriesModal;

    function syncQuickMuteButton() {
      const btn = document.getElementById('btn-quick-mute');
      if (!btn) return;
      const muted = !!state.muted;
      btn.setAttribute('aria-pressed', String(muted));
      btn.title = muted ? 'Unmute all audio' : 'Mute all audio';
      const iconEl = btn.querySelector('.sq-icon');
      const labelEl = btn.querySelector('.sq-label');
      if (iconEl) iconEl.textContent = muted ? '🔇' : '🔊';
      if (labelEl) labelEl.textContent = muted ? 'Muted' : 'Sound On';
      btn.classList.toggle('quick-mute-off', muted);
    }

    function toggleQuickMute() {
      if (typeof toggleMute === 'function') {
        toggleMute();
      } else {
        state.muted = !state.muted;
        if (state.masterGain && state.audioCtx) {
          state.masterGain.gain.setValueAtTime(state.muted ? 0 : state.masterVolume, state.audioCtx.currentTime);
        }
      }
      if (state.muted) {
        stopCurrentVoice();
      }
      if (typeof _applyMusicGain === 'function') _applyMusicGain(0.05);
      syncQuickMuteButton();
    }
    window.toggleQuickMute = toggleQuickMute;

    // CRITICAL: Kill ALL background music, voice, Web Audio & camera when app is closed or backgrounded
    function handleAppBackground() {
      if (state._isBackgrounded) return;
      state._isBackgrounded = true;
      state._resumeMusicIndex = state.musicPlaying ? state.musicSystemIndex : -1;
      try { stopBackgroundMusic(); } catch (e) {}
      try { stopCurrentVoice(); } catch (e) {}
      try {
        if (state.masterGain && state.audioCtx) {
          state.masterGain.gain.setValueAtTime(0, state.audioCtx.currentTime);
        }
        if (state.audioCtx && state.audioCtx.state === 'running') {
          state.audioCtx.suspend().catch(() => {});
        }
      } catch (e) {}
      try { if (window.disableCamera) window.disableCamera(); } catch (e) {}
    }

    function handleAppForeground() {
      if (!state._isBackgrounded) return;
      state._isBackgrounded = false;
      try {
        if (state.audioCtx && state.audioCtx.state === 'suspended') {
          state.audioCtx.resume().catch(() => {});
        }
        if (state.masterGain && state.audioCtx) {
          state.masterGain.gain.setValueAtTime(state.muted ? 0 : state.masterVolume, state.audioCtx.currentTime);
        }
      } catch (e) {}
      if (state._resumeMusicIndex >= 0 && !state.muted) {
        const idx = state._resumeMusicIndex;
        state._resumeMusicIndex = -1;
        try { startBackgroundMusic(idx); } catch (e) {}
      } else {
        state._resumeMusicIndex = -1;
      }
    }

    window.__rpsOnAppBackground = handleAppBackground;
    window.__rpsOnAppForeground = handleAppForeground;
    window.stopCurrentVoice = stopCurrentVoice;
    window.stopBackgroundMusic = stopBackgroundMusic;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) handleAppBackground();
      else handleAppForeground();
    });
    window.addEventListener('pagehide', handleAppBackground);
    window.addEventListener('beforeunload', handleAppBackground);

    // Restore saved match format & sync HUD buttons on load
    document.addEventListener('DOMContentLoaded', () => {
      try {
        const savedFmt = parseInt(localStorage.getItem('rpsArena.matchFormat'), 10);
        if ([0, 3, 5].includes(savedFmt)) state.matchFormat = savedFmt;
      } catch (e) {}
      syncMatchFormatButtons();
      syncQuickMuteButton();

      const autoStartLobbyAnthem = () => {
        if (state._musicAutoStarted || state._isBackgrounded) return;
        state._musicAutoStarted = true;
        document.removeEventListener('pointerdown', autoStartLobbyAnthem, true);
        document.removeEventListener('click', autoStartLobbyAnthem, true);
        document.removeEventListener('keydown', autoStartLobbyAnthem, true);
        if (state.muted || state.musicPlaying || state.musicSystemIndex >= 0) return;
        let saved = null;
        try { saved = localStorage.getItem('rpsArena.musicChoice'); } catch (e) {}
        if (saved === 'off') return;
        const parsed = saved !== null ? parseInt(saved, 10) : 0;
        const idx = Number.isInteger(parsed) && parsed >= 0 && parsed < MUSIC_SYSTEMS.length ? parsed : 0;
        try { startBackgroundMusic(idx); } catch (e) {}
      };
      document.addEventListener('pointerdown', autoStartLobbyAnthem, { capture: true, passive: true });
      document.addEventListener('click', autoStartLobbyAnthem, { capture: true, passive: true });
      document.addEventListener('keydown', autoStartLobbyAnthem, { capture: true, passive: true });
    });

