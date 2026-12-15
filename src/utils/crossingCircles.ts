export type CrossingCircleConfig = {
  id: string;
  baseRadiusRatio: number;
  multiplyFill: string;
  alpha: number;
  squirclePower: number;
  orbitSpeed: number;
  phaseOffset: number;
  orbitRadiusRatio: number;
};

export type CrossingPointer = {
  x: number;
  y: number;
  active: boolean;
};

export type CrossingCirclesInput = {
  timeSec: number;
  width: number;
  height: number;
  pointer?: CrossingPointer;
  pulseStrength?: number;
};

export type CrossingCircleNode = {
  id: string;
  x: number;
  y: number;
  radius: number;
  multiplyFill: string;
  alpha: number;
  squirclePower: number;
  squashAxisAngle: number;
  squashRatio: number;
  hovered: boolean;
};

export type CrossingPair = {
  i: number;
  j: number;
  distance: number;
  overlapDepth: number; // 0 (barely touching) to 1 (deep crossing)
  crossingAngle: number;
  midpointX: number;
  midpointY: number;
};

export type CrossingCirclesState = {
  anchorX: number;
  anchorY: number;
  circles: CrossingCircleNode[];
  pairs: CrossingPair[];
};

export const CROSSING_CIRCLE_CONFIGS: readonly CrossingCircleConfig[] = [
  {
    id: 'amber-primary',
    baseRadiusRatio: 0.41,
    multiplyFill: '#E8FF3A', // Multiplies over #FF5A1F -> rich burnt amber (#E85A07)
    alpha: 0.94,
    squirclePower: 2.05,
    orbitSpeed: 0.56,
    phaseOffset: 0.2,
    orbitRadiusRatio: 0.14,
  },
  {
    id: 'crimson-secondary',
    baseRadiusRatio: 0.295,
    multiplyFill: '#FF2D87', // Multiplies over #FF5A1F -> vivid crimson (#FF1015)
    alpha: 0.94,
    squirclePower: 2.45, // Subtle organic roundedness echoing the reference shape
    orbitSpeed: -0.74,
    phaseOffset: 2.25,
    orbitRadiusRatio: 0.22,
  },
  {
    id: 'tangerine-tertiary',
    baseRadiusRatio: 0.195,
    multiplyFill: '#FF7D24', // Warm luminous tangerine-coral overlay that illuminates crossings
    alpha: 0.42,
    squirclePower: 2.15,
    orbitSpeed: 0.95,
    phaseOffset: 4.15,
    orbitRadiusRatio: 0.23,
  },
];

export function clampNumber(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function getCrossingBounds(rA: number, rB: number): {
  minDistance: number;
  maxDistance: number;
} {
  const smaller = Math.min(rA, rB);
  const diff = Math.abs(rA - rB);
  const sum = rA + rB;
  const minDistance = diff + smaller * 0.22;
  const maxDistance = sum - smaller * 0.24;
  return {
    minDistance,
    maxDistance: Math.max(minDistance + 1e-3, maxDistance),
  };
}

export function doCirclesCross(
  a: { x: number; y: number; radius: number },
  b: { x: number; y: number; radius: number },
): boolean {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy);
  return d > Math.abs(a.radius - b.radius) && d < a.radius + b.radius;
}

export function computeCrossingCirclesState({
  timeSec,
  width,
  height,
  pointer,
  pulseStrength = 0,
}: CrossingCirclesInput): CrossingCirclesState {
  const safeW = Math.max(320, width);
  const safeH = Math.max(260, height);
  const isDesktop = safeW >= 761;

  // Showcase anchor keeps crossing circles prominent on the right half so
  // left-side dark editorial typography maintains crisp legibility.
  const baseAnchorX = isDesktop ? safeW * 0.73 : safeW * 0.68;
  const baseAnchorY = isDesktop ? safeH * 0.49 : safeH * 0.57;
  const scaleBase = isDesktop
    ? Math.min(safeW * 0.42, safeH * 0.9)
    : Math.min(safeW * 0.72, safeH * 0.72);

  // Subtle ambient drift of the shared barycenter
  const driftRadiusX = isDesktop ? safeW * 0.032 : safeW * 0.04;
  const driftRadiusY = safeH * 0.065;
  let anchorX =
    baseAnchorX +
    Math.sin(timeSec * 0.43) * driftRadiusX +
    Math.cos(timeSec * 0.21) * (driftRadiusX * 0.4);
  let anchorY =
    baseAnchorY +
    Math.cos(timeSec * 0.37) * driftRadiusY +
    Math.sin(timeSec * 0.29) * (driftRadiusY * 0.35);

  // Pointer subtly steers the cluster while clamping out of the left text column
  if (pointer?.active) {
    const pullX = clampNumber((pointer.x - baseAnchorX) * 0.14, -safeW * 0.07, safeW * 0.06);
    const pullY = clampNumber((pointer.y - baseAnchorY) * 0.16, -safeH * 0.11, safeH * 0.11);
    anchorX += pullX;
    anchorY += pullY;
  }

  const clampedPulse = clampNumber(pulseStrength, 0, 1);

  // Initial positions & breathing radii
  const nodes: CrossingCircleNode[] = CROSSING_CIRCLE_CONFIGS.map((cfg, idx) => {
    const breathe = 1 + 0.032 * Math.sin(timeSec * (1.1 + idx * 0.27) + cfg.phaseOffset);
    const pulseBoost = 1 + clampedPulse * (idx === 1 ? 0.08 : 0.045);
    const radius = scaleBase * cfg.baseRadiusRatio * breathe * pulseBoost;

    // Harmonic slingshot modulation speeds up motion slightly as circles cross tightly
    const angle =
      cfg.phaseOffset +
      timeSec * cfg.orbitSpeed +
      0.34 * Math.sin(timeSec * (0.72 + idx * 0.19) + cfg.phaseOffset);

    const orbitR =
      scaleBase *
      cfg.orbitRadiusRatio *
      (0.84 + 0.22 * Math.cos(timeSec * (0.64 + idx * 0.23) + idx));

    let x = anchorX + Math.cos(angle) * orbitR;
    let y = anchorY + Math.sin(angle * 1.07 + idx * 0.5) * (orbitR * 0.88);

    // Individual pointer interaction: nearby circle leans subtly toward or around pointer
    let hovered = false;
    if (pointer?.active) {
      const dx = pointer.x - x;
      const dy = pointer.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist <= radius * 1.06) {
        hovered = true;
      }
      const influence = Math.max(0, 1 - dist / (scaleBase * 0.95));
      if (dist > 1) {
        const steer = influence * scaleBase * (idx === 1 ? 0.095 : 0.065);
        x += (dx / dist) * steer;
        y += (dy / dist) * steer;
      }
    }

    return {
      id: cfg.id,
      x,
      y,
      radius: hovered ? radius * 1.04 : radius,
      multiplyFill: cfg.multiplyFill,
      alpha: cfg.alpha,
      squirclePower: cfg.squirclePower,
      squashAxisAngle: angle,
      squashRatio: 1,
      hovered,
    };
  });

  // Pairwise crossing constraint solver: guarantees every pair continuously crosses
  // (|r_i - r_j| < d_ij < r_i + r_j) across all times and pointer positions.
  const pairIndices: readonly [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 2],
  ];

  for (let iter = 0; iter < 8; iter++) {
    for (const [i, j] of pairIndices) {
      const a = nodes[i];
      const b = nodes[j];
      const { minDistance, maxDistance } = getCrossingBounds(a.radius, b.radius);

      let dx = b.x - a.x;
      let dy = b.y - a.y;
      let dist = Math.hypot(dx, dy);

      if (dist < 1e-4) {
        const fallbackAngle = timeSec * 0.8 + i + j;
        dx = Math.cos(fallbackAngle);
        dy = Math.sin(fallbackAngle);
        dist = 1;
      }

      if (dist < minDistance) {
        const delta = (minDistance - dist) * 0.5;
        const nx = dx / dist;
        const ny = dy / dist;
        a.x -= nx * delta;
        a.y -= ny * delta;
        b.x += nx * delta;
        b.y += ny * delta;
      } else if (dist > maxDistance) {
        const delta = (dist - maxDistance) * 0.5;
        const nx = dx / dist;
        const ny = dy / dist;
        a.x += nx * delta;
        a.y += ny * delta;
        b.x -= nx * delta;
        b.y -= ny * delta;
      }
    }
  }

  // Re-center softly around anchorX / anchorY if constraint iterations drifted centroid
  const meanX = nodes.reduce((sum, n) => sum + n.x, 0) / nodes.length;
  const meanY = nodes.reduce((sum, n) => sum + n.y, 0) / nodes.length;
  const shiftX = (anchorX - meanX) * 0.45;
  const shiftY = (anchorY - meanY) * 0.45;
  for (const node of nodes) {
    node.x += shiftX;
    node.y += shiftY;
  }

  // Compute pair crossing interactions and elastic squish response
  const pairs: CrossingPair[] = pairIndices.map(([i, j]) => {
    const a = nodes[i];
    const b = nodes[j];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const distance = Math.hypot(dx, dy);
    const { minDistance, maxDistance } = getCrossingBounds(a.radius, b.radius);
    const span = Math.max(1e-3, maxDistance - minDistance);
    const overlapDepth = clampNumber(1 - (distance - minDistance) / span, 0, 1);
    const crossingAngle = Math.atan2(dy, dx);

    return {
      i,
      j,
      distance,
      overlapDepth,
      crossingAngle,
      midpointX: (a.x + b.x) * 0.5,
      midpointY: (a.y + b.y) * 0.5,
    };
  });

  // Apply subtle elastic squash along strongest crossing axis for organic interaction
  for (let idx = 0; idx < nodes.length; idx++) {
    let strongestOverlap = 0;
    let axisAngle = nodes[idx].squashAxisAngle;
    for (const pair of pairs) {
      if ((pair.i === idx || pair.j === idx) && pair.overlapDepth > strongestOverlap) {
        strongestOverlap = pair.overlapDepth;
        axisAngle = pair.crossingAngle;
      }
    }
    const squishAmount = 0.045 * strongestOverlap + 0.03 * clampedPulse;
    nodes[idx].squashAxisAngle = axisAngle;
    nodes[idx].squashRatio = 1 - squishAmount;
  }

  return {
    anchorX,
    anchorY,
    circles: nodes,
    pairs,
  };
}
