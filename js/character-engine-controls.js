/* ============================================================
   CHARACTER ENGINE -- PART 3 of 3: CONTROLS & GAME LOOP
   ------------------------------------------------------------
   Part 3 of the split described in character-engine-core.js.
   Must load last, after character-engine-core.js and
   character-engine-render.js.

   Contains sections 7-12 of the original file's own numbering:
     7.  Character, wardrobe, color & lighting controls
     8.  Voice studio controls & subtitle toast
     9.  Pose inspector & playable Rock-Paper-Scissors game loop
     10. Utilities & initialization
     11. Nano lips & expression checker (with voice)
     12. Real-life match series (Bo3 / Bo5 / Endless), quick mute
   ============================================================ */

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

