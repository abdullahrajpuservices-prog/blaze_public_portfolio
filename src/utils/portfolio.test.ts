import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPlaceholderLabel,
  getDiscordFallbackMessage,
  getGalleryKeyAction,
  getNextTheme,
  getWrappedIndex,
  hasMediaSource,
  resolveInitialTheme,
  shouldPlayClip,
} from './portfolio';
import { PERSONAL_ART_COLLECTION, PORTFOLIO_CATEGORIES } from '../data/portfolio';

test('portfolio exposes exactly 4 cards in the requested order', () => {
  assert.equal(PORTFOLIO_CATEGORIES.length, 4);
  assert.deepEqual(
    PORTFOLIO_CATEGORIES.map((category) => category.title),
    ['3D Modeling', 'UI Design', 'Scripting', 'Builds'],
  );
});

test('all 17 uploaded images are uniquely mapped to their categories', () => {
  const counts = Object.fromEntries(
    PORTFOLIO_CATEGORIES.map((category) => [category.id, category.items.length]),
  );
  assert.deepEqual(counts, {
    '3d-modeling': 8,
    'ui-design': 2,
    scripting: 4,
    builds: 3,
  });

  const allSources = PORTFOLIO_CATEGORIES.flatMap((category) =>
    category.items.map((item) => item.src),
  );
  assert.equal(allSources.length, 17);
  assert.equal(new Set(allSources).size, 17);
  assert.ok(allSources.every((src) => src.startsWith('/assets/aistudio/')));
  assert.ok(
    allSources.includes('/assets/aistudio/Screenshot_2026-12-26_144257_bc110ea4.png'),
  );
  assert.ok(
    !allSources.includes('/assets/aistudio/Screenshot_2026-12-30_123953_6b892d12.png'),
  );
});

test('personal art collection holds 3 attached pieces made for fun', () => {
  assert.equal(PERSONAL_ART_COLLECTION.items.length, 3);
  const artSources = PERSONAL_ART_COLLECTION.items.map((item) => item.src);
  assert.equal(new Set(artSources).size, 3);
  assert.ok(artSources.every((src) => src.startsWith('/assets/aistudio/')));
});

test('theme defaults to light and toggles cleanly', () => {
  assert.equal(resolveInitialTheme(null), 'light');
  assert.equal(resolveInitialTheme(undefined), 'light');
  assert.equal(resolveInitialTheme('invalid'), 'light');
  assert.equal(resolveInitialTheme('dark'), 'dark');
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});

test('hasMediaSource detects empty vs populated paths', () => {
  assert.equal(hasMediaSource({ src: '' }), false);
  assert.equal(hasMediaSource({ src: '   ' }), false);
  assert.equal(hasMediaSource({ src: '/media/builds/map-01.png' }), true);
});

test('shouldPlayClip plays only when visible, sourced, and motion allowed', () => {
  assert.equal(
    shouldPlayClip({ isVisible: true, hasSource: true, prefersReducedMotion: false }),
    true,
  );
  assert.equal(
    shouldPlayClip({ isVisible: false, hasSource: true, prefersReducedMotion: false }),
    false,
  );
  assert.equal(
    shouldPlayClip({ isVisible: true, hasSource: false, prefersReducedMotion: false }),
    false,
  );
  assert.equal(
    shouldPlayClip({ isVisible: true, hasSource: true, prefersReducedMotion: true }),
    false,
  );
});

test('getWrappedIndex handles forward, backward, and empty arrays', () => {
  assert.equal(getWrappedIndex(0, 1, 3), 1);
  assert.equal(getWrappedIndex(2, 1, 3), 0);
  assert.equal(getWrappedIndex(0, -1, 3), 2);
  assert.equal(getWrappedIndex(1, -1, 3), 0);
  assert.equal(getWrappedIndex(0, 1, 0), 0);
});

test('getGalleryKeyAction maps Escape and arrow keys', () => {
  assert.equal(getGalleryKeyAction('Escape'), 'close');
  assert.equal(getGalleryKeyAction('ArrowLeft'), 'prev');
  assert.equal(getGalleryKeyAction('ArrowRight'), 'next');
  assert.equal(getGalleryKeyAction('Enter'), null);
});

test('formatPlaceholderLabel describes missing media clearly', () => {
  assert.equal(
    formatPlaceholderLabel({ title: 'Map 01', kind: 'image', tag: 'Builds' }),
    'Map 01 — Missing Image (Builds)',
  );
  assert.equal(
    formatPlaceholderLabel({ title: 'HUD Demo', kind: 'video', tag: 'UI Design' }),
    'HUD Demo — Missing Clip (UI Design)',
  );
});

test('getDiscordFallbackMessage explains copy and open outcomes', () => {
  assert.equal(
    getDiscordFallbackMessage({ handle: '@its_blaze7', copied: true, attemptedOpen: true }),
    'Opening Discord. Copied @its_blaze7 to paste.',
  );
  assert.equal(
    getDiscordFallbackMessage({ handle: '@its_blaze7', copied: true, attemptedOpen: false }),
    'Copied @its_blaze7 to clipboard.',
  );
  assert.equal(
    getDiscordFallbackMessage({ handle: '@its_blaze7', copied: false, attemptedOpen: true }),
    'Opening Discord. Copy @its_blaze7 manually.',
  );
});
