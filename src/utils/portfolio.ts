import type { MediaItem } from '../data/portfolio';

export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'blaze-portfolio-theme';

export function resolveInitialTheme(storedValue: string | null | undefined): ThemeMode {
  return storedValue === 'dark' ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}

export function hasMediaSource(item: Pick<MediaItem, 'src'>): boolean {
  return item.src.trim().length > 0;
}

export function shouldPlayClip(params: {
  isVisible: boolean;
  hasSource: boolean;
  prefersReducedMotion: boolean;
}): boolean {
  return params.hasSource && params.isVisible && !params.prefersReducedMotion;
}

export function getWrappedIndex(currentIndex: number, delta: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  const next = (currentIndex + delta) % length;
  return next < 0 ? next + length : next;
}

export function getGalleryKeyAction(
  key: string,
): 'close' | 'prev' | 'next' | null {
  if (key === 'Escape') return 'close';
  if (key === 'ArrowLeft') return 'prev';
  if (key === 'ArrowRight') return 'next';
  return null;
}

export function formatPlaceholderLabel(item: Pick<MediaItem, 'title' | 'kind' | 'tag'>): string {
  const kindLabel = item.kind === 'video' ? 'Clip' : 'Image';
  return `${item.title} — Missing ${kindLabel} (${item.tag})`;
}

export function getDiscordFallbackMessage(params: {
  handle: string;
  copied: boolean;
  attemptedOpen: boolean;
}): string {
  if (params.copied && params.attemptedOpen) {
    return `Opening Discord. Copied ${params.handle} to paste.`;
  }
  if (params.copied) {
    return `Copied ${params.handle} to clipboard.`;
  }
  if (params.attemptedOpen) {
    return `Opening Discord. Copy ${params.handle} manually.`;
  }
  return `Discord: ${params.handle}`;
}
