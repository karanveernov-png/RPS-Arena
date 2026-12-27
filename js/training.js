(function () {
  const counters = { rock: 'paper', paper: 'scissors', scissors: 'rock' };
  const symbols = { rock: '✊', paper: '✋', scissors: '✌️' };
  const moveNames = { rock: 'Rock', paper: 'Paper', scissors: 'Scissors' };
  const answers = Array.from(document.querySelectorAll('.move-option'));
  const opponentMove = document.getElementById('challenge-move');
  const opponentSymbol = document.getElementById('challenge-symbol');
  const feedback = document.getElementById('drill-feedback');
  const nextButton = document.getElementById('next-challenge');
  let challengeDeck = [];
  let currentMove = null;
  let currentStreak = window.RPSProgress.getSnapshot().trainingCurrentStreak;
  let answered = false;

  function renderPracticeStats() {
    const progress = window.RPSProgress.getSnapshot();
    const accuracy = progress.trainingAttempts
      ? Math.round((progress.trainingCorrect / progress.trainingAttempts) * 100)
      : 0;
    document.getElementById('drill-current-streak').textContent = currentStreak;
    document.getElementById('drill-best-streak').textContent = progress.trainingBestStreak;
    document.getElementById('drill-correct-count').textContent = progress.trainingCorrect;
    document.getElementById('drill-accuracy').textContent = `${accuracy}%`;
    document.getElementById('training-xp').textContent = `${progress.trainingCorrect * 5} XP`;
    document.getElementById('training-meter').style.width =
      `${Math.min(100, progress.trainingCorrect * 10)}%`;
    document.querySelector('.mini-meter').setAttribute(
      'aria-valuenow',
      String(Math.min(10, progress.trainingCorrect)),
    );
  }

  function refillChallengeDeck() {
    challengeDeck = Object.keys(counters);
    for (let index = challengeDeck.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [challengeDeck[index], challengeDeck[swapIndex]] =
        [challengeDeck[swapIndex], challengeDeck[index]];
    }

    if (challengeDeck[challengeDeck.length - 1] === currentMove) {
      const swapIndex = challengeDeck.findIndex((move) => move !== currentMove);
      [challengeDeck[challengeDeck.length - 1], challengeDeck[swapIndex]] =
        [challengeDeck[swapIndex], challengeDeck[challengeDeck.length - 1]];
    }
  }

  function nextChallenge() {
    if (!challengeDeck.length) refillChallengeDeck();
    currentMove = challengeDeck.pop();
    opponentMove.textContent = moveNames[currentMove];
    opponentSymbol.textContent = symbols[currentMove];
    answered = false;
    feedback.textContent = 'Choose the move that beats your opponent.';
    feedback.dataset.state = '';
    answers.forEach((button) => {
      button.disabled = false;
      button.classList.remove('is-correct', 'is-wrong', 'is-answer');
    });
    nextButton.disabled = true;
  }

  function answerChallenge(event) {
    const button = event.currentTarget;
    if (answered) return;
    answered = true;

    const selectedMove = button.dataset.move;
    const winningMove = counters[currentMove];
    const correct = selectedMove === winningMove;
    currentStreak = correct ? currentStreak + 1 : 0;

    answers.forEach((answer) => {
      answer.disabled = true;
      if (answer.dataset.move === winningMove) answer.classList.add('is-answer');
    });
    button.classList.add(correct ? 'is-correct' : 'is-wrong');

    feedback.dataset.state = correct ? 'correct' : 'wrong';
    feedback.textContent = correct
      ? `Correct — ${moveNames[winningMove]} beats ${moveNames[currentMove]}. +5 career XP.`
      : `${moveNames[selectedMove]} doesn't beat ${moveNames[currentMove]}. ${moveNames[winningMove]} is the counter.`;

    window.RPSProgress.recordTrainingResult(correct, currentStreak);
    renderPracticeStats();
    nextButton.disabled = false;
  }

  answers.forEach((button) => button.addEventListener('click', answerChallenge));
  nextButton.addEventListener('click', nextChallenge);
  window.addEventListener('storage', (event) => {
    if (event.key !== window.RPSProgress.storageKey && event.key !== null) return;
    currentStreak = window.RPSProgress.getSnapshot().trainingCurrentStreak;
    renderPracticeStats();
  });
  renderPracticeStats();
  nextChallenge();
})();
