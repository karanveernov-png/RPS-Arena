const MOVES = ['rock', 'paper', 'scissors'];
const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const COUNTER = { rock: 'paper', paper: 'scissors', scissors: 'rock' };

// A browser-storage key the opponent uses to remember how a player tends to
// move, across matches and page reloads -- not just within one session.
const STORAGE_KEY = 'rpsArena.opponentBrain.v1';

// Older rounds matter less than recent ones, so the model keeps adapting
// instead of calcifying on whatever happened in round 1. Applied once per
// recorded round, before the new observation is added.
const DECAY = 0.965;

// If the opponent has reacted to this *exact* situation (the player's last
// two moves) with this *exact* same throw several times running, that's a
// readable tell -- force a change even if the model still favors it.
const MAX_REPEAT_STREAK = 3;

function randomMove() {
  return MOVES[Math.floor(Math.random() * 3)];
}

function emptyCounts() {
  return { rock: 0, paper: 0, scissors: 0 };
}

function emptyTable() {
  return { rock: emptyCounts(), paper: emptyCounts(), scissors: emptyCounts() };
}

function sanitizeCounts(obj) {
  const clean = emptyCounts();
  if (obj && typeof obj === 'object') {
    MOVES.forEach((m) => {
      clean[m] = Number.isFinite(obj[m]) && obj[m] > 0 ? obj[m] : 0;
    });
  }
  return clean;
}

/**
 * Laplace-smoothed probability sample: proportional to the observed counts,
 * but every move always keeps a nonzero chance, even when the history is
 * heavily lopsided. This is what keeps a strongly-learned read from turning
 * into a 100%-deterministic reply.
 */
function weightedSample(counts) {
  const total = counts.rock + counts.paper + counts.scissors + MOVES.length;
  let r = Math.random() * total;
  for (const m of MOVES) {
    r -= counts[m] + 1;
    if (r <= 0) return m;
  }
  return MOVES[MOVES.length - 1];
}

/**
 * Adaptive opponent. Learns the player's move patterns at three levels of
 * context -- the pair of moves they just threw, the single last move they
 * threw, and their overall tendencies -- blended so the most specific read
 * with enough evidence wins. History decays over time so it keeps tracking a
 * player who changes strategy mid-match, and it persists to localStorage so
 * it keeps learning across sessions instead of starting blank every reload.
 *
 * Two safeguards keep it from becoming a readable "tell" even against a
 * player who is very consistent (including the common case of someone just
 * cycling rock/paper/scissors to test the gesture camera):
 *  - predictions are sampled from a smoothed distribution, not a hard
 *    argmax, so the same context won't always produce the same guess;
 *  - a repeat-streak guard forces a change if the opponent's actual thrown
 *    move has matched the same situation too many times in a row.
 */
export class AdaptiveOpponent {
  constructor(storageKey = STORAGE_KEY) {
    this.storageKey = storageKey;
    this.history = [];
    this.transitions = emptyTable();
    this.pairTransitions = {};
    this.overall = emptyCounts();
    this._readStreak = { key: null, move: null, count: 0 };
    this._load();
  }

  _load() {
    try {
      const raw = this.storageKey && typeof localStorage !== 'undefined' ? localStorage.getItem(this.storageKey) : null;
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return;

      if (Array.isArray(saved.history)) {
        this.history = saved.history.filter((m) => MOVES.includes(m)).slice(-60);
      }
      if (saved.transitions) {
        MOVES.forEach((m) => { this.transitions[m] = sanitizeCounts(saved.transitions[m]); });
      }
      if (saved.overall) this.overall = sanitizeCounts(saved.overall);
      if (saved.pairTransitions && typeof saved.pairTransitions === 'object') {
        for (const [key, counts] of Object.entries(saved.pairTransitions)) {
          this.pairTransitions[key] = sanitizeCounts(counts);
        }
      }
    } catch (e) {
      // Corrupt or inaccessible storage -- just start fresh for this session.
    }
  }

  _save() {
    try {
      if (!this.storageKey || typeof localStorage === 'undefined') return;
      localStorage.setItem(this.storageKey, JSON.stringify({
        history: this.history,
        transitions: this.transitions,
        overall: this.overall,
        pairTransitions: this.pairTransitions,
      }));
    } catch (e) {
      // Private browsing, storage full, etc. -- the opponent still works for
      // this session, it just won't carry over to the next one.
    }
  }

  _decayAll() {
    MOVES.forEach((prev) => MOVES.forEach((m) => { this.transitions[prev][m] *= DECAY; }));
    MOVES.forEach((m) => { this.overall[m] *= DECAY; });
    for (const counts of Object.values(this.pairTransitions)) {
      MOVES.forEach((m) => { counts[m] *= DECAY; });
    }
  }

  recordPlayerMove(move) {
    if (!MOVES.includes(move)) return;
    this._decayAll();

    const prev = this.history[this.history.length - 1];
    const prevPrev = this.history[this.history.length - 2];

    if (prev) this.transitions[prev][move] += 1;
    if (prev && prevPrev) {
      const key = `${prevPrev},${prev}`;
      if (!this.pairTransitions[key]) this.pairTransitions[key] = emptyCounts();
      this.pairTransitions[key][move] += 1;
    }
    this.overall[move] += 1;

    this.history.push(move);
    if (this.history.length > 60) this.history.shift();
    this._save();
  }

  /** Blends pair -> single -> overall context, falling back to the broadest
   * one with enough evidence. Always a *sample*, never a locked-in certainty. */
  _predictNextPlayerMove() {
    const prev = this.history[this.history.length - 1];
    const prevPrev = this.history[this.history.length - 2];

    if (prev && prevPrev) {
      const counts = this.pairTransitions[`${prevPrev},${prev}`];
      if (counts) {
        const total = counts.rock + counts.paper + counts.scissors;
        if (total >= 4) return weightedSample(counts);
      }
    }
    if (prev) {
      const counts = this.transitions[prev];
      const total = counts.rock + counts.paper + counts.scissors;
      if (total >= 3) return weightedSample(counts);
    }
    const totalOverall = this.overall.rock + this.overall.paper + this.overall.scissors;
    if (totalOverall >= 4) return weightedSample(this.overall);
    return null;
  }

  pickMove(difficulty = 'adaptive') {
    const situationKey = `${this.history[this.history.length - 2] || ''}|${this.history[this.history.length - 1] || ''}`;

    if (difficulty === 'easy') return this._throw(randomMove(), situationKey);

    const predicted = this._predictNextPlayerMove();
    if (!predicted) return this._throw(randomMove(), situationKey);

    // Mostly play the counter to the prediction; sometimes play randomly so
    // the opponent isn't perfectly exploitable once a player notices it's
    // pattern-matching.
    const sharpness = difficulty === 'hard' ? 0.8 : 0.6;
    let move = Math.random() < sharpness ? COUNTER[predicted] : randomMove();

    // Anti-tell guard: never let the *exact same reply to the exact same
    // situation* repeat indefinitely, however strongly the model favors it.
    if (this._readStreak.key === situationKey && this._readStreak.move === move &&
        this._readStreak.count >= MAX_REPEAT_STREAK) {
      const alternatives = MOVES.filter((m) => m !== move);
      move = alternatives[Math.floor(Math.random() * alternatives.length)];
    }

    return this._throw(move, situationKey);
  }

  _throw(move, situationKey) {
    if (this._readStreak.key === situationKey && this._readStreak.move === move) {
      this._readStreak.count += 1;
    } else {
      this._readStreak = { key: situationKey, move, count: 1 };
    }
    return move;
  }

  /** Clears everything this device has learned about the player (e.g. for a
   * "reset AI memory" control). */
  forget() {
    this.history = [];
    this.transitions = emptyTable();
    this.pairTransitions = {};
    this.overall = emptyCounts();
    this._readStreak = { key: null, move: null, count: 0 };
    try {
      if (this.storageKey && typeof localStorage !== 'undefined') localStorage.removeItem(this.storageKey);
    } catch (e) {}
  }
}

export function decideWinner(player, ai) {
  if (player === ai) return 'draw';
  return BEATS[player] === ai ? 'win' : 'lose';
}

export { MOVES, BEATS, COUNTER };
