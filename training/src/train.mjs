import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as tf from '@tensorflow/tfjs';
import { FEATURE_KEYS } from './features.mjs';
import { CLASSES } from './generateDataset.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const MODEL_DIR = path.join(__dirname, '..', 'model');
fs.mkdirSync(MODEL_DIR, { recursive: true });

function load(name) {
  const raw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `${name}.json`), 'utf8'));
  return raw;
}

const train = load('train');
const val = load('val');
const test = load('test');

// --- Normalization (z-score), computed from the TRAIN split only, then
// applied identically to val/test and saved for the browser runtime to use
// at inference time, so there is no train/serve skew.
const nFeat = train.X[0].length;
const mean = new Array(nFeat).fill(0);
const std = new Array(nFeat).fill(0);
for (const row of train.X) for (let i = 0; i < nFeat; i++) mean[i] += row[i];
for (let i = 0; i < nFeat; i++) mean[i] /= train.X.length;
for (const row of train.X) for (let i = 0; i < nFeat; i++) std[i] += (row[i] - mean[i]) ** 2;
for (let i = 0; i < nFeat; i++) std[i] = Math.sqrt(std[i] / train.X.length) || 1;

function normalize(X) {
  return X.map((row) => row.map((v, i) => (v - mean[i]) / std[i]));
}

const xTrain = tf.tensor2d(normalize(train.X));
const yTrain = tf.oneHot(tf.tensor1d(train.y, 'int32'), CLASSES.length);
const xVal = tf.tensor2d(normalize(val.X));
const yVal = tf.oneHot(tf.tensor1d(val.y, 'int32'), CLASSES.length);
const xTest = tf.tensor2d(normalize(test.X));

// --- Model: small MLP, enough capacity to learn a real decision boundary
// over the 20-feature space without overfitting a dataset this size.
const model = tf.sequential();
model.add(tf.layers.dense({ inputShape: [nFeat], units: 48, activation: 'relu' }));
model.add(tf.layers.dropout({ rate: 0.2 }));
model.add(tf.layers.dense({ units: 24, activation: 'relu' }));
model.add(tf.layers.dropout({ rate: 0.15 }));
model.add(tf.layers.dense({ units: CLASSES.length, activation: 'softmax' }));

model.compile({ optimizer: tf.train.adam(0.003), loss: 'categoricalCrossentropy', metrics: ['accuracy'] });

let bestValLoss = Infinity;
let bestWeights = null;
let patience = 8;
let badEpochs = 0;

console.log('Training...');
const MAX_EPOCHS = 80;
let finalEpoch = 0;
for (let epoch = 0; epoch < MAX_EPOCHS; epoch++) {
  const h = await model.fit(xTrain, yTrain, {
    epochs: 1,
    batchSize: 64,
    validationData: [xVal, yVal],
    shuffle: true,
    verbose: 0,
  });
  const trainLoss = h.history.loss[0];
  const trainAcc = h.history.acc ? h.history.acc[0] : h.history.accuracy[0];
  const valLoss = h.history.val_loss[0];
  const valAcc = h.history.val_acc ? h.history.val_acc[0] : h.history.val_accuracy[0];
  finalEpoch = epoch + 1;
  if (epoch % 5 === 0 || epoch === MAX_EPOCHS - 1) {
    console.log(`epoch ${epoch + 1}: loss=${trainLoss.toFixed(4)} acc=${trainAcc.toFixed(4)} val_loss=${valLoss.toFixed(4)} val_acc=${valAcc.toFixed(4)}`);
  }
  if (valLoss < bestValLoss - 1e-4) {
    bestValLoss = valLoss;
    badEpochs = 0;
    bestWeights = model.getWeights().map((w) => w.clone());
  } else {
    badEpochs++;
    if (badEpochs >= patience) {
      console.log(`Early stopping at epoch ${epoch + 1} (best val_loss=${bestValLoss.toFixed(4)})`);
      break;
    }
  }
}

if (bestWeights) model.setWeights(bestWeights);

// --- Final evaluation on held-out TEST set (never seen during training or
// early-stopping decisions) with a full confusion matrix.
const predProbs = model.predict(xTest);
const predIdx = predProbs.argMax(-1).arraySync();
const trueIdx = test.y;

const confusion = Array.from({ length: CLASSES.length }, () => new Array(CLASSES.length).fill(0));
for (let i = 0; i < trueIdx.length; i++) confusion[trueIdx[i]][predIdx[i]]++;

let correct = 0;
for (let i = 0; i < CLASSES.length; i++) correct += confusion[i][i];
const overallAcc = correct / trueIdx.length;

console.log('\n=== TEST SET RESULTS (held out, never used in training) ===');
console.log('Overall accuracy:', (overallAcc * 100).toFixed(2) + '%');
console.log('\nConfusion matrix (rows=true, cols=predicted):');
console.log('           ' + CLASSES.map((c) => c.padEnd(10)).join(''));
confusion.forEach((row, i) => {
  console.log(CLASSES[i].padEnd(11) + row.map((v) => String(v).padEnd(10)).join(''));
});

console.log('\nPer-class precision/recall:');
const report = {};
for (let i = 0; i < CLASSES.length; i++) {
  const tp = confusion[i][i];
  const rowSum = confusion[i].reduce((a, b) => a + b, 0); // actual count
  const colSum = confusion.reduce((s, row) => s + row[i], 0); // predicted count
  const recall = rowSum ? tp / rowSum : 0;
  const precision = colSum ? tp / colSum : 0;
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
  report[CLASSES[i]] = { precision, recall, f1, support: rowSum };
  console.log(`  ${CLASSES[i].padEnd(10)} precision=${precision.toFixed(3)} recall=${recall.toFixed(3)} f1=${f1.toFixed(3)} (n=${rowSum})`);
}

// --- Save model (TF.js web format) + normalization stats + metrics report
// for the browser game to load and for an honest README.
// (Plain @tensorflow/tfjs has no 'file://' save handler -- that comes from
// @tensorflow/tfjs-node, whose install step downloads a native binary from
// storage.googleapis.com, which this sandbox can't reach. So we use the
// portable tf.io.withSaveHandler hook instead and write the standard
// model.json + weights.bin files ourselves.)
await model.save(tf.io.withSaveHandler(async (artifacts) => {
  const weightsBinPath = path.join(MODEL_DIR, 'weights.bin');
  fs.writeFileSync(weightsBinPath, Buffer.from(artifacts.weightData));
  const modelJson = {
    modelTopology: artifacts.modelTopology,
    format: artifacts.format,
    generatedBy: artifacts.generatedBy,
    convertedBy: artifacts.convertedBy,
    weightsManifest: [{ paths: ['weights.bin'], weights: artifacts.weightSpecs }],
  };
  fs.writeFileSync(path.join(MODEL_DIR, 'model.json'), JSON.stringify(modelJson));
  return { modelArtifactsInfo: { dateSaved: new Date(), modelTopologyType: 'JSON' } };
}));
fs.writeFileSync(path.join(MODEL_DIR, 'normalization.json'), JSON.stringify({ mean, std, featureKeys: FEATURE_KEYS, classes: CLASSES }, null, 2));
fs.writeFileSync(path.join(MODEL_DIR, 'metrics.json'), JSON.stringify({
  overallAccuracy: overallAcc,
  confusionMatrix: confusion,
  perClass: report,
  epochsTrained: finalEpoch,
  bestValLoss,
  trainSamples: train.X.length,
  valSamples: val.X.length,
  testSamples: test.X.length,
}, null, 2));

console.log('\nSaved model + normalization stats + metrics to', MODEL_DIR);
