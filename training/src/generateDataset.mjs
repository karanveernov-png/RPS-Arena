/**
 * Builds the synthetic training dataset for the RPS neural classifier.
 *
 * Why synthetic: this sandbox's network allowlist only reaches GitHub and
 * the npm/pip package registries (verified directly). Every real RPS photo
 * dataset found (e.g. drgfreeman/rps-cv's companion dataset repo) hosts its
 * actual images on Dropbox/Kaggle/GCS, none of which are reachable from this
 * build environment, and MediaPipe's own Model Maker fails to pip-install
 * here. So instead of hand-picking classifier thresholds (the old approach),
 * we generate a large, anatomically-grounded dataset from the hand's real
 * joint kinematics -- spanning the exact variation the user asked for
 * (every rotation axis including back-of-hand, scale, sloppy/imperfect
 * throws, tracking noise) -- and train a real neural network on it with a
 * proper train/val/test split. This is reported plainly in the README
 * shipped with the game.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { assembleHand, rotateHand, rescaleHand, jitterHand } from './kinematics.mjs';
import { computeFeatures } from './features.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'data');
fs.mkdirSync(OUT_DIR, { recursive: true });

function rng(seed) {
  // Mulberry32 - small deterministic PRNG so the dataset is reproducible.
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r, mean, std) {
  // Box-Muller
  const u1 = Math.max(r(), 1e-9), u2 = r();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return mean + z * std;
}
function clip(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function randBoneScale(r) {
  return {
    index: 1 + (r() - 0.5) * 0.18,
    middle: 1 + (r() - 0.5) * 0.18,
    ring: 1 + (r() - 0.5) * 0.18,
    pinky: 1 + (r() - 0.5) * 0.18,
    thumb: 1 + (r() - 0.5) * 0.18,
  };
}

function genRock(r) {
  const curls = {
    index: clip(gauss(r, 0.86, 0.13), 0.5, 1.0),
    middle: clip(gauss(r, 0.87, 0.13), 0.5, 1.0),
    ring: clip(gauss(r, 0.85, 0.14), 0.45, 1.0),
    pinky: clip(gauss(r, 0.83, 0.15), 0.4, 1.0),
    thumb: clip(gauss(r, 0.62, 0.17), 0.25, 1.0),
  };
  const spreads = {
    index: gauss(r, 0, 0.05), middle: gauss(r, 0, 0.04),
    ring: gauss(r, 0, 0.05), pinky: gauss(r, 0, 0.06),
  };
  return { curls, spreads };
}

function genPaper(r) {
  const curls = {
    index: clip(gauss(r, 0.08, 0.11), -0.1, 0.4),
    middle: clip(gauss(r, 0.07, 0.10), -0.1, 0.4),
    ring: clip(gauss(r, 0.09, 0.12), -0.1, 0.42),
    pinky: clip(gauss(r, 0.10, 0.13), -0.1, 0.45),
    thumb: clip(gauss(r, 0.30, 0.16), 0.0, 0.65),
  };
  for (const k of Object.keys(curls)) curls[k] = clip(curls[k], 0, 1);
  const spreads = {
    index: gauss(r, -0.05, 0.10), middle: gauss(r, 0, 0.08),
    ring: gauss(r, 0.05, 0.10), pinky: gauss(r, 0.10, 0.12),
  };
  return { curls, spreads };
}

function genScissors(r) {
  const curls = {
    index: clip(gauss(r, 0.07, 0.11), -0.1, 0.38),
    middle: clip(gauss(r, 0.07, 0.11), -0.1, 0.38),
    ring: clip(gauss(r, 0.82, 0.16), 0.45, 1.0),
    pinky: clip(gauss(r, 0.80, 0.17), 0.4, 1.0),
    thumb: clip(gauss(r, 0.55, 0.20), 0.15, 1.0),
  };
  for (const k of ['index', 'middle']) curls[k] = clip(curls[k], 0, 1);
  const spreads = {
    index: clip(gauss(r, -0.32, 0.13), -0.6, -0.03),
    middle: clip(gauss(r, 0.32, 0.13), 0.03, 0.6),
    ring: gauss(r, 0, 0.05), pinky: gauss(r, 0, 0.06),
  };
  return { curls, spreads };
}

const ROCK_CENTROID = { index: 0.86, middle: 0.87, ring: 0.85, pinky: 0.83, thumb: 0.62 };
const PAPER_CENTROID = { index: 0.08, middle: 0.07, ring: 0.09, pinky: 0.10, thumb: 0.30 };
const SCISSORS_CENTROID = { index: 0.07, middle: 0.07, ring: 0.82, pinky: 0.80, thumb: 0.55 };

function curlDist(curls, centroid) {
  let s = 0;
  for (const k of ['index', 'middle', 'ring', 'pinky']) s += (curls[k] - centroid[k]) ** 2;
  return Math.sqrt(s);
}

function genNone(r) {
  // Fully independent random finger state = "not a deliberate RPS throw"
  // (transitional/ambiguous hand poses). Reject-and-resample anything that
  // lands suspiciously close to one of the three real gesture centroids so
  // "none" doesn't get mislabeled examples of an actual throw.
  for (let attempt = 0; attempt < 20; attempt++) {
    const curls = {
      index: r(), middle: r(), ring: r(), pinky: r(), thumb: r(),
    };
    const minDist = Math.min(
      curlDist(curls, ROCK_CENTROID),
      curlDist(curls, PAPER_CENTROID),
      curlDist(curls, SCISSORS_CENTROID)
    );
    if (minDist > 0.30) {
      const spreads = {
        index: gauss(r, 0, 0.15), middle: gauss(r, 0, 0.15),
        ring: gauss(r, 0, 0.15), pinky: gauss(r, 0, 0.15),
      };
      return { curls, spreads };
    }
  }
  // fallback (rare): just return something far from centroids by construction
  return { curls: { index: 0.5, middle: 0.5, ring: 0.5, pinky: 0.5, thumb: 0.5 }, spreads: {} };
}

const GENERATORS = { rock: genRock, paper: genPaper, scissors: genScissors, none: genNone };
export const CLASSES = ['rock', 'paper', 'scissors', 'none'];

function makeSample(className, r) {
  const { curls, spreads } = GENERATORS[className](r);
  const boneScale = randBoneScale(r);
  let hand = assembleHand(curls, spreads, boneScale);

  // Full 3D orientation sweep: yaw covers the complete circle (180 = exact
  // back-of-hand view), roll covers the complete circle (sideways/upside
  // down), pitch covers tipping toward/away from the camera.
  const yawDeg = r() * 360;
  const rollDeg = r() * 360;
  const pitchDeg = clip(gauss(r, 0, 28), -70, 70);
  hand = rotateHand(hand, { yawDeg, pitchDeg, rollDeg });

  // Distance from camera / overall hand size.
  const scale = clip(gauss(r, 1.0, 0.35), 0.35, 2.3);
  hand = rescaleHand(hand, scale);

  // Sensor-style noise: mostly mild tracking jitter, occasionally a rougher
  // frame (poor lighting / motion blur on the real detector).
  const roughFrame = r() < 0.15;
  const jitterAmt = roughFrame ? 0.012 + r() * 0.022 : 0.002 + r() * 0.008;
  hand = jitterHand(hand, jitterAmt, r);

  const features = computeFeatures(hand, 1.333);
  return features.vector;
}

function buildSplit(countPerClass, seedBase) {
  const X = [];
  const y = [];
  CLASSES.forEach((cls, classIdx) => {
    const r = rng(seedBase + classIdx * 7919);
    for (let i = 0; i < countPerClass; i++) {
      X.push(makeSample(cls, r));
      y.push(classIdx);
    }
  });
  return { X, y };
}

const train = buildSplit(9000, 1001);
const val = buildSplit(1500, 2002);
const test = buildSplit(1500, 3003);

fs.writeFileSync(path.join(OUT_DIR, 'train.json'), JSON.stringify(train));
fs.writeFileSync(path.join(OUT_DIR, 'val.json'), JSON.stringify(val));
fs.writeFileSync(path.join(OUT_DIR, 'test.json'), JSON.stringify(test));

console.log('Dataset written:');
console.log('  train:', train.X.length, 'samples (', train.X.length / CLASSES.length, 'per class )');
console.log('  val:  ', val.X.length);
console.log('  test: ', test.X.length);
console.log('  classes:', CLASSES.join(', '));
console.log('  feature count:', train.X[0].length);
