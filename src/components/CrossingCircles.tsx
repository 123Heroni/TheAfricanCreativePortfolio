import { useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  computeCrossingCirclesState,
  type CrossingCircleNode,
} from '../utils/crossingCircles';

type CrossingCirclesProps = {
  sectionRef: RefObject<HTMLElement | null>;
};

type PulseRipple = {
  x: number;
  y: number;
  startedAtMs: number;
};

function traceSuperCircle(
  ctx: CanvasRenderingContext2D,
  node: CrossingCircleNode,
  extraSquircle = 0,
) {
  const steps = 72;
  const p = Math.max(1.85, node.squirclePower + extraSquircle);
  const rx = node.radius * node.squashRatio;
  const ry = node.radius / node.squashRatio;
  const cosA = Math.cos(node.squashAxisAngle);
  const sinA = Math.sin(node.squashAxisAngle);

  ctx.beginPath();
  for (let s = 0; s <= steps; s++) {
    const theta = (s / steps) * Math.PI * 2;
    const ct = Math.cos(theta);
    const st = Math.sin(theta);
    const denom = Math.pow(
      Math.pow(Math.abs(ct), p) + Math.pow(Math.abs(st), p),
      1 / p,
    );
    const lx = (rx * ct) / denom;
    const ly = (ry * st) / denom;
    const px = node.x + lx * cosA - ly * sinA;
    const py = node.y + lx * sinA + ly * cosA;
    if (s === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
}

export function CrossingCircles({ sectionRef }: CrossingCirclesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = sectionRef.current;
    if (!canvas || !host) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = host.clientWidth || 1440;
    let height = host.clientHeight || 540;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = host.clientWidth || 1440;
      height = host.clientHeight || 540;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const targetPointer = { x: width * 0.72, y: height * 0.5, active: false };
    const smoothPointer = { x: width * 0.72, y: height * 0.5, active: false };
    const ripples: PulseRipple[] = [];
    let pulseStrength = 0;

    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetPointer.x = event.clientX - rect.left;
      targetPointer.y = event.clientY - rect.top;
      targetPointer.active = true;
      smoothPointer.active = true;
    };

    const onPointerLeave = () => {
      targetPointer.active = false;
    };

    const onPointerDown = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      targetPointer.x = px;
      targetPointer.y = py;
      targetPointer.active = true;
      smoothPointer.active = true;
      pulseStrength = 1;
      ripples.push({ x: px, y: py, startedAtMs: performance.now() });
      if (ripples.length > 4) {
        ripples.shift();
      }
    };

    host.addEventListener('pointermove', onPointerMove);
    host.addEventListener('pointerleave', onPointerLeave);
    host.addEventListener('pointerdown', onPointerDown);

    let rafId = 0;
    let lastNow = performance.now();
    let elapsedSec = 0.85; // Start in an expressive crossing pose

    const drawFrame = (nowMs: number) => {
      const dt = Math.min(0.05, Math.max(0, (nowMs - lastNow) / 1000));
      lastNow = nowMs;

      if (!shouldReduceMotion) {
        elapsedSec += dt * (1 + pulseStrength * 0.48);
      }

      // Smooth pointer spring & pulse decay
      smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.12;
      smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.12;
      if (!targetPointer.active) {
        smoothPointer.active = false;
      }
      pulseStrength *= Math.pow(0.08, dt);
      if (pulseStrength < 0.005) pulseStrength = 0;

      const state = computeCrossingCirclesState({
        timeSec: elapsedSec,
        width,
        height,
        pointer: smoothPointer.active ? smoothPointer : undefined,
        pulseStrength,
      });

      const isMobile = width < 761;
      const alphaScale = isMobile ? 0.82 : 1;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Signal Orange ground (#FF5A1F) so multiply blending matches reference palette
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#FF5A1F';
      ctx.fillRect(0, 0, width, height);

      // 1. Multiplicative Crossing Circles Layer (Primary Burnt Amber & Vivid Crimson)
      for (const circle of state.circles) {
        const hoverSquircle = circle.hovered ? 0.18 : 0;
        ctx.save();
        if (circle.id === 'tangerine-tertiary') {
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = circle.alpha * alphaScale;
        } else {
          ctx.globalCompositeOperation = 'multiply';
          ctx.globalAlpha = circle.alpha * alphaScale;
        }
        ctx.fillStyle = circle.multiplyFill;
        traceSuperCircle(ctx, circle, hoverSquircle);
        ctx.fill();
        ctx.restore();
      }

      // 2. Interactive Cross-Section Lens Layer (exact geometric intersection A ∩ B)
      // Deepens subtly in proportion to crossing overlap depth without fuzzy hotspots.
      ctx.globalCompositeOperation = 'source-over';
      for (const pair of state.pairs) {
        const a = state.circles[pair.i];
        const b = state.circles[pair.j];

        ctx.save();
        traceSuperCircle(ctx, a, a.hovered ? 0.18 : 0);
        ctx.clip();

        traceSuperCircle(ctx, b, b.hovered ? 0.18 : 0);
        ctx.clip();

        ctx.fillStyle = `rgba(148, 12, 6, ${(0.06 + 0.14 * pair.overlapDepth) * alphaScale})`;
        ctx.fillRect(0, 0, width, height);

        ctx.restore();
      }

      // 3. Subtle Click/Tap Kinetic Ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const ripple = ripples[r];
        const ageSec = Math.max(0, (nowMs - ripple.startedAtMs) / 1000);
        if (ageSec > 0.95) {
          ripples.splice(r, 1);
          continue;
        }
        const progress = Math.min(1, ageSec / 0.95);
        const radius = Math.max(1, 18 + progress * Math.min(width, height) * 0.42);
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = `rgba(255, 224, 150, ${(1 - progress) * 0.34})`;
        ctx.lineWidth = Math.max(0.5, 2 * (1 - progress * 0.5));
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (!shouldReduceMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (shouldReduceMotion) {
      drawFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      host.removeEventListener('pointerdown', onPointerDown);
    };
  }, [sectionRef, shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="crossing-circles-canvas"
      className="jx-contact__canvas"
    />
  );
}
