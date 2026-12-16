import { useState } from 'react';
import type { Film, ProjectPalette } from '../content';
import { uiCopy } from '../content';
import {
  formatFocalPosition,
  getEmbedUrl,
  getExternalWatchUrl,
} from '../utils/programme';

type FilmPlayerProps = {
  film: Film;
  title: string;
  palette?: ProjectPalette;
  slotLabel?: string;
  priority?: boolean;
};

export function FilmPlayer({
  film,
  title,
  palette,
  slotLabel,
  priority = false,
}: FilmPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const embedUrl = getEmbedUrl(film);
  const watchUrl = getExternalWatchUrl(film);
  const isVertical = film.poster.height > film.poster.width;

  if (playing) {
    return (
      <div className="jx-proj-player-btn" style={{ background: '#000000' }}>
        <div className="jx-video-active">
          <div className="jx-video-controls">
            {watchUrl && (
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="jx-video-external"
              >
                {uiCopy.projectLabels.watchOnYouTube} ↗
              </a>
            )}
            <button
              type="button"
              className="jx-video-close"
              onClick={() => setPlaying(false)}
            >
              {uiCopy.projectLabels.closePlayerLabel}
            </button>
          </div>
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <video
              src={film.src}
              poster={film.poster.src}
              controls
              autoPlay
              loop={Boolean(film.isFiller)}
              playsInline
              preload="metadata"
              style={
                isVertical
                  ? { objectFit: 'contain', backgroundColor: '#000000' }
                  : undefined
              }
            >
              {film.captionsSrc && (
                <track kind="captions" src={film.captionsSrc} default />
              )}
            </video>
          )}
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="jx-proj-player-btn play"
      aria-label={`${uiCopy.projectLabels.playFilmPrefix} ${title}`}
      style={{ background: palette?.bg ?? '#FF5A1F' }}
      onClick={() => setPlaying(true)}
    >
      <img
        src={film.poster.src}
        alt={film.poster.alt}
        width={film.poster.width}
        height={film.poster.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition: formatFocalPosition(film.poster.focal) }}
      />
      <span className="jx-proj-player-overlay">
        <span className="jx-proj-play-circle pulse">
          <svg
            width="42"
            height="42"
            viewBox="0 0 24 24"
            fill="#E8FF3A"
            aria-hidden="true"
          >
            <path d="M7 4l13 8-13 8z" />
          </svg>
        </span>
        {(slotLabel || film.isFiller) && (
          <span className="jx-slot-pill">
            [ {slotLabel ?? 'Film slot: filler preview'} ]
          </span>
        )}
      </span>
    </button>
  );
}
