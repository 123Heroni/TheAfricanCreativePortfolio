import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCrossingCirclesState,
  doCirclesCross,
  getCrossingBounds,
} from './crossingCircles';

test('getCrossingBounds guarantees non-empty intersection band for distinct radii', () => {
  const { minDistance, maxDistance } = getCrossingBounds(200, 140);
  assert.ok(minDistance > Math.abs(200 - 140));
  assert.ok(maxDistance < 200 + 140);
  assert.ok(minDistance < maxDistance);
});

test('crossing circles are always moving across continuous timestamps', () => {
  const samples = [0, 0.25, 0.75, 1.5, 3.2, 7.8, 15.4].map((t) =>
    computeCrossingCirclesState({
      timeSec: t,
      width: 1440,
      height: 540,
    }),
  );

  for (let s = 1; s < samples.length; s++) {
    const prev = samples[s - 1];
    const curr = samples[s];
    const totalDisplacement = curr.circles.reduce((acc, c, idx) => {
      const p = prev.circles[idx];
      return acc + Math.hypot(c.x - p.x, c.y - p.y);
    }, 0);
    assert.ok(
      totalDisplacement > 0.5,
      `Expected circles to keep moving between sample ${s - 1} and ${s}, got delta=${totalDisplacement}`,
    );
  }
});

test('every pair of circles is always crossing each other across full cycle and pointer interactions', () => {
  const timestamps = Array.from({ length: 60 }, (_, idx) => idx * 0.4);
  const pointers = [
    undefined,
    { x: 1050, y: 260, active: true },
    { x: 200, y: 120, active: true },
    { x: 1380, y: 490, active: true },
  ];

  for (const viewport of [
    { width: 1440, height: 540 },
    { width: 390, height: 520 },
  ]) {
    for (const pointer of pointers) {
      for (const timeSec of timestamps) {
        const state = computeCrossingCirclesState({
          timeSec,
          width: viewport.width,
          height: viewport.height,
          pointer,
          pulseStrength: pointer ? 0.6 : 0,
        });

        assert.equal(state.circles.length, 3);
        assert.equal(state.pairs.length, 3);

        for (const pair of state.pairs) {
          const a = state.circles[pair.i];
          const b = state.circles[pair.j];
          assert.equal(
            doCirclesCross(a, b),
            true,
            `Expected circles ${pair.i} & ${pair.j} to cross at t=${timeSec} (${viewport.width}x${viewport.height})`,
          );
          assert.ok(pair.overlapDepth >= 0 && pair.overlapDepth <= 1);
        }
      }
    }
  }
});

test('pointer hover activates hovered state and shifts cluster smoothly', () => {
  const rest = computeCrossingCirclesState({
    timeSec: 1.2,
    width: 1440,
    height: 540,
  });

  const targetCircle = rest.circles[1];
  const hovered = computeCrossingCirclesState({
    timeSec: 1.2,
    width: 1440,
    height: 540,
    pointer: { x: targetCircle.x, y: targetCircle.y, active: true },
  });

  assert.equal(hovered.circles[1].hovered, true);
  assert.notEqual(hovered.anchorX, rest.anchorX);
});
