import type { Film, MediaImage, Project } from '../content';

const NUMBER_WORDS = [
  'Zero',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
];

export function formatProjectCount(count: number): string {
  const word = NUMBER_WORDS[count] ?? String(count);
  return count === 1 ? `${word} project` : `${word} projects`;
}

export function getPublishedProjects(allProjects: Project[]): Project[] {
  return allProjects.filter((project) => project.published);
}

export function getProjectBySlug(
  allProjects: Project[],
  slug: string | undefined,
): Project | undefined {
  if (!slug) return undefined;
  return getPublishedProjects(allProjects).find((project) => project.slug === slug);
}

export function getNextProject(
  allProjects: Project[],
  currentSlug: string,
): Project | undefined {
  const published = getPublishedProjects(allProjects);
  if (published.length === 0) return undefined;
  const idx = published.findIndex((project) => project.slug === currentSlug);
  if (idx === -1) return published[0];
  return published[(idx + 1) % published.length];
}

export function getProjectLeadImage(project: Project): MediaImage | null {
  return project.lead ?? project.film?.poster ?? null;
}

export function hasProjectMedia(project: Project): boolean {
  return Boolean(
    project.lead ||
      project.film ||
      project.gallery.length > 0 ||
      project.clips.length > 0,
  );
}

export function formatFocalPosition(focal?: { x: number; y: number }): string {
  if (!focal) return '50% 50%';
  const x = Math.max(0, Math.min(1, focal.x)) * 100;
  const y = Math.max(0, Math.min(1, focal.y)) * 100;
  return `${x}% ${y}%`;
}

export function getEmbedUrl(film: Film): string | null {
  if (film.provider === 'youtube' && film.id) {
    return `https://www.youtube.com/embed/${encodeURIComponent(film.id)}?autoplay=1&rel=0&playsinline=1`;
  }
  if (film.provider === 'vimeo' && film.id) {
    return `https://player.vimeo.com/video/${encodeURIComponent(film.id)}?autoplay=1`;
  }
  return null;
}

export function getExternalWatchUrl(film: Film): string | null {
  if (film.provider === 'youtube' && film.id) {
    return `https://youtu.be/${encodeURIComponent(film.id)}`;
  }
  if (film.provider === 'vimeo' && film.id) {
    return `https://vimeo.com/${encodeURIComponent(film.id)}`;
  }
  return null;
}

export function formatProjectMetaLine(project: Pick<Project, 'role' | 'client' | 'title' | 'year'>): string {
  const showClient =
    Boolean(project.client) &&
    project.client.toLowerCase() !== project.title.toLowerCase();
  return showClient
    ? `${project.role} · ${project.client} · ${project.year}`
    : `${project.role} · ${project.year}`;
}

/**
 * Splits a multi-word title into a balanced top line and a bottom line with a highlighted trailing accent word
 * for the project detail page hero display heading.
 */
export function splitTitleAccent(title: string): {
  line1: string;
  line2Prefix: string;
  accent: string;
} {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return { line1: title, line2Prefix: '', accent: '' };
  }
  if (words.length === 2) {
    return { line1: words[0], line2Prefix: '', accent: words[1] };
  }
  const splitIdx = Math.ceil(words.length / 2);
  const line1 = words.slice(0, splitIdx).join(' ');
  const rest = words.slice(splitIdx);
  const accent = rest[rest.length - 1];
  const line2Prefix = rest.slice(0, -1).join(' ');
  return { line1, line2Prefix, accent };
}

/**
 * Slices a two-part heading (prefix + trailing accent word) across total typed character count,
 * reserving the space separator between prefix and accent cleanly.
 */
export function sliceTypedHeadline(
  prefix: string,
  accent: string,
  charCount: number,
): {
  typedPrefix: string;
  hasSpace: boolean;
  typedAccent: string;
  totalLength: number;
  isComplete: boolean;
} {
  const cleanPrefix = prefix.trim();
  const cleanAccent = accent.trim();
  const separatorLen = cleanPrefix.length > 0 && cleanAccent.length > 0 ? 1 : 0;
  const totalLength = cleanPrefix.length + separatorLen + cleanAccent.length;
  const clamped = Math.max(0, Math.min(charCount, totalLength));

  const typedPrefix = cleanPrefix.slice(0, Math.min(clamped, cleanPrefix.length));
  const afterPrefix = clamped - cleanPrefix.length;
  const hasSpace = separatorLen === 1 && afterPrefix >= 1;
  const accentChars = Math.max(0, afterPrefix - separatorLen);
  const typedAccent = cleanAccent.slice(0, accentChars);

  return {
    typedPrefix,
    hasSpace,
    typedAccent,
    totalLength,
    isComplete: clamped >= totalLength,
  };
}

/**
 * Computes viewport-clamped fixed coordinates for the floating polaroid hover card
 * so it sits gracefully beside the pointer without clipping off screen edges.
 */
export function computeHoverCardPosition(
  pointerX: number,
  pointerY: number,
  viewportWidth: number,
  viewportHeight: number,
  cardWidth = 268,
  cardHeight = 272,
  margin = 16,
  gap = 24,
): { x: number; y: number } {
  const fitsRight = pointerX + gap + cardWidth <= viewportWidth - margin;
  const preferredX = fitsRight ? pointerX + gap : pointerX - cardWidth - gap;
  const maxX = Math.max(margin, viewportWidth - cardWidth - margin);
  const x = Math.max(margin, Math.min(preferredX, maxX));

  const preferredY = pointerY - Math.round(cardHeight * 0.52);
  const maxY = Math.max(margin, viewportHeight - cardHeight - margin);
  const y = Math.max(margin, Math.min(preferredY, maxY));

  return { x, y };
}

export type FrameLoadStage = 'waiting' | 'slow' | 'reveal' | 'done';

export const SLOW_COUNTDOWN_THRESHOLD_MS = 450;
export const SHUTTER_WIPE_DURATION_MS = 900;
export const SHUTTER_SWAP_DELAY_MS = 340;
export const DEMO_LOAD_BASE_MS = 2700;
export const DEMO_LOAD_STAGGER_MS = 500;

export function getDemoLoadDurationMs(index: number): number {
  return DEMO_LOAD_BASE_MS + Math.max(0, index) * DEMO_LOAD_STAGGER_MS;
}

export function resolveInitialFrameStage({
  isFiller,
  isDemoMode,
  reducedMotion,
  alreadyComplete,
}: {
  isFiller: boolean;
  isDemoMode: boolean;
  reducedMotion: boolean;
  alreadyComplete: boolean;
}): FrameLoadStage {
  if (reducedMotion) {
    return alreadyComplete && !isFiller && !isDemoMode ? 'done' : 'waiting';
  }
  if (!isDemoMode && !isFiller && alreadyComplete) {
    return 'reveal';
  }
  return 'waiting';
}

export function nextStageOnSlowTimeout(
  current: FrameLoadStage,
  reducedMotion: boolean,
): FrameLoadStage {
  if (reducedMotion) return current;
  return current === 'waiting' ? 'slow' : current;
}

export function nextStageOnMediaReady(
  current: FrameLoadStage,
  reducedMotion: boolean,
): FrameLoadStage {
  if (reducedMotion) return 'done';
  return current === 'waiting' || current === 'slow' ? 'reveal' : current;
}

export function getCountdownBeat(elapsedSinceSlowMs: number): 3 | 2 | 1 {
  const beats: readonly (3 | 2 | 1)[] = [3, 2, 1];
  const step = Math.floor(Math.max(0, elapsedSinceSlowMs) / 1000) % 3;
  return beats[step];
}

export function isPreviewLoadingQueryActive(
  search: string,
  hash: string,
): boolean {
  const checkParams = (rawQuery: string) => {
    const params = new URLSearchParams(rawQuery);
    const val = params.get('previewLoading');
    return val === '1' || val === 'true';
  };

  if (search && checkParams(search.startsWith('?') ? search.slice(1) : search)) {
    return true;
  }
  const hashQueryIdx = hash.indexOf('?');
  if (hashQueryIdx !== -1 && checkParams(hash.slice(hashQueryIdx + 1))) {
    return true;
  }
  return false;
}

export function getMediaSrcSet(media?: MediaImage | null): string | undefined {
  if (!media) return undefined;
  const parts: string[] = [];
  if (media.src800) parts.push(`${media.src800} 800w`);
  if (media.src1600) parts.push(`${media.src1600} 1600w`);
  return parts.length > 0 ? parts.join(', ') : undefined;
}

export type ShowreelQueueStep = 'ident' | 'reel';

export function getShowreelPlaybackQueue(
  hasIdentVideo: boolean,
  hasReel: boolean,
): ShowreelQueueStep[] {
  const queue: ShowreelQueueStep[] = [];
  if (hasReel) queue.push('reel');
  if (hasIdentVideo) queue.push('ident');
  return queue;
}

export function toggleTouchServiceNumber(
  currentOpen: string | null,
  tappedNumber: string,
): string | null {
  return currentOpen === tappedNumber ? null : tappedNumber;
}

export function getTapPeekLabel(isOpen: boolean): 'tap to close' | 'tap to peek' {
  return isOpen ? 'tap to close' : 'tap to peek';
}

