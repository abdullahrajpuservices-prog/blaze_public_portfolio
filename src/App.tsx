import { useCallback, useEffect, useRef, useState } from 'react';
import { CategoryCard } from './components/CategoryCard';
import { GalleryModal, type ActiveGallery } from './components/GalleryModal';
import {
  DISCORD_APP_URL,
  DISCORD_HANDLE,
  DISCORD_WEB_URL,
  PERSONAL_ART_COLLECTION,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
} from './data/portfolio';
import {
  getDiscordFallbackMessage,
  getNextTheme,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './utils/portfolio';

async function copyTextSafe(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall back to execCommand when Clipboard API is blocked by iframe permissions.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      return resolveInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'light';
    }
  });
  const [activeGallery, setActiveGallery] = useState<ActiveGallery | null>(null);
  const [discordStatus, setDiscordStatus] = useState<string>('');
  const [showManualCopy, setShowManualCopy] = useState(false);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const statusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  const showDiscordFeedback = useCallback((message: string, manualFallback: boolean) => {
    setDiscordStatus(message);
    setShowManualCopy(manualFallback);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    if (!manualFallback) {
      statusTimerRef.current = window.setTimeout(() => {
        setDiscordStatus('');
      }, 4500);
    }
  }, []);

  const handleDiscordClick = useCallback(async () => {
    const copied = await copyTextSafe(DISCORD_HANDLE);

    let attemptedOpen = false;
    try {
      const link = document.createElement('a');
      link.href = DISCORD_APP_URL;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      attemptedOpen = true;
    } catch {
      attemptedOpen = false;
    }

    showDiscordFeedback(
      getDiscordFallbackMessage({
        handle: DISCORD_HANDLE,
        copied,
        attemptedOpen,
      }),
      !copied,
    );
  }, [showDiscordFeedback]);

  const handleCopyDiscordLink = useCallback(async () => {
    const copied = await copyTextSafe(DISCORD_WEB_URL);
    showDiscordFeedback(
      copied ? 'Copied Discord web link.' : `Copy link manually: ${DISCORD_WEB_URL}`,
      !copied,
    );
  }, [showDiscordFeedback]);

  const handleOpenCategory = useCallback(
    (category: PortfolioCategory, triggerEl: HTMLButtonElement | null) => {
      lastTriggerRef.current = triggerEl;
      setActiveGallery({
        id: category.id,
        title: category.title,
        description: category.description,
        items: category.items,
      });
    },
    [],
  );

  const handleOpenArt = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    lastTriggerRef.current = event.currentTarget;
    setActiveGallery({
      id: PERSONAL_ART_COLLECTION.id,
      title: PERSONAL_ART_COLLECTION.title,
      description: PERSONAL_ART_COLLECTION.description,
      items: PERSONAL_ART_COLLECTION.items,
    });
  }, []);

  const handleCloseGallery = useCallback(() => {
    setActiveGallery(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.setTimeout(() => trigger.focus(), 0);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f8f7] text-[#141414] dark:bg-[#111111] dark:text-[#f0f0ee]">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 sm:px-8 sm:py-8">
        <header className="flex flex-col gap-3 border-b border-[#e2e2df] pb-4 dark:border-[#2b2b29]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-[#141414] sm:text-4xl dark:text-[#f0f0ee]">
                BLAZE
              </h1>
              <p className="text-base font-normal text-[#52524e] dark:text-[#a8a8a2]">
                Roblox Developer
              </p>
            </div>

            <button
              type="button"
              onClick={() => setTheme((current) => getNextTheme(current))}
              aria-label={`Switch to ${getNextTheme(theme)} mode`}
              className="card-surface shrink-0 whitespace-nowrap rounded-lg border border-[#d4d4cf] bg-white px-4 py-2 text-sm font-normal text-[#141414] hover:border-[#9b9b95] dark:border-[#3a3a37] dark:bg-[#181818] dark:text-[#f0f0ee] dark:hover:border-[#5e5e59]"
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-normal text-[#52524e] dark:text-[#a8a8a2]">
            <span>Discord:</span>
            <button
              type="button"
              onClick={handleDiscordClick}
              className="whitespace-nowrap font-semibold text-[#141414] underline decoration-[#b9b9b3] underline-offset-4 hover:decoration-[#141414] dark:text-[#f0f0ee] dark:decoration-[#52524e] dark:hover:decoration-[#f0f0ee]"
            >
              {DISCORD_HANDLE}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleCopyDiscordLink}
              className="whitespace-nowrap text-[#52524e] underline decoration-transparent underline-offset-4 hover:text-[#141414] hover:decoration-[#9b9b95] dark:text-[#a8a8a2] dark:hover:text-[#f0f0ee] dark:hover:decoration-[#6e6e68]"
            >
              Copy link
            </button>
            {discordStatus && (
              <>
                <span aria-hidden="true">·</span>
                <span role="status" aria-live="polite" className="text-[#141414] dark:text-[#f0f0ee]">
                  {discordStatus}
                </span>
              </>
            )}
          </div>

          {showManualCopy && (
            <div className="flex flex-wrap items-center gap-2 text-sm font-normal text-[#52524e] dark:text-[#a8a8a2]">
              <label htmlFor="discord-manual-copy">Select to copy:</label>
              <input
                id="discord-manual-copy"
                type="text"
                readOnly
                value={DISCORD_HANDLE}
                onFocus={(event) => event.currentTarget.select()}
                className="w-40 rounded-lg border border-[#d4d4cf] bg-white px-3 py-1 text-sm text-[#141414] dark:border-[#3a3a37] dark:bg-[#181818] dark:text-[#f0f0ee]"
              />
            </div>
          )}
        </header>

        <main aria-label="Portfolio categories">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onOpen={handleOpenCategory}
              />
            ))}
          </div>
        </main>

        <footer className="flex items-center justify-end border-t border-[#e2e2df] pt-4 text-sm font-normal text-[#5a5a56] dark:border-[#2b2b29] dark:text-[#a8a8a2]">
          <button
            type="button"
            onClick={handleOpenArt}
            className="whitespace-nowrap text-[#141414] underline decoration-[#b9b9b3] underline-offset-4 hover:decoration-[#141414] dark:text-[#f0f0ee] dark:decoration-[#52524e] dark:hover:decoration-[#f0f0ee]"
          >
            Art pieces ({PERSONAL_ART_COLLECTION.items.length})
          </button>
        </footer>
      </div>

      {activeGallery && (
        <GalleryModal gallery={activeGallery} onClose={handleCloseGallery} />
      )}
    </div>
  );
}
