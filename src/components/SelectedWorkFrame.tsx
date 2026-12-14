import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import type { Project } from '../content';
import {
  SHUTTER_SWAP_DELAY_MS,
  SHUTTER_WIPE_DURATION_MS,
  SLOW_COUNTDOWN_THRESHOLD_MS,
  formatFocalPosition,
  getCountdownBeat,
  getDemoLoadDurationMs,
  getMediaSrcSet,
  getProjectLeadImage,
  nextStageOnMediaReady,
  nextStageOnSlowTimeout,
  type FrameLoadStage,
} from '../utils/programme';
import { CINEMA_EASE } from './Unveil';

type SelectedWorkFrameProps = {
  project: Project;
  index: number;
  previewLoading?: boolean;
};

export function SelectedWorkFrame({
  project,
  index,
  previewLoading = false,
}: SelectedWorkFrameProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const isInView = useInView(containerRef, { once: true, amount: 0.14 });
  const leadImage = getProjectLeadImage(project);
  const isFillerFrame = !leadImage || Boolean(leadImage.isFiller);
  const useDemoTiming = previewLoading || isFillerFrame;

  const [stage, setStage] = useState<FrameLoadStage>('waiting');
  const [countdownBeat, setCountdownBeat] = useState<3 | 2 | 1>(3);
  const [shutterClearedCountdown, setShutterClearedCountdown] = useState(false);
  const hasActivatedRef = useRef(false);
  const isRevealedRef = useRef(false);

  const triggerReveal = useCallback(() => {
    if (isRevealedRef.current) return;
    isRevealedRef.current = true;
    setStage((current) => nextStageOnMediaReady(current, shouldReduceMotion));
  }, [shouldReduceMotion]);

  // Reset cleanly if previewLoading query flag or project changes
  useEffect(() => {
    hasActivatedRef.current = false;
    isRevealedRef.current = false;
    setStage('waiting');
    setCountdownBeat(3);
    setShutterClearedCountdown(false);
  }, [previewLoading, project.slug]);

  // Start the 0.45s slow-connection countdown threshold once the frame enters view,
  // and handle either already-loaded real photos or demo-timed staggered reveals.
  useEffect(() => {
    if (!isInView || hasActivatedRef.current) return;
    hasActivatedRef.current = true;

    if (!useDemoTiming && imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      triggerReveal();
      return;
    }

    const slowTimer = window.setTimeout(() => {
      if (!isRevealedRef.current) {
        setStage((current) => nextStageOnSlowTimeout(current, shouldReduceMotion));
      }
    }, SLOW_COUNTDOWN_THRESHOLD_MS);

    let demoTimer: number | undefined;
    if (useDemoTiming) {
      const duration = shouldReduceMotion
        ? 250 + index * 120
        : getDemoLoadDurationMs(index);
      demoTimer = window.setTimeout(() => {
        triggerReveal();
      }, duration);
    }

    return () => {
      window.clearTimeout(slowTimer);
      if (demoTimer !== undefined) {
        window.clearTimeout(demoTimer);
      }
    };
  }, [
    index,
    isInView,
    previewLoading,
    project.slug,
    shouldReduceMotion,
    triggerReveal,
    useDemoTiming,
  ]);

  // Cycle the cinema film-leader 3, 2, 1 beat every second while in 'slow'
  useEffect(() => {
    if (stage !== 'slow' || shouldReduceMotion) return;
    const startedAt = Date.now();
    setCountdownBeat(3);

    const interval = window.setInterval(() => {
      setCountdownBeat(getCountdownBeat(Date.now() - startedAt));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [stage, shouldReduceMotion]);

  // Manage the 0.9s colored shutter wipe: hide countdown at midpoint behind the panel,
  // then mark 'done' cleanly when the panel clears the frame.
  useEffect(() => {
    if (stage !== 'reveal') return;
    if (shouldReduceMotion) {
      setShutterClearedCountdown(true);
      setStage('done');
      return;
    }

    setShutterClearedCountdown(false);
    const swapTimer = window.setTimeout(() => {
      setShutterClearedCountdown(true);
    }, SHUTTER_SWAP_DELAY_MS);

    const doneTimer = window.setTimeout(() => {
      setStage('done');
    }, SHUTTER_WIPE_DURATION_MS);

    return () => {
      window.clearTimeout(swapTimer);
      window.clearTimeout(doneTimer);
    };
  }, [shouldReduceMotion, stage]);

  const handleImageLoad = () => {
    if (!useDemoTiming) {
      triggerReveal();
    }
  };

  const handleImageError = () => {
    if (!useDemoTiming) {
      triggerReveal();
    }
  };

  const srcSet = getMediaSrcSet(leadImage);
  const showPhoto =
    stage === 'done' || (stage === 'reveal' && shutterClearedCountdown);
  const showLeader =
    !shouldReduceMotion &&
    (stage === 'slow' || (stage === 'reveal' && !shutterClearedCountdown));
  const showPlaceholder = isFillerFrame && showPhoto;

  return (
    <div
      ref={containerRef}
      className="frame jx-work-frame"
      data-stage={stage}
      data-demo={useDemoTiming ? 'true' : 'false'}
      style={{ background: project.palette.bg }}
    >
      {/* Layer 1: Instant tiny ~1 KB blurred preview */}
      {leadImage?.blurSrc && !showPhoto && (
        <img
          src={leadImage.blurSrc}
          alt=""
          aria-hidden="true"
          className="jx-work-frame__blur"
        />
      )}

      {/* Layer 2: Real photo (hidden until downloaded & shutter swaps) */}
      {leadImage && (
        <img
          ref={imgRef}
          src={leadImage.src}
          srcSet={srcSet}
          sizes={srcSet ? '(max-width: 760px) 92vw, 560px' : undefined}
          alt={leadImage.alt}
          width={leadImage.width}
          height={leadImage.height}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : undefined}
          decoding="async"
          onLoad={handleImageLoad}
          onError={handleImageError}
          className={`proj__still jx-work-frame__still${
            showPhoto ? ' is-ready' : ''
          }`}
          style={{
            objectPosition: formatFocalPosition(leadImage.focal),
            opacity: showPhoto ? 1 : 0,
          }}
        />
      )}

      {/* Placeholder chip + outlined number only while a project has no real photo */}
      {showPlaceholder && (
        <>
          <span aria-hidden="true" className="jx-work-frame__outline-num">
            {project.number}
          </span>
          <span className="proj__slot-chip jx-work-frame__slot-chip">
            {project.slotLabel}
          </span>
        </>
      )}

      {/* Layer 3: Old cinema film-leader countdown when loading > 0.45s */}
      {showLeader && (
        <div className="jx-leader" aria-hidden="true">
          <div className="jx-leader__badge">
            <span
              className="jx-leader__dot"
              style={{ background: project.palette.bg }}
            />
            <span>LOADING {project.number}</span>
          </div>

          <div className="jx-leader__stage">
            <motion.div
              className="jx-leader__rotor"
              animate={{ rotate: 360 }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <span
                className="jx-leader__sweep"
                style={{
                  background: `conic-gradient(from 282deg, transparent 0deg, ${project.palette.bg} 78deg, transparent 79deg)`,
                }}
              />
              <span
                className="jx-leader__hand"
                style={{ background: project.palette.bg }}
              />
            </motion.div>

            <svg
              viewBox="0 0 160 160"
              className="jx-leader__reticle"
              focusable="false"
            >
              <circle
                cx="80"
                cy="80"
                r="72"
                fill="none"
                stroke="rgba(246, 241, 231, 0.9)"
                strokeWidth="2.5"
              />
              <circle
                cx="80"
                cy="80"
                r="54"
                fill="none"
                stroke="rgba(246, 241, 231, 0.42)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <line
                x1="80"
                y1="4"
                x2="80"
                y2="156"
                stroke="rgba(246, 241, 231, 0.55)"
                strokeWidth="1.25"
              />
              <line
                x1="4"
                y1="80"
                x2="156"
                y2="80"
                stroke="rgba(246, 241, 231, 0.55)"
                strokeWidth="1.25"
              />
            </svg>

            <span className="jx-leader__num">{countdownBeat}</span>
          </div>
        </div>
      )}

      {/* Layer 4: Project-color 0.9s camera shutter wipe */}
      {!shouldReduceMotion && stage === 'reveal' && (
        <motion.div
          aria-hidden="true"
          className="jx-frame-shutter"
          style={{ background: project.palette.bg }}
          initial={{ x: '-102%' }}
          animate={{ x: ['-102%', '0%', '0%', '102%'] }}
          transition={{
            duration: SHUTTER_WIPE_DURATION_MS / 1000,
            times: [0, 0.34, 0.48, 1],
            ease: CINEMA_EASE,
          }}
        />
      )}
    </div>
  );
}
