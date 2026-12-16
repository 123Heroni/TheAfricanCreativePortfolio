import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { site, uiCopy } from '../content';
import {
  formatFocalPosition,
  getEmbedUrl,
  getShowreelPlaybackQueue,
  type ShowreelQueueStep,
} from '../utils/programme';
import { CINEMA_EASE, ShutterReveal } from './Unveil';

type ShowreelSlotProps = {
  playSignal?: number;
};

type ShowreelMode = 'resting' | 'playing';

export function ShowreelSlot({ playSignal = 0 }: ShowreelSlotProps) {
  const playIdentRef = useRef<HTMLVideoElement | null>(null);
  const reelVideoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [mode, setMode] = useState<ShowreelMode>('resting');
  const [playStep, setPlayStep] = useState<ShowreelQueueStep>('reel');

  const hasIdent = Boolean(site.studio?.ident?.src);
  const hasReel = Boolean(site.showreel?.src || site.showreel?.id);
  const embedUrl = getEmbedUrl(site.showreel);

  const startActivePlayback = () => {
    const queue = getShowreelPlaybackQueue(hasIdent, hasReel);
    setPlayStep(queue[0] ?? 'reel');
    setMode('playing');
  };

  // Start reel footage immediately when playback opens on 'reel'
  useEffect(() => {
    if (mode !== 'playing' || playStep !== 'reel' || embedUrl) return;
    const videoEl = reelVideoRef.current;
    if (!videoEl) return;
    videoEl.currentTime = 0;
    void videoEl.play().catch(() => {
      videoEl.muted = true;
      void videoEl.play().catch(() => {
        /* controls remain visible if browser requires a second tap */
      });
    });
  }, [embedUrl, mode, playStep]);

  // Play studio ident AFTER the reel footage ends
  useEffect(() => {
    if (mode !== 'playing' || playStep !== 'ident') return;
    const videoEl = playIdentRef.current;
    if (!videoEl) return;
    videoEl.muted = false;
    videoEl.currentTime = 0;
    void videoEl.play().catch(() => {
      videoEl.muted = true;
      void videoEl.play().catch(() => {
        setMode('resting');
      });
    });
  }, [mode, playStep]);

  // Trigger reel -> studio ident sequence when clicking Hero CTA / spinning studio badge
  useEffect(() => {
    if (playSignal > 0) {
      startActivePlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playSignal]);

  const handleReelEnded = () => {
    if (hasIdent && !shouldReduceMotion) {
      setPlayStep('ident');
      return;
    }
    setMode('resting');
  };

  return (
    <section
      id="showreel"
      aria-label="Showreel"
      className="jx-showreel-wrap"
    >
      <ShutterReveal className="jx-showreel-box">
        <div className="jx-showreel-stage" data-mode={mode} data-step={playStep}>
          {mode === 'resting' && (
            <button
              type="button"
              className="jx-showreel-poster"
              aria-label="Play showreel"
              onClick={startActivePlayback}
            >
              <img
                src={site.showreel.poster.src}
                alt={site.showreel.poster.alt}
                width={site.showreel.poster.width}
                height={site.showreel.poster.height}
                className="jx-showreel-poster__img"
                style={{
                  objectPosition: formatFocalPosition(site.showreel.poster.focal),
                }}
              />
              <span className="jx-showreel-poster__scrim">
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
              <div className="jx-video-controls">
                <button
                  type="button"
                  className="jx-video-close"
                  onClick={() => setMode('resting')}
                >
                  {uiCopy.projectLabels.closePlayerLabel}
                </button>
              </div>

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
                  onEnded={() => setMode('resting')}
                  onError={() => setMode('resting')}
                  className="jx-showreel-poster__img--contain"
                />
              ) : embedUrl ? (
                <iframe
                  key="showreel-embed"
                  src={embedUrl}
                  title={`${site.name} showreel`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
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
                  playsInline
                  preload="metadata"
                  onEnded={handleReelEnded}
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
