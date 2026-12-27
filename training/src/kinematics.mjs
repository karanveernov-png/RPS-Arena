/**
 * Parametric 21-point MediaPipe-style hand landmark generator used to build
 * a synthetic training dataset for the new neural gesture classifier.
 *
 * This is the same forward-kinematics approach already validated during the
 * vision-arena-pro-v2 accuracy work (see that project's gesture-test suite):
 * a hand is modeled as finger chains hinging around a knuckle axis, which
 * lets us sweep curl amount, finger spread, and full 3D orientation
 * (yaw/pitch/roll) continuously and exactly, rather than guessing at
 * plausible landmark coordinates by hand.
 *
 * Honesty note: this models the hand's real joint geometry under rotation,
 * scale, and sensor-style noise -- it does not simulate MediaPipe's own
 * neural detector failure modes (occlusion, motion blur, bad lighting).
 */

function sub(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: (a.z || 0) - (b.z || 0) }; }
function add(a, b) { return { x: a.x + b.x, y: a.y + b.y, z: (a.z || 0) + (b.z || 0) }; }
function scaleV(a, s) { return { x: a.x * s, y: a.y * s, z: (a.z || 0) * s }; }
function dot(a, b) { return a.x * b.x + a.y * b.y + (a.z || 0) * (b.z || 0); }
function mag(a) { return Math.sqrt(dot(a, a)); }
function normalize(a) {
  const m = mag(a);
  if (m < 1e-9) return { x: 0, y: 0, z: 0 };
  return { x: a.x / m, y: a.y / m, z: a.z / m };
}

function rotateAroundAxis(v, axis, angleRad) {
  const k = normalize(axis);
  const cosA = Math.cos(angleRad), sinA = Math.sin(angleRad);
  const kDotV = dot(k, v);
  const kCrossV = {
    x: k.y * v.z - k.z * v.y,
    y: k.z * v.x - k.x * v.z,
    z: k.x * v.y - k.y * v.x,
  };
  return {
    x: v.x * cosA + kCrossV.x * sinA + k.x * kDotV * (1 - cosA),
    y: v.y * cosA + kCrossV.y * sinA + k.y * kDotV * (1 - cosA),
    z: v.z * cosA + kCrossV.z * sinA + k.z * kDotV * (1 - cosA),
  };
}

function buildChain(anchor, extendDir, hingeAxis, boneLengths, curl, maxBendDeg = 100) {
  const maxBend = (maxBendDeg * Math.PI) / 180;
  const bend = curl * maxBend;
  let dir = normalize(extendDir);
  let pos = anchor;
  const points = [pos];
  for (const len of boneLengths) {
    dir = rotateAroundAxis(dir, hingeAxis, bend);
    pos = add(pos, scaleV(dir, len));
    points.push(pos);
  }
  return points;
}

const WRIST = { x: 0.50, y: 1.00, z: 0 };
const INDEX_MCP = { x: 0.40, y: 0.65, z: 0 };
const MIDDLE_MCP = { x: 0.48, y: 0.63, z: 0 };
const RING_MCP = { x: 0.56, y: 0.64, z: 0 };
const PINKY_MCP = { x: 0.63, y: 0.67, z: 0 };
const THUMB_CMC = { x: 0.40, y: 0.85, z: 0 };

const HINGE_AXIS = normalize(sub(PINKY_MCP, INDEX_MCP));
const THUMB_HINGE_AXIS = normalize({ x: 0, y: 0, z: 1 });

function leanDirFn(lean) {
  return { x: Math.sin(lean), y: -Math.cos(lean), z: 0 };
}

/**
 * curls: { index, middle, ring, pinky, thumb } each 0 (straight) .. 1 (fully curled)
 * spreads: { index, middle, ring, pinky } extra x-lean in radians
 * Each finger also gets its own small random bone-length variation so hands
 * aren't all identical proportions (anatomical diversity).
 */
export function assembleHand(curls, spreads = {}, boneScale = {}) {
  const bs = (name, lens) => lens.map((l) => l * (boneScale[name] || 1));
  const index = buildChain(INDEX_MCP, leanDirFn(spreads.index || 0), HINGE_AXIS, bs('index', [0.11, 0.07, 0.06]), curls.index);
  const middle = buildChain(MIDDLE_MCP, leanDirFn(spreads.middle || 0), HINGE_AXIS, bs('middle', [0.12, 0.08, 0.07]), curls.middle);
  const ring = buildChain(RING_MCP, leanDirFn(spreads.ring || 0), HINGE_AXIS, bs('ring', [0.11, 0.075, 0.065]), curls.ring);
  const pinky = buildChain(PINKY_MCP, leanDirFn(spreads.pinky || 0), HINGE_AXIS, bs('pinky', [0.09, 0.06, 0.05]), curls.pinky);
  const thumb = buildChain(THUMB_CMC, normalize({ x: -0.6, y: -0.55, z: 0.1 }), THUMB_HINGE_AXIS, bs('thumb', [0.085, 0.065, 0.055]), curls.thumb, 85);

  return [
    WRIST,
    thumb[0], thumb[1], thumb[2], thumb[3],
    index[0], index[1], index[2], index[3],
    middle[0], middle[1], middle[2], middle[3],
    ring[0], ring[1], ring[2], ring[3],
    pinky[0], pinky[1], pinky[2], pinky[3],
  ];
}

export function rotateHand(landmarks, { yawDeg = 0, pitchDeg = 0, rollDeg = 0 } = {}) {
  const wrist = landmarks[0];
  const yaw = (yawDeg * Math.PI) / 180;
  const pitch = (pitchDeg * Math.PI) / 180;
  const roll = (rollDeg * Math.PI) / 180;
  return landmarks.map((p) => {
    let v = sub(p, wrist);
    v = rotateAroundAxis(v, { x: 0, y: 1, z: 0 }, yaw);
    v = rotateAroundAxis(v, { x: 1, y: 0, z: 0 }, pitch);
    v = rotateAroundAxis(v, { x: 0, y: 0, z: 1 }, roll);
    return add(wrist, v);
  });
}

export function rescaleHand(landmarks, scale = 1, center = { x: 0.5, y: 0.5 }) {
  const wrist = landmarks[0];
  return landmarks.map((p) => ({
    x: center.x + (p.x - wrist.x) * scale,
    y: center.y + (p.y - wrist.y) * scale,
    z: (p.z || 0) * scale,
  }));
}

export function jitterHand(landmarks, amount = 0.006, rng = Math.random) {
  return landmarks.map((p) => ({
    x: p.x + (rng() - 0.5) * amount,
    y: p.y + (rng() - 0.5) * amount,
    z: (p.z || 0) + (rng() - 0.5) * amount,
  }));
}
