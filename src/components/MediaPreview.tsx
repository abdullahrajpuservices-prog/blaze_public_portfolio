import { useEffect, useRef, useState } from 'react';
import type { MediaItem } from '../data/portfolio';
import { formatPlaceholderLabel, hasMediaSource, shouldPlayClip } from '../utils/portfolio';

interface MediaPreviewProps {
  item: MediaItem;
}

export function MediaPreview({ item }: MediaPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const usableSource = hasMediaSource(item) && !failed;

  useEffect(() => {
    setFailed(false);
  }, [item.src]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (item.kind !== 'video' || !usableSource) {
      return;
    }
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsVisible(Boolean(entry && entry.isIntersecting && entry.intersectionRatio >= 0.25));
      },
      { threshold: [0, 0.25, 0.5] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [item.kind, usableSource]);

  useEffect(() => {
    if (item.kind !== 'video') {
      return;
    }
    const video = videoRef.current;
    if (!video) {
      return;
    }
    const playAllowed = shouldPlayClip({
      isVisible,
      hasSource: usableSource,
      prefersReducedMotion,
    });

    if (playAllowed) {
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          // Autoplay may be blocked by browser policy; poster remains visible.
        });
      }
    } else {
      video.pause();
    }
  }, [isVisible, item.kind, prefersReducedMotion, usableSource]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden rounded-lg border border-[#e2e2df] bg-[#f1f1ef] dark:border-[#2b2b29] dark:bg-[#1f1f1e]"
    >
      {!usableSource ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center"
          role="img"
          aria-label={formatPlaceholderLabel(item)}
        >
          <span className="text-sm font-semibold text-[#2a2a28] dark:text-[#e6e6e3]">
            {item.title}
          </span>
          <span className="text-xs font-normal text-[#5a5a56] dark:text-[#a8a8a2]">
            {item.kind === 'video' ? 'Clip' : 'Image'} placeholder · {item.tag}
          </span>
          <span className="max-w-full truncate text-xs font-normal text-[#6f6f6a] dark:text-[#8f8f89]">
            {item.expectedPath}
          </span>
        </div>
      ) : item.kind === 'video' ? (
        <video
          ref={videoRef}
          src={item.src}
          poster={item.poster || undefined}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={item.alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full bg-white object-contain dark:bg-[#1a1a19]"
        />
      )}
    </div>
  );
}
