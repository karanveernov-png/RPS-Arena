import { NeuralGestureClassifier } from './classifier.js';
import { RuleBasedGestureClassifier } from './ruleBasedClassifier.js';

// The rule-based engine still speaks its original 'stone' label; everywhere
// else in this app (the AI opponent, the UI, the model's own classes) uses
// 'rock'. This is the one place that mapping happens.
const NORMALIZE_LABEL = { stone: 'rock', rock: 'rock', paper: 'paper', scissors: 'scissors', none: 'none' };

/**
 * Drop-in replacement for NeuralGestureClassifier (same load/classifyFrame/
 * reset/setBufferSize surface) that fuses both gesture engines:
 *
 *  1. PRIMARY -- the trained neural net (js/classifier.js). Runs every
 *     frame. 98% test accuracy and the only thing that runs when it's
 *     confident, so the hot path stays exactly as fast as the model alone.
 *  2. FALLBACK -- the hand-tuned MediaPipe geometry engine (js/
 *     ruleBasedClassifier.js). Only runs on the frames where the model
 *     itself is unsure (low softmax confidence, or its own "none" class) --
 *     which is precisely where real synthetic-vs-real-hand gaps show up.
 *
 * Both engines read the exact same 21-point MediaPipe landmarks, so there's
 * no re-detection cost to pay for the fallback -- just one extra pass of
 * cheap geometry math, and only when needed.
 *
 * Temporal smoothing (majority vote + streak decay) is done ONCE here, over
 * the combined raw stream from whichever engine answered each frame, rather
 * than inside each engine separately -- so a frame answered by the fallback
 * still counts toward the same lock/stability the model's frames do,
 * instead of starting its own thin, gap-y history.
 */
export class HybridGestureClassifier {
  constructor(bufferSize = 8, neuralConfidenceGate = 0.55) {
    this.bufferSize = bufferSize;
    this.neuralGate = neuralConfidenceGate;

    this.neural = new NeuralGestureClassifier(bufferSize);
    this.fallback = new RuleBasedGestureClassifier(bufferSize);

    this.history = [];
    this.streakCount = 0;
    this.ready = false;
    this.metrics = null;
    this.lastSource = 'none';

    // Live counters so the UI (and console) can show how often the fallback
    // actually had to step in -- a running sanity check that the hybrid is
    // doing what was asked, and an early signal if the model ever needs
    // retraining (a persistently high fallback rate), rather than the
    // fallback engine being at fault.
    this.stats = { frames: 0, neuralFrames: 0, fallbackFrames: 0, noneFrames: 0 };
  }

  async load() {
    this.metrics = await this.neural.load();
    this.ready = this.neural.ready;
    return this.metrics;
  }

  reset() {
    this.neural.reset();
    this.fallback.reset();
    this.history = [];
    this.streakCount = 0;
    this.lastSource = 'none';
  }

  setBufferSize(size) {
    this.bufferSize = Math.max(4, Math.min(16, Number(size) || 8));
    this.neural.setBufferSize(this.bufferSize);
    this.fallback.setBufferSize(this.bufferSize);
    this.reset();
  }

  /** landmarks: 21 {x,y,z} MediaPipe points for one frame. */
  classifyFrame(landmarks, aspect = 1.333) {
    if (!this.ready || !landmarks || landmarks.length < 21) {
      this.fallback.reset();
      this.history = [];
      this.streakCount = 0;
      this.lastSource = 'none';
      return { gesture: 'none', confidence: 0, stability: 0, source: 'none', probs: null, features: null };
    }

    this.stats.frames++;

    // --- Primary path: the trained model. This is the only work done on a
    // normal frame, so the hybrid is exactly as fast as the model alone
    // whenever the model is confident (the large majority of frames). ---
    const neuralRaw = this.neural.classifyRaw(landmarks, aspect);
    const neuralConfident = neuralRaw.gesture !== 'none' && neuralRaw.confidence >= this.neuralGate;

    let rawGesture;
    let confidence;
    let source;
    let features = null;

    if (neuralConfident) {
      rawGesture = neuralRaw.gesture;
      confidence = neuralRaw.confidence;
      source = 'neural';
      this.stats.neuralFrames++;
    } else {
      // --- Fallback path: only runs when the model is unsure or says
      // "none" -- the proven geometric rule engine, which catches real
      // shapes the synthetic training data under-represents. ---
      const fallbackRaw = this.fallback.classifyRaw(landmarks, aspect);
      features = fallbackRaw.features;

      if (fallbackRaw.gesture !== 'none') {
        rawGesture = NORMALIZE_LABEL[fallbackRaw.gesture] || fallbackRaw.gesture;
        confidence = fallbackRaw.confidence;
        source = 'fallback';
        this.stats.fallbackFrames++;
      } else {
        // Neither engine is confident this frame -- genuinely no clear throw.
        rawGesture = 'none';
        confidence = Math.max(neuralRaw.confidence, fallbackRaw.confidence);
        source = 'none';
        this.stats.noneFrames++;
      }
    }

    this.lastSource = source;
    const stabilized = this._stabilize(rawGesture, confidence);
    return { ...stabilized, source, probs: neuralRaw.probs, features };
  }

  _stabilize(rawGesture, confidence) {
    this.history.push(rawGesture);
    if (this.history.length > this.bufferSize) this.history.shift();

    // Soft streak decay (-2 instead of full wipe) so a single noisy frame
    // -- including one answered by a different engine than the last --
    // doesn't erase lock progress.
    if (rawGesture === 'none') {
      this.streakCount = Math.max(0, this.streakCount - 2);
    } else {
      this.streakCount = Math.min(this.bufferSize, this.streakCount + 1);
    }

    const counts = { rock: 0, paper: 0, scissors: 0 };
    for (const g of this.history) if (counts[g] !== undefined) counts[g]++;

    let winner = 'none';
    let maxVotes = 0;
    for (const k of ['rock', 'paper', 'scissors']) {
      if (counts[k] > maxVotes) { maxVotes = counts[k]; winner = k; }
    }

    const voteRatio = maxVotes / this.bufferSize;
    const stability = Math.round(Math.max(voteRatio, this.streakCount / this.bufferSize) * 100);
    return {
      gesture: voteRatio >= 0.5 ? winner : 'none',
      confidence,
      stability: Math.min(100, stability),
    };
  }

  /** Share of recent frames the fallback engine had to answer (0-1). Stays
   * low in normal play; a persistently high rate is a signal to retrain/
   * extend the model's training data, not a fallback-engine problem. */
  fallbackRate() {
    if (!this.stats.frames) return 0;
    return this.stats.fallbackFrames / this.stats.frames;
  }
}
