(function () {
  function renderCareer() {
    const progress = window.RPSProgress.getSnapshot();
    const nextLevel = progress.level + 1;
    const unlocked = progress.achievements.filter((achievement) => achievement.unlocked).length;

    document.getElementById('career-rank').textContent = progress.rank;
    document.getElementById('career-level').textContent = progress.level;
    document.getElementById('career-level').setAttribute('aria-label', `Level ${progress.level}`);
    document.getElementById('career-xp').textContent = progress.xp;
    document.getElementById('career-next-level').textContent =
      `${progress.levelXp} / ${progress.xpPerLevel} XP to Level ${nextLevel}`;
    document.getElementById('career-xp-bar').style.width =
      `${Math.round((progress.levelXp / progress.xpPerLevel) * 100)}%`;
    document.getElementById('career-xp-progress').setAttribute('aria-valuenow', progress.levelXp);
    document.getElementById('career-xp-progress').setAttribute('aria-valuemax', progress.xpPerLevel);
    document.getElementById('career-rounds').textContent = progress.rounds;
    document.getElementById('career-wins').textContent = progress.wins;
    document.getElementById('career-win-rate').textContent = `${progress.winRate}%`;
    document.getElementById('career-best-streak').textContent = progress.bestWinStreak;
    document.getElementById('achievement-count').textContent = `${unlocked} unlocked`;

    const achievementGrid = document.getElementById('achievement-grid');
    achievementGrid.replaceChildren();
    progress.achievements.forEach((achievement) => {
      const card = document.createElement('article');
      card.className = `achievement-card${achievement.unlocked ? ' is-unlocked' : ''}`;

      const icon = document.createElement('span');
      icon.className = 'achievement-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = achievement.unlocked ? achievement.icon : '🔒';

      const title = document.createElement('h3');
      title.textContent = achievement.title;

      const description = document.createElement('p');
      description.textContent = achievement.description;

      card.append(icon, title, description);
      achievementGrid.appendChild(card);
    });
  }

  document.getElementById('reset-career').addEventListener('click', () => {
    if (!window.confirm('Reset all solo career progress and training results on this device?')) return;
    const saved = window.RPSProgress.reset();
    document.getElementById('career-status').textContent = saved
      ? 'Your solo career has been reset.'
      : 'Your career could not be reset because browser storage is unavailable.';
  });

  window.addEventListener('rps:progressUpdated', renderCareer);
  window.addEventListener('storage', (event) => {
    if (event.key === window.RPSProgress.storageKey || event.key === null) renderCareer();
  });
  renderCareer();
})();
