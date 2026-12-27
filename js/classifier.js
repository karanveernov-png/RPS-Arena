import { computeFeatures } from './features.mjs';

/**
 * Loads the trained neural-network gesture classifier (see /model and the
 * project README for how it was trained) and runs real-time inference,
 * with the same majority-vote temporal stabilization approach used
 * previously, to smooth out single-frame noise.
 */
export class NeuralGestureClassifier {
  constructor(bufferSize = 8) {
    this.bufferSize = bufferSize;
    this.history = [];
    this.streakCount = 0;
    this.model = null;
    this.norm = null;
    this.ready = false;
  }

  async load() {
    // Fetch the metrics/README numbers independently of the TF.js model
    // itself, so the "Model Info" panel can still show real training
    // results even in an environment where the TF.js CDN script didn't
    // load (e.g. a restricted network) -- transparency shouldn't depend on
    // the camera pipeline working.
    this.metrics = await fetch('model/metrics.json').then((r) => r.json()).catch(() => null);

    if (typeof tf === 'undefined') {
      throw new Error('TensorFlow.js did not load (CDN unreachable) -- falling back to manual mode.');
    }

    const [model, norm] = await Promise.all([
      tf.loadLayersModel('model/model.json'),
      fetch('model/normalization.json').then((r) => r.json()),
    ]);
    this.model = model;
    this.norm = norm;
    this.classes = norm.classes;
    this.ready = true;
    return this.metrics;
  }

  reset() {
    this.history = [];
    this.streakCount = 0;
  }

  setBufferSize(size) {
    this.bufferSize = Math.max(4, Math.min(16, Number(size) || 8));
    this.reset();
  }

  /**
   * Single-frame read with no temporal smoothing: the model's own top class
   * and its softmax confidence (the model's own learned "none" class is
   * returned as-is here, un-gated). Used directly by the hybrid classifier,
   * which applies its own confidence gate and does its own shared
   * stabilization across both engines so switching between them
   * frame-to-frame doesn't cause jitter.
   * landmarks: array of 21 {x,y,z} in MediaPipe's normalized image coords.
   */
  classifyRaw(landmarks, aspect = 1.333) {
    if (!this.ready || !landmarks || landmarks.length < 21) {
      return { gesture: 'none', confidence: 0, probs: null };
    }

    const feats = computeFeatures(landmarks, aspect);
    const normed = feats.vector.map((v, i) => (v - this.norm.mean[i]) / this.norm.std[i]);

    const probs = tf.tidy(() => {
      const t = tf.tensor2d([normed]);
      const out = this.model.predict(t);
      return out.arraySync()[0];
    });

    let bestIdx = 0;
    for (let i = 1; i < probs.length; i++) if (probs[i] > probs[bestIdx]) bestIdx = i;
    const bestLabel = this.classes[bestIdx];
    const bestConf = probs[bestIdx];

    const probMap = {};
    this.classes.forEach((c, i) => { probMap[c] = probs[i]; });

    return { gesture: bestLabel, confidence: bestConf, probs: probMap };
  }

  /** landmarks: array of 21 {x,y,z} in MediaPipe's normalized image coords. */
  classifyFrame(landmarks, aspect = 1.333) {
    if (!this.ready || !landmarks || landmarks.length < 21) {
      this.streakCount = 0;
      this.history = [];
      return { gesture: 'none', confidence: 0, stability: 0, probs: null };
    }

    const raw = this.classifyRaw(landmarks, aspect);

    // The network has its own learned "none" class (ambiguous/transitional
    // poses) plus a softmax-confidence gate, replacing the hand-tuned
    // score/margin thresholds the previous heuristic classifier relied on.
    const CONF_GATE = 0.55;
    const rawGesture = (raw.gesture !== 'none' && raw.confidence >= CONF_GATE) ? raw.gesture : 'none';

    return { ...this._stabilize(rawGesture, raw.confidence), probs: raw.probs };
  }

  _stabilize(rawGesture, confidence) {
    this.history.push(rawGesture);
    if (this.history.length > this.bufferSize) this.history.shift();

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
}
