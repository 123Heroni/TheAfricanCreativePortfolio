import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { site, uiCopy } from '../content';
import { getEmbedUrl, getShowreelPlaybackQueue, type ShowreelQueueStep } from '../utils/programme';
import { CINEMA_EASE, ShutterReveal } from './Unveil';

type ShowreelSlotProps = {
  playSignal?: number;
};

type ShowreelMode = 'idle' | 'ident-autoplay' | 'resting' | 'playing';

export function ShowreelSlot({ playSignal = 0 }: ShowreelSlotProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const identAutoRef = useRef<HTMLVideoElement | null>(null);
  const playIdentRef = useRef<HTMLVideoElement | null>(null);
  const reelVideoRef = useRef<HTMLVideoElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [mode, setMode] = useState<ShowreelMode>('idle');
  const [playStep, setPlayStep] = useState<ShowreelQueueStep>('ident');
  const hasAutoplayedRef = useRef(false);

  const hasIdent = Boolean(site.studio?.ident?.src);
  const hasReel = Boolean(site.showreel?.src || site.showreel?.id);
  const embedUrl = getEmbedUrl(site.showreel);

  const startActivePlayback = () => {
    const queue = getShowreelPlaybackQueue(hasIdent, hasReel);
    setPlayStep(queue[0] ?? 'reel');
    setMode('playing');
  };

  // Play the studio ident silently ONCE the first time the visitor scrolls to #showreel
  useEffect(() => {
    if (!isInView || hasAutoplayedRef.current || mode === 'playing') return;
    hasAutoplayedRef.current = true;

    if (shouldReduceMotion || !hasIdent) {
      setMode('resting');
      return;
    }

    setMode('ident-autoplay');
  }, [hasIdent, isInView, mode, shouldReduceMotion]);

  // Ensure muted autoplay kicks in cleanly when ident-autoplay enters view
  useEffect(() => {
    if (mode !== 'ident-autoplay') return;
    const videoEl = identAutoRef.current;
    if (!videoEl) return;
    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.currentTime = 0;
    void videoEl.play().catch(() => {
      setMode('resting');
    });
  }, [mode]);

  // Start ident playback immediately when user triggers Play
  useEffect(() => {
    if (mode !== 'playing' || playStep !== 'ident') return;
    const videoEl = playIdentRef.current;
    if (!videoEl) return;
    videoEl.muted = false;
    videoEl.currentTime = 0;
    void videoEl.play().catch(() => {
      videoEl.muted = true;
      void videoEl.play().catch(() => {
        if (hasReel) setPlayStep('reel');
      });
    });
  }, [hasReel, mode, playStep]);

  // Start reel playback immediately when ident ends
  useEffect(() => {
    if (mode !== 'playing' || playStep !== 'reel' || embedUrl) return;
    const videoEl = reelVideoRef.current;
    if (!videoEl) return;
    videoEl.currentTime = 0;
    void videoEl.play().catch(() => {
      videoEl.muted = true;
      void videoEl.play().catch(() => {
        /* controls stay visible if browser requires a second tap */
      });
    });
  }, [embedUrl, mode, playStep]);

  // Trigger full ident -> reel sequence when clicking Hero CTA / spinning studio badge
  useEffect(() => {
    if (playSignal > 0) {
      hasAutoplayedRef.current = true;
      startActivePlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playSignal]);

  const handleIdentBeforeReelEnded = () => {
    if (hasReel) {
      setPlayStep('reel');
      return;
    }
    setMode('resting');
  };

  return (
    <section
      ref={sectionRef}
      id="showreel"
      aria-label="Showreel"
      className="jx-showreel-wrap"
    >
      <ShutterReveal className="jx-showreel-box">
        <div className="jx-showreel-stage" data-mode={mode} data-step={playStep}>
          {mode === 'ident-autoplay' && (
            <button
              type="button"
              className="jx-showreel-ident-btn"
              aria-label="Play showreel"
              onClick={startActivePlayback}
            >
              <video
                ref={identAutoRef}
                src={site.studio.ident.src}
                poster={site.studio.ident.posterSrc}
                autoPlay
                muted
                playsInline
                preload="auto"
                onEnded={() => setMode('resting')}
                onError={() => setMode('resting')}
                className="jx-showreel-poster__img jx-showreel-poster__img--contain"
              />
            </button>
          )}

        {(mode === 'idle' || mode === 'resting') && (
          <button
            type="button"
            className="jx-showreel-poster"
            aria-label="Play showreel"
            onClick={startActivePlayback}
          >
            <img
              src={site.studio.ident.posterSrc}
              alt={`${site.studio.name} finished studio logo`}
              width={1920}
              height={1080}
              className="jx-showreel-poster__img jx-showreel-poster__img--contain"
            />
            <span className="jx-showreel-poster__scrim jx-showreel-poster__scrim--logo">
              <motion.span
                className="jx-play-circle"
                aria-hidden="true"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: CINEMA_EASE }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#E8FF3A">
                  <path d="M7 4l13 8-13 8z" />
                </svg>
              </motion.span>
            </span>
          </button>
        )}

        {mode === 'playing' && (
          <div className="jx-video-active">
            <button
              type="button"
              className="jx-video-close"
              onClick={() => setMode('resting')}
            >
              {uiCopy.projectLabels.closePlayerLabel}
            </button>

            {playStep === 'ident' ? (
              <video
                key="studio-ident"
                ref={playIdentRef}
                src={site.studio.ident.src}
                poster={site.studio.ident.posterSrc}
                controls
                autoPlay
                playsInline
                preload="auto"
                onEnded={handleIdentBeforeReelEnded}
                onError={handleIdentBeforeReelEnded}
                className="jx-showreel-poster__img--contain"
              />
            ) : embedUrl ? (
              <iframe
                key="showreel-embed"
                src={embedUrl}
                title={`${site.name} showreel`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <video
                key="showreel-file"
                ref={reelVideoRef}
                src={site.showreel.src}
                poster={site.showreel.poster.src}
                controls
                autoPlay
                loop={Boolean(site.showreel.isFiller)}
                playsInline
                preload="metadata"
                className="jx-showreel-video"
              />
            )}
          </div>
        )}
        </div>
      </ShutterReveal>
    </section>
  );
}
