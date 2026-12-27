/**
 * Canonical rotation-invariant hand feature extractor for the RPS neural
 * classifier. This EXACT file is used both to generate/label the training
 * data (Node) and, copied verbatim, to run inference in the browser -- so
 * there is no train/serve skew between what the model learned and what it
 * sees at runtime.
 *
 * All 20 features are built from 3D Euclidean distances and angles-between-
 * vectors, which are mathematically invariant to how the hand is rotated in
 * space (yaw/pitch/roll) given accurate 3D landmark input -- validated with
 * synthetic rotation sweeps in this project's own test suite (see
 * validateRobustness.mjs). Every feature is also normalized by palm width or
 * expressed as a ratio, so hand size and distance-from-camera don't matter
 * either.
 */

export const FEATURE_KEYS = [
  'index_reach', 'index_pip', 'index_dip',
  'middle_reach', 'middle_pip', 'middle_dip',
  'ring_reach', 'ring_pip', 'ring_dip',
  'pinky_reach', 'pinky_pip', 'pinky_dip',
  'thumb_reach', 'thumb_ip', 'thumb_cmc',
  'gap_indexMiddle', 'gap_middleRing', 'gap_ringPinky', 'gap_thumbIndex',
  'spreadAvg',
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
  const d = v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
  const m1 = Math.hypot(v1.x, v1.y, v1.z);
  const m2 = Math.hypot(v2.x, v2.y, v2.z);
  if (m1 === 0 || m2 === 0) return 0;
  const cosAngle = Math.max(-1, Math.min(1, d / (m1 * m2)));
  return Math.acos(cosAngle) / Math.PI; // 0 = fully bent, 1 = fully straight
}

const FINGERS = [
  { name: 'index', tip: 8, mcp: 5, pip: 6, dip: 7 },
  { name: 'middle', tip: 12, mcp: 9, pip: 10, dip: 11 },
  { name: 'ring', tip: 16, mcp: 13, pip: 14, dip: 15 },
  { name: 'pinky', tip: 20, mcp: 17, pip: 18, dip: 19 },
];

/** Returns a plain object keyed by FEATURE_KEYS, and also `.vector` (same order, as a plain array). */
export function computeFeatures(landmarks, aspect = 1.333) {
  const wrist = landmarks[0];
  const palmWidth = Math.max(dist(landmarks[5], landmarks[17], aspect), 0.01);
  const out = {};

  for (const f of FINGERS) {
    const tipToWrist = dist(landmarks[f.tip], wrist, aspect);
    const mcpToWrist = Math.max(dist(landmarks[f.mcp], wrist, aspect), 0.02);
    out[`${f.name}_reach`] = tipToWrist / mcpToWrist;
    out[`${f.name}_pip`] = angleExtension(landmarks[f.mcp], landmarks[f.pip], landmarks[f.dip], aspect);
    out[`${f.name}_dip`] = angleExtension(landmarks[f.pip], landmarks[f.dip], landmarks[f.tip], aspect);
  }

  out.thumb_reach = dist(landmarks[4], landmarks[1], aspect) / Math.max(dist(landmarks[5], landmarks[1], aspect), 0.01);
  out.thumb_ip = angleExtension(landmarks[2], landmarks[3], landmarks[4], aspect);
  out.thumb_cmc = angleExtension(wrist, landmarks[1], landmarks[2], aspect);

  out.gap_indexMiddle = dist(landmarks[8], landmarks[12], aspect) / palmWidth;
  out.gap_middleRing = dist(landmarks[12], landmarks[16], aspect) / palmWidth;
  out.gap_ringPinky = dist(landmarks[16], landmarks[20], aspect) / palmWidth;
  out.gap_thumbIndex = dist(landmarks[4], landmarks[8], aspect) / palmWidth;
  out.spreadAvg = (out.gap_indexMiddle + out.gap_middleRing + out.gap_ringPinky) / 3;

  const vector = FEATURE_KEYS.map((k) => {
    const v = out[k];
    return Number.isFinite(v) ? v : 0;
  });

  return { ...out, vector };
}
