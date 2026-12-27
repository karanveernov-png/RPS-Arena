/**
 * Rule-based fallback gesture engine, carried over from the Vision Arena Pro
 * (MediaPipe + hand-tuned geometry) project, UNCHANGED in its scoring logic.
 *
 * This is the "check my media pipe and logic" half of the hybrid: the neural
 * classifier (js/classifier.js) is the primary, fast path; this file only
 * runs on frames where the model itself is unsure (see js/hybridClassifier.js).
 * It classifies a shape purely from 21-point hand geometry -- no training
 * data, no learned weights -- which is exactly why it still catches real
 * throws the model's synthetic training distribution under-represents.
 *
 * Only change from the original: classifyFrame() is split into
 * classifyRaw() (single-frame read, no temporal smoothing) + a stabilize
 * step, so the hybrid can run classifyRaw() standalone and feed it into one
 * shared history buffer alongside the neural engine's raw reads. The scoring
 * math itself (thresholds, weights, candidate scores) is untouched.
 */
export const HAND_FEATURE_KEYS = [
  'index', 'middle', 'ring', 'pinky', 'thumb', 'palmSpread', 'indexMiddleSeparation'
];

function dist(a, b, aspect = 1) {
  const dx = (a.x - b.x) * aspect;
  const dy = a.y - b.y;
  const dz = (a.z || 0) - (b.z || 0);
  return Math.hypot(dx, dy, dz);
}

function angleExtension(p1, p2, p3, aspect = 1) {
  const v1 = { x: (p1.x - p2.x) * aspect, y: p1.y - p2.y, z: (p1.z || 0) - (p2.z || 0) };
  const v2 = { x: (p3.x - p2.x) * aspect, y: p3.y - p2.y, z: (p3.z || 0) - (p2.z || 0) };
  const dot = v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
  const mag1 = Math.hypot(v1.x, v1.y, v1.z);
  const mag2 = Math.hypot(v2.x, v2.y, v2.z);
  if (mag1 === 0 || mag2 === 0) return 0;
  const cosAngle = Math.max(-1, Math.min(1, dot / (mag1 * mag2)));
  return Math.acos(cosAngle) / Math.PI;
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/** Smooth logistic step: ~0 well below `center`, ~1 well above it. */
function sig(x, center, slope) {
  return 1 / (1 + Math.exp(-(x - center) * slope));
}

/** How tightly a set of values agree (1 = identical, falls toward 0 as they spread apart). */
function agreement(values, center, slope) {
  const spread = Math.max(...values) - Math.min(...values);
  return clamp01(1 - sig(spread, center, slope));
}

/**
 * Pure normalized geometry pass -- per-finger extension (0 = fully curled,
 * 1 = fully extended) blending reach (tip-to-wrist vs mcp-to-wrist distance)
 * and straightness (PIP/DIP joint angles), so it stays meaningful across
 * hand sizes, distances, and camera angles.
 */
export function computeHandFeatures(landmarks, aspect = 1.333) {
  const fingers = [
    { name: 'index', tip: 8, mcp: 5, pip: 6, dip: 7 },
    { name: 'middle', tip: 12, mcp: 9, pip: 10, dip: 11 },
    { name: 'ring', tip: 16, mcp: 13, pip: 14, dip: 15 },
    { name: 'pinky', tip: 20, mcp: 17, pip: 18, dip: 19 },
  ];

  const wrist = landmarks[0];
  const palmWidth = Math.max(dist(landmarks[5], landmarks[17], aspect), 0.01);
  const out = {};

  for (const f of fingers) {
    const tipToWrist = dist(landmarks[f.tip], wrist, aspect);
    const mcpToWrist = Math.max(dist(landmarks[f.mcp], wrist, aspect), 0.02);
    const extRatio = tipToWrist / mcpToWrist;
    const reachNorm = clamp01((extRatio - 0.80) / (1.60 - 0.80));

    const pipAngle = angleExtension(landmarks[f.mcp], landmarks[f.pip], landmarks[f.dip], aspect);
    const dipAngle = angleExtension(landmarks[f.pip], landmarks[f.dip], landmarks[f.tip], aspect);
    const straightness = pipAngle * 0.6 + dipAngle * 0.4;

    out[f.name] = clamp01(reachNorm * 0.55 + straightness * 0.45);
  }

  const thumbReach = dist(landmarks[4], landmarks[1], aspect) / Math.max(dist(landmarks[5], landmarks[1], aspect), 0.01);
  const thumbStraight = angleExtension(landmarks[2], landmarks[3], landmarks[4], aspect);
  out.thumb = clamp01(thumbReach * 0.55 + thumbStraight * 0.45);

  out.palmSpread = palmWidth;
  out.indexMiddleSeparation = dist(landmarks[8], landmarks[12], aspect) / palmWidth;
  return out;
}

export class RuleBasedGestureClassifier {
  constructor(bufferSize = 8) {
    this.bufferSize = bufferSize;
    this.history = [];
    this.streakCount = 0;
  }

  setBufferSize(size) {
    this.bufferSize = Math.max(4, Math.min(16, Number(size) || 8));
    this.reset();
  }

  reset() {
    this.history = [];
    this.streakCount = 0;
  }

  /** Single-frame read with no temporal smoothing. Returns 'stone' (not
   * 'rock') for the first gesture, matching this engine's original class
   * names -- the hybrid layer maps that to 'rock' to match the rest of the
   * app. */
  classifyRaw(landmarks, aspect = 1.333) {
    if (!landmarks || landmarks.length < 21) {
      return { gesture: 'none', confidence: 0, features: null };
    }

    const features = computeHandFeatures(landmarks, aspect);
    const fingers = ['index', 'middle', 'ring', 'pinky'];
    const fingerVals = fingers.map((f) => features[f]);

    const avgExtension = fingerVals.reduce((s, v) => s + v, 0) / 4;
    const avgCurl = 1 - avgExtension;

    const vGap = sig(features.indexMiddleSeparation, 0.85, 7);
    const groupUniformity = agreement(fingerVals, 0.40, 9);

    // --- Stone: all four fingers curled, thumb tucked-ish ---
    const stoneFingers = sig(avgCurl, 0.52, 9);
    const thumbTucked = sig(1 - features.thumb, 0.45, 5);
    let stoneScore = clamp01(stoneFingers * 0.78 + thumbTucked * 0.22) * groupUniformity;

    // --- Paper: all four fingers extended and held together (no V gap) ---
    const paperFingers = sig(avgExtension, 0.58, 9);
    let paperScore = clamp01(paperFingers * (1 - vGap * 0.85)) * groupUniformity;

    // --- Scissors: index+middle extended, ring+pinky curled, visible V gap ---
    const extPairAgreement = agreement([features.index, features.middle], 0.30, 10);
    const curlPairAgreement = agreement([features.ring, features.pinky], 0.30, 10);
    const ringPinkyCurled = sig(1 - ((features.ring + features.pinky) / 2), 0.42, 7);
    const indexMiddleUp = sig((features.index + features.middle) / 2, 0.55, 9);
    let scissorsScore = clamp01(indexMiddleUp * (0.45 + 0.55 * ringPinkyCurled) * (0.55 + 0.45 * vGap))
      * (0.6 + 0.4 * extPairAgreement) * (0.6 + 0.4 * curlPairAgreement);
    if (vGap > 0.8 && indexMiddleUp > 0.75
      && features.ring < features.index - 0.08 && features.pinky < features.middle - 0.08
      && extPairAgreement > 0.6 && curlPairAgreement > 0.6) {
      scissorsScore = Math.max(scissorsScore, 0.80);
    }

    const candidates = [
      ['stone', stoneScore],
      ['paper', paperScore],
      ['scissors', scissorsScore],
    ].sort((a, b) => b[1] - a[1]);

    const [bestGesture, bestScore] = candidates[0];
    const runnerUpScore = candidates[1][1];
    const margin = bestScore - runnerUpScore;

    let midCount = 0;
    for (const f of fingers) {
      if (features[f] > 0.35 && features[f] < 0.65) midCount++;
    }
    const clarity = clamp01(1 - midCount * 0.35);
    const confidence = clamp01(bestScore * clarity);

    const gesture = (confidence >= 0.55 && margin >= 0.12) ? bestGesture : 'none';
    return { gesture, confidence, features };
  }

  classifyFrame(landmarks, aspect = 1.333) {
    if (!landmarks || landmarks.length < 21) {
      this.streakCount = 0;
      this.history = [];
      return { gesture: 'none', confidence: 0, stability: 0, features: null };
    }
    const raw = this.classifyRaw(landmarks, aspect);
    return { ...this._stabilize(raw.gesture, raw.confidence), features: raw.features };
  }

  _stabilize(rawGesture, confidence) {
    this.history.push(rawGesture);
    if (this.history.length > this.bufferSize) this.history.shift();

    if (rawGesture === 'none') {
      this.streakCount = Math.max(0, this.streakCount - 2);
    } else {
      this.streakCount = Math.min(this.bufferSize, this.streakCount + 1);
    }

    const counts = { stone: 0, paper: 0, scissors: 0 };
    for (const g of this.history) {
      if (counts[g] !== undefined) counts[g]++;
    }

    let winner = 'none';
    let maxVotes = 0;
    for (const k of ['stone', 'paper', 'scissors']) {
      if (counts[k] > maxVotes) {
        maxVotes = counts[k];
        winner = k;
      }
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
