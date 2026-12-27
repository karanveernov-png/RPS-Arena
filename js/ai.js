const MOVES = ['rock', 'paper', 'scissors'];
const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const COUNTER = { rock: 'paper', paper: 'scissors', scissors: 'rock' };

function randomMove() {
  return MOVES[Math.floor(Math.random() * 3)];
}

/**
 * Adaptive opponent: builds a first-order Markov model of the player's own
 * move transitions (what they tend to throw after throwing X) plus an
 * overall frequency table, and counters its best prediction most of the
 * time -- with enough randomness mixed in that it can't be out-predicted
 * trivially in return. Falls back to pure random until there's enough
 * history to make a meaningfully-better-than-chance guess.
 */
export class AdaptiveOpponent {
  constructor() {
    this.history = [];
    this.transitions = { rock: { rock: 0, paper: 0, scissors: 0 }, paper: { rock: 0, paper: 0, scissors: 0 }, scissors: { rock: 0, paper: 0, scissors: 0 } };
    this.overall = { rock: 0, paper: 0, scissors: 0 };
  }

  recordPlayerMove(move) {
    if (!MOVES.includes(move)) return;
    const prev = this.history[this.history.length - 1];
    if (prev) this.transitions[prev][move]++;
    this.overall[move]++;
    this.history.push(move);
    if (this.history.length > 60) this.history.shift();
  }

  _predictNextPlayerMove() {
    const prev = this.history[this.history.length - 1];
    if (prev) {
      const row = this.transitions[prev];
      const total = row.rock + row.paper + row.scissors;
      if (total >= 3) {
        let best = 'rock', bestCount = -1;
        for (const m of MOVES) if (row[m] > bestCount) { bestCount = row[m]; best = m; }
        return best;
      }
    }
    const totalOverall = this.overall.rock + this.overall.paper + this.overall.scissors;
    if (totalOverall >= 4) {
      let best = 'rock', bestCount = -1;
      for (const m of MOVES) if (this.overall[m] > bestCount) { bestCount = this.overall[m]; best = m; }
      return best;
    }
    return null;
  }

  pickMove(difficulty = 'adaptive') {
    if (difficulty === 'easy') return randomMove();

    const predicted = this._predictNextPlayerMove();
    if (!predicted) return randomMove();

    // Mostly play the counter to the prediction; sometimes play randomly so
    // the opponent isn't perfectly exploitable once a player notices the
    // pattern-matching.
    const sharpness = difficulty === 'hard' ? 0.82 : 0.65;
    if (Math.random() < sharpness) return COUNTER[predicted];
    return randomMove();
  }
}

export function decideWinner(player, ai) {
  if (player === ai) return 'draw';
  return BEATS[player] === ai ? 'win' : 'lose';
}

export { MOVES, BEATS, COUNTER };
