(function () {
  const STORAGE_KEY = 'rpsArena.soloProgress.v1';
  const MOVES = ['rock', 'paper', 'scissors'];

  function emptyProgress() {
    return {
      xp: 0,
      rounds: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      currentWinStreak: 0,
      bestWinStreak: 0,
      moves: { rock: 0, paper: 0, scissors: 0 },
      trainingAttempts: 0,
      trainingCorrect: 0,
      trainingCurrentStreak: 0,
      trainingBestStreak: 0,
    };
  }

  function count(value) {
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  }

  function sanitizeProgress(value) {
    if (!value || typeof value !== 'object') return emptyProgress();
    const clean = emptyProgress();
    for (const key of [
      'xp', 'rounds', 'wins', 'losses', 'draws', 'currentWinStreak',
      'bestWinStreak', 'trainingAttempts', 'trainingCorrect',
      'trainingCurrentStreak', 'trainingBestStreak',
    ]) {
      clean[key] = count(value[key]);
    }
    if (value.moves && typeof value.moves === 'object') {
      MOVES.forEach((move) => { clean.moves[move] = count(value.moves[move]); });
    }
    return clean;
  }

  function loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? sanitizeProgress(JSON.parse(saved)) : emptyProgress();
    } catch (error) {
      console.warn('Could not load solo career progress.', error);
      return emptyProgress();
    }
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      window.dispatchEvent(new CustomEvent('rps:progressUpdated'));
      return true;
    } catch (error) {
      console.error('Could not save solo career progress.', error);
      if (window.showToast) window.showToast('Progress could not be saved on this device.', 3600);
      return false;
    }
  }

  function achievements(progress) {
    const allMovesUsed = MOVES.every((move) => progress.moves[move] > 0);
    return [
      { id: 'first-round', icon: '🎮', title: 'First Throw', description: 'Play your first round.', unlocked: progress.rounds >= 1 },
      { id: 'first-win', icon: '🏆', title: 'First Victory', description: 'Win your first round.', unlocked: progress.wins >= 1 },
      { id: 'triple-threat', icon: '✊', title: 'Triple Threat', description: 'Play Rock, Paper, and Scissors.', unlocked: allMovesUsed },
      { id: 'hot-streak', icon: '🔥', title: 'Hot Streak', description: 'Win three rounds in a row.', unlocked: progress.bestWinStreak >= 3 },
      { id: 'regular', icon: '⭐', title: 'Arena Regular', description: 'Complete 25 rounds.', unlocked: progress.rounds >= 25 },
      { id: 'student', icon: '📘', title: 'Dedicated Student', description: 'Answer 10 strategy drills correctly.', unlocked: progress.trainingCorrect >= 10 },
      { id: 'sharp-mind', icon: '🎯', title: 'Sharp Mind', description: 'Get five strategy drills right in a row.', unlocked: progress.trainingBestStreak >= 5 },
    ];
  }

  function snapshot() {
    const progress = loadProgress();
    const xpPerLevel = 250;
    const level = Math.floor(progress.xp / xpPerLevel) + 1;
    return {
      ...progress,
      level,
      rank: level >= 15 ? 'Legend' : level >= 8 ? 'Champion' : level >= 4 ? 'Contender' : 'Rookie',
      levelXp: progress.xp % xpPerLevel,
      xpPerLevel,
      winRate: progress.rounds ? Math.round((progress.wins / progress.rounds) * 100) : 0,
      achievements: achievements(progress),
    };
  }

  function recordRound(detail) {
    if (!detail || !MOVES.includes(detail.playerMove) ||
        !['player', 'opp', 'draw'].includes(detail.outcome)) {
      console.error('Ignored an invalid round result while saving career progress.', detail);
      return;
    }

    const progress = loadProgress();
    progress.rounds++;
    progress.moves[detail.playerMove]++;
    const previousLevel = Math.floor(progress.xp / 250) + 1;
    let xpAward;

    if (detail.outcome === 'player') {
      progress.wins++;
      progress.currentWinStreak++;
      progress.bestWinStreak = Math.max(progress.bestWinStreak, progress.currentWinStreak);
      xpAward = 25;
    } else if (detail.outcome === 'draw') {
      progress.draws++;
      progress.currentWinStreak = 0;
      xpAward = 10;
    } else {
      progress.losses++;
      progress.currentWinStreak = 0;
      xpAward = 5;
    }
    progress.xp += xpAward;

    if (saveProgress(progress) && window.showToast) {
      const nextLevel = Math.floor(progress.xp / 250) + 1;
      const result = detail.outcome === 'player' ? 'Round won' : detail.outcome === 'draw' ? 'Draw' : 'Keep going';
      window.showToast(
        nextLevel > previousLevel
          ? `Level up! Level ${nextLevel} · +${xpAward} XP`
          : `${result} · +${xpAward} career XP`,
        3000,
      );
    }
  }

  function recordTrainingResult(correct, streak) {
    if (typeof correct !== 'boolean' || !Number.isFinite(streak) || streak < 0) {
      console.error('Ignored an invalid strategy drill result.', { correct, streak });
      return;
    }

    const progress = loadProgress();
    progress.trainingAttempts++;
    progress.trainingCurrentStreak = Math.floor(streak);
    if (correct) {
      progress.trainingCorrect++;
      progress.trainingBestStreak = Math.max(progress.trainingBestStreak, progress.trainingCurrentStreak);
      progress.xp += 5;
    }
    saveProgress(progress);
  }

  function reset() {
    return saveProgress(emptyProgress());
  }

  window.RPSProgress = {
    storageKey: STORAGE_KEY,
    getSnapshot: snapshot,
    recordRound,
    recordTrainingResult,
    reset,
  };

  window.addEventListener('rps:roundComplete', (event) => recordRound(event.detail));

  if ('serviceWorker' in navigator &&
      (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((error) => {
        console.error('Service worker registration failed.', error);
      });
    });
  }
})();
