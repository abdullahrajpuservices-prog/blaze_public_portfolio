import { useEffect, useRef, useState } from 'react';
import type { MediaItem } from '../data/portfolio';
import {
  formatPlaceholderLabel,
  getGalleryKeyAction,
  getWrappedIndex,
  hasMediaSource,
} from '../utils/portfolio';

export interface ActiveGallery {
  id: string;
  title: string;
  description: string;
  items: MediaItem[];
}

interface GalleryModalProps {
  gallery: ActiveGallery;
  onClose: () => void;
}

function GalleryMediaFrame({ item }: { item: MediaItem }) {
  const [failed, setFailed] = useState(false);
  const usableSource = hasMediaSource(item) && !failed;

  useEffect(() => {
    setFailed(false);
  }, [item.src]);

  if (!usableSource) {
    return (
      <div
        className="mx-auto flex aspect-video max-h-[48vh] w-full max-w-3xl flex-col items-center justify-center gap-2 rounded-lg border border-[#e2e2df] bg-[#f1f1ef] px-6 text-center dark:border-[#2b2b29] dark:bg-[#1f1f1e]"
        role="img"
        aria-label={formatPlaceholderLabel(item)}
      >
        <span className="text-base font-semibold text-[#1f1f1d] dark:text-[#ecece9]">
          {item.title}
        </span>
        <span className="text-sm font-normal text-[#52524e] dark:text-[#a8a8a2]">
          No file found · {item.kind === 'video' ? 'Clip' : 'Image'} ({item.tag})
        </span>
        <span className="max-w-full break-all text-xs font-normal text-[#6f6f6a] dark:text-[#8f8f89]">
          {item.expectedPath}
        </span>
      </div>
    );
  }

  if (item.kind === 'video') {
    return (
      <div className="flex w-full items-center justify-center rounded-lg border border-[#e2e2df] bg-[#141414] dark:border-[#2b2b29]">
        <video
          key={item.id}
          src={item.src}
          poster={item.poster || undefined}
          controls
          playsInline
          preload="none"
          aria-label={item.alt}
          onError={() => setFailed(true)}
          className="max-h-[54vh] w-auto max-w-full rounded-lg object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex w-full items-center justify-center rounded-lg border border-[#e2e2df] bg-[#f1f1ef] dark:border-[#2b2b29] dark:bg-[#1f1f1e]">
      <img
        key={item.id}
        src={item.src}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="max-h-[54vh] w-auto max-w-full rounded-lg object-contain"
      />
    </div>
  );
}

function ThumbnailSlot({
  item,
  index,
  isSelected,
  onSelect,
}: {
  item: MediaItem;
  index: number;
  isSelected: boolean;
  onSelect: (index: number) => void;
}) {
  const [failed, setFailed] = useState(false);
  const usableSource = hasMediaSource(item) && !failed;

  useEffect(() => {
    setFailed(false);
  }, [item.src]);

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`View ${item.title}`}
      aria-current={isSelected ? 'true' : undefined}
      className={`card-surface flex w-full flex-col gap-2 rounded-lg border p-2 text-left ${
        isSelected
          ? 'border-[#141414] bg-[#f1f1ef] dark:border-[#f0f0ee] dark:bg-[#232322]'
          : 'border-[#e2e2df] bg-white hover:border-[#b9b9b3] dark:border-[#2b2b29] dark:bg-[#181818] dark:hover:border-[#4a4a46]'
      }`}
    >
      <div className="flex aspect-video max-h-24 w-full items-center justify-center overflow-hidden rounded-lg bg-[#f1f1ef] dark:bg-[#1f1f1e]">
        {!usableSource ? (
          <span className="px-2 text-center text-xs font-normal text-[#5a5a56] dark:text-[#a8a8a2]">
            {item.kind === 'video' ? 'Clip' : 'Image'} {index + 1}
          </span>
        ) : item.kind === 'video' ? (
          item.poster ? (
            <img
              src={item.poster}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="px-2 text-center text-xs font-normal text-[#5a5a56] dark:text-[#a8a8a2]">
              Clip {index + 1}
            </span>
          )
        ) : (
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-contain"
          />
        )}
      </div>
      <span className="truncate text-xs font-normal text-[#2a2a28] dark:text-[#e6e6e3]">
        {item.title}
      </span>
    </button>
  );
}

export function GalleryModal({ gallery, onClose }: GalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const items = gallery.items;
  const currentItem = items[activeIndex] ?? null;

  useEffect(() => {
    setActiveIndex(0);
  }, [gallery.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const action = getGalleryKeyAction(event.key);
      if (action === 'close') {
        event.preventDefault();
        onClose();
        return;
      }
      if (action === 'prev' && items.length > 1) {
        event.preventDefault();
        setActiveIndex((current) => getWrappedIndex(current, -1, items.length));
        return;
      }
      if (action === 'next' && items.length > 1) {
        event.preventDefault();
        setActiveIndex((current) => getWrappedIndex(current, 1, items.length));
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], video[controls], [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [items.length, onClose]);

  return (
    <div
      className="gallery-fade fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/60 p-4 sm:p-6 dark:bg-black/75"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-modal-title"
        className="flex max-h-[92vh] w-full max-w-4xl flex-col gap-4 overflow-y-auto rounded-lg border border-[#e2e2df] bg-[#f8f8f7] p-4 sm:p-6 dark:border-[#2b2b29] dark:bg-[#141414]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#e2e2df] pb-3 dark:border-[#2b2b29]">
          <div className="min-w-0">
            <h2
              id="gallery-modal-title"
              className="text-xl font-semibold tracking-tight text-[#141414] dark:text-[#f0f0ee]"
            >
              {gallery.title}
            </h2>
            <p className="mt-1 text-sm font-normal text-[#52524e] dark:text-[#a8a8a2]">
              {gallery.description}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="card-surface shrink-0 whitespace-nowrap rounded-lg border border-[#d4d4cf] bg-white px-4 py-2 text-sm font-semibold text-[#141414] hover:border-[#9b9b95] dark:border-[#3a3a37] dark:bg-[#1e1e1d] dark:text-[#f0f0ee] dark:hover:border-[#5e5e59]"
          >
            Close
          </button>
        </div>

        {currentItem ? (
          <div className="flex flex-col gap-4">
            <GalleryMediaFrame item={currentItem} />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#141414] dark:text-[#f0f0ee]">
                  {currentItem.title}
                </p>
                <p className="text-xs font-normal tabular-nums text-[#5a5a56] dark:text-[#a8a8a2]">
                  {activeIndex + 1} of {items.length} · {currentItem.tag}
                </p>
              </div>

              {items.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((current) => getWrappedIndex(current, -1, items.length))
                    }
                    className="card-surface whitespace-nowrap rounded-lg border border-[#d4d4cf] bg-white px-4 py-2 text-sm font-normal text-[#141414] hover:border-[#9b9b95] dark:border-[#3a3a37] dark:bg-[#1e1e1d] dark:text-[#f0f0ee] dark:hover:border-[#5e5e59]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((current) => getWrappedIndex(current, 1, items.length))
                    }
                    className="card-surface whitespace-nowrap rounded-lg border border-[#d4d4cf] bg-white px-4 py-2 text-sm font-normal text-[#141414] hover:border-[#9b9b95] dark:border-[#3a3a37] dark:bg-[#1e1e1d] dark:text-[#f0f0ee] dark:hover:border-[#5e5e59]"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            {items.length > 1 && (
              <div
                className={`grid gap-2.5 border-t border-[#e2e2df] pt-3 dark:border-[#2b2b29] ${
                  items.length === 2
                    ? 'grid-cols-2'
                    : items.length === 3
                      ? 'grid-cols-3'
                      : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                {items.map((item, index) => (
                  <ThumbnailSlot
                    key={item.id}
                    item={item}
                    index={index}
                    isSelected={index === activeIndex}
                    onSelect={setActiveIndex}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-lg border border-[#e2e2df] bg-[#f1f1ef] p-8 text-center text-sm font-normal text-[#52524e] dark:border-[#2b2b29] dark:bg-[#1f1f1e] dark:text-[#a8a8a2]">
            No media files added for {gallery.title} yet.
          </div>
        )}
      </div>
    </div>
  );
}
