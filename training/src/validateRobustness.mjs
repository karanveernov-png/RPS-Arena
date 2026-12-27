/**
 * Independent robustness validation of the TRAINED model -- not just the
 * held-out test split (which comes from the same generator/distribution),
 * but a hand-written sweep across every orientation the user explicitly
 * asked about, plus deliberately imperfect/sloppy throws, run end-to-end
 * through the exact browser inference path (kinematics -> features ->
 * normalize -> model.predict).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as tf from '@tensorflow/tfjs';
import { assembleHand, rotateHand, rescaleHand, jitterHand } from './kinematics.mjs';
import { computeFeatures } from './features.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MODEL_DIR = path.join(__dirname, '..', 'model');
const norm = JSON.parse(fs.readFileSync(path.join(MODEL_DIR, 'normalization.json'), 'utf8'));
const CLASSES = norm.classes;

const modelJson = JSON.parse(fs.readFileSync(path.join(MODEL_DIR, 'model.json'), 'utf8'));
const weightsBin = fs.readFileSync(path.join(MODEL_DIR, 'weights.bin'));
const model = await tf.loadLayersModel(tf.io.fromMemory({
  modelTopology: modelJson.modelTopology,
  weightSpecs: modelJson.weightsManifest[0].weights,
  weightData: weightsBin.buffer.slice(weightsBin.byteOffset, weightsBin.byteOffset + weightsBin.byteLength),
}));

function predict(landmarks) {
  const f = computeFeatures(landmarks, 1.333);
  const normed = f.vector.map((v, i) => (v - norm.mean[i]) / norm.std[i]);
  const t = tf.tensor2d([normed]);
  const probs = model.predict(t).arraySync()[0];
  t.dispose();
  let best = 0;
  for (let i = 1; i < probs.length; i++) if (probs[i] > probs[best]) best = i;
  return { label: CLASSES[best], confidence: probs[best], probs };
}

const CANON = {
  rock: () => assembleHand({ index: 0.95, middle: 0.95, ring: 0.95, pinky: 0.95, thumb: 0.75 }),
  paper: () => assembleHand({ index: 0.05, middle: 0.05, ring: 0.05, pinky: 0.05, thumb: 0.30 }),
  scissors: () => assembleHand({ index: 0.05, middle: 0.05, ring: 0.95, pinky: 0.95, thumb: 0.80 }, { index: -0.30, middle: 0.30 }),
};

// Sloppy/imperfect variants (same shapes used to stress-test the old
// heuristic classifier in vision-arena-pro-v2)
const SLOPPY = {
  rock: () => assembleHand({ index: 0.72, middle: 0.70, ring: 0.74, pinky: 0.68, thumb: 0.55 }),
  paper: () => assembleHand({ index: 0.22, middle: 0.18, ring: 0.25, pinky: 0.20, thumb: 0.40 }),
  scissors: () => assembleHand({ index: 0.20, middle: 0.18, ring: 0.72, pinky: 0.70, thumb: 0.70 }, { index: -0.22, middle: 0.22 }),
};

let total = 0, correct = 0;
const failures = [];

function check(name, gen, { yawDeg = 0, pitchDeg = 0, rollDeg = 0, scale = 1 }, tag) {
  let hand = gen();
  hand = rotateHand(hand, { yawDeg, pitchDeg, rollDeg });
  hand = rescaleHand(hand, scale);
  hand = jitterHand(hand, 0.004);
  const res = predict(hand);
  total++;
  const ok = res.label === name;
  if (ok) correct++;
  else failures.push(`[${tag}] ${name} -> "${res.label}" (conf=${res.confidence.toFixed(2)}) yaw=${yawDeg} pitch=${pitchDeg} roll=${rollDeg} scale=${scale}`);
}

const yaws = [0, 30, 60, 90, 120, 150, 165, 180, 195, 210, 270, 330]; // 180 = full back-of-hand
const rolls = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]; // sideways + upside-down, full circle
const pitches = [-60, -40, -20, 0, 20, 40, 60]; // tipped down/up toward camera
const scales = [0.4, 0.7, 1.0, 1.5, 2.1];

for (const [name, gen] of Object.entries(CANON)) {
  for (const yawDeg of yaws) check(name, gen, { yawDeg }, 'yaw sweep (incl. back-of-hand @180)');
  for (const rollDeg of rolls) check(name, gen, { rollDeg }, 'roll sweep (sideways/upside-down)');
  for (const pitchDeg of pitches) check(name, gen, { pitchDeg }, 'pitch sweep (tipped)');
  for (const scale of scales) check(name, gen, { scale }, 'scale (distance)');
  // combined extremes: near-back-of-hand AND tilted AND rolled, all at once
  for (const rollDeg of [0, 90, 180, 270]) {
    check(name, gen, { yawDeg: 160, pitchDeg: 25, rollDeg }, 'combined extreme');
  }
}

console.log('=== Canonical-gesture orientation sweep ===');
console.log(`${correct}/${total} correct (${((correct / total) * 100).toFixed(1)}%)`);
if (failures.length) {
  console.log(`Failures (${failures.length}):`);
  for (const f of failures.slice(0, 40)) console.log('  ' + f);
}

// Sloppy/imperfect throws at a range of orientations
let total2 = 0, correct2 = 0;
const failures2 = [];
function checkSloppy(name, gen, opts, tag) {
  let hand = gen();
  hand = rotateHand(hand, opts);
  hand = jitterHand(hand, 0.006);
  const res = predict(hand);
  total2++;
  const ok = res.label === name;
  if (ok) correct2++;
  else failures2.push(`[${tag}] sloppy ${name} -> "${res.label}" (conf=${res.confidence.toFixed(2)})`);
}
for (const [name, gen] of Object.entries(SLOPPY)) {
  for (const yawDeg of [0, 45, 90, 180, 270]) {
    for (const rollDeg of [0, 90, 180]) {
      checkSloppy(name, gen, { yawDeg, rollDeg }, 'sloppy throw');
    }
  }
}
console.log('\n=== Imperfect/sloppy throw sweep ===');
console.log(`${correct2}/${total2} correct (${((correct2 / total2) * 100).toFixed(1)}%)`);
if (failures2.length) {
  console.log(`Failures (${failures2.length}):`);
  for (const f of failures2.slice(0, 40)) console.log('  ' + f);
}

console.log('\nOVERALL:', correct + correct2, '/', total + total2,
  `(${(((correct + correct2) / (total + total2)) * 100).toFixed(1)}%)`);
