/* ============================================================
   CHARACTER ENGINE -- PART 1 of 3: CORE DATA, STATE & VOICE
   ------------------------------------------------------------
   This file was split out of the original js/character-engine.js
   (5,835 lines) into three files, in this load order:
     1. character-engine-core.js     (this file)
     2. character-engine-render.js
     3. character-engine-controls.js
   They are plain classic (non-module) scripts, loaded with three
   separate <script> tags in index.html in the order above. They
   share one global scope -- exactly like the single original file
   did -- so nothing about behavior changes; this is a straight,
   verified line-for-line split (confirmed against the original
   file's AST so no split lands inside a function/object literal).
   Load order matters: this part must load first.

   Contains sections 1-3 of the original file's own numbering:
     1. Characters, clean all-ages roster & palettes
     2. Application state & smooth animation interpolators
     3. 100% guaranteed audible Web Audio melodious voice engine
   ============================================================ */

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

