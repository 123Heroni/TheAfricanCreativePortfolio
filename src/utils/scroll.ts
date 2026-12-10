const SCROLL_STORAGE_KEY = 'ja_home_scroll_y';

export function saveHomeScrollPosition(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(SCROLL_STORAGE_KEY, String(window.scrollY));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function consumeHomeScrollPosition(): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    if (raw === null) return null;
    sessionStorage.removeItem(SCROLL_STORAGE_KEY);
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

export function clearSavedHomeScroll(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(SCROLL_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function updateDocumentMeta(title: string, description: string): void {
  if (typeof document === 'undefined') return;
  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', description);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', title);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', description);
  }
}
