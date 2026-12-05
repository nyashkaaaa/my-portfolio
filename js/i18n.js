// I18nService (FR-02, NFR-07, NFR-08, report 3.6).
// Chooses the language, loads the JSON dictionary once, replaces every [data-i18n] text and
// every attribute listed in [data-i18n-attr], sets <html lang>, the title and the description,
// saves the choice, adds ?lang= to internal links and marks the active language buttons.

import { SettingsStore } from './settings.js';

// To add a language: add its code here, add i18n/<code>.json, add "lang.<code>.*" keys to every file.
export const LANGUAGES = ['kk', 'ru', 'en', 'fr'];
export const DEFAULT_LANG = 'en';

const cache = new Map();
let current = null;
let statusTimer = 0;

function isSupported(code) {
  return LANGUAGES.includes(code);
}

function dictionaryUrl(code) {
  return new URL(`../i18n/${code}.json`, import.meta.url);
}

async function loadDictionary(code) {
  if (cache.has(code)) return cache.get(code);
  const response = await fetch(dictionaryUrl(code), { credentials: 'same-origin' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  cache.set(code, data);
  return data;
}

function format(text, vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/**
 * Translate a key. Returns null when the key is unknown, so callers can keep the
 * English fallback text that is already in the HTML.
 */
export function t(key, vars) {
  const dict = cache.get(current);
  const fallback = cache.get(DEFAULT_LANG);
  const text = (dict && dict[key]) ?? (fallback && fallback[key]);
  return typeof text === 'string' ? format(text, vars) : null;
}

export function getLanguage() {
  return current || DEFAULT_LANG;
}

/** Replace texts and attributes inside root (document by default). */
export function apply(root = document) {
  if (!current) return;

  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const text = t(el.dataset.i18n);
    if (text !== null) el.textContent = text;
  });

  // Format: data-i18n-attr="alt:gallery.prev;aria-label:nav.label"
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((part) => part.trim());
      if (!attr || !key) return;
      const text = t(key);
      if (text !== null) el.setAttribute(attr, text);
    });
  });
}

function applyMeta() {
  const page = document.body.dataset.page;
  if (!page) return;
  const title = t(`meta.${page}.title`);
  const description = t(`meta.${page}.description`);
  if (title) document.title = title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta && description) meta.setAttribute('content', description);
}

function isInternalPage(anchor) {
  const raw = anchor.getAttribute('href');
  if (!raw || raw.startsWith('#') || anchor.hasAttribute('download')) return null;
  let url;
  try {
    url = new URL(raw, window.location.href);
  } catch {
    return null;
  }
  if (url.protocol !== window.location.protocol || url.host !== window.location.host) return null;
  if (!/(\.html|\/)$/.test(url.pathname)) return null;
  return url;
}

/** Links between pages keep the language with ?lang=xx (report 3.5). */
function updateLinks(code) {
  document.querySelectorAll('a[href]').forEach((anchor) => {
    const url = isInternalPage(anchor);
    if (!url) return;
    url.searchParams.set('lang', code);
    anchor.setAttribute('href', url.pathname + url.search + url.hash);
  });
}

function updateAddressBar(code) {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.get('lang') === code) return;
    url.searchParams.set('lang', code);
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  } catch {
    // file:// or a sandboxed frame: not important.
  }
}

function markButtons(code) {
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === code));
  });
  document.querySelectorAll('[data-lang-current]').forEach((el) => {
    const label = t(`lang.${code}.short`);
    if (label) el.textContent = label;
  });
}

/** Short message in the status box rendered by layout.js. */
export function showStatus(key) {
  const box = document.querySelector('[data-status]');
  if (!box) return;
  const text = t(key);
  if (text) box.textContent = text;
  box.hidden = false;
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => {
    box.hidden = true;
  }, 6000);
}

/**
 * Language for this page view, in the order of report 3.6:
 * 1. ?lang= in the address, 2. saved choice, 3. none (first visit).
 */
export function resolveInitial() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isSupported(fromUrl)) return { code: fromUrl, source: 'url' };
  const saved = SettingsStore.getLang();
  if (isSupported(saved)) return { code: saved, source: 'saved' };
  return { code: DEFAULT_LANG, source: 'none' };
}

/**
 * Switch the whole page to a language without reloading (AC-04).
 * Called by the welcome screen and by the header switcher.
 * @returns {Promise<boolean>} false when the dictionary could not be loaded.
 */
export async function setLanguage(code, { save = true } = {}) {
  const next = isSupported(code) ? code : DEFAULT_LANG;
  try {
    await loadDictionary(next);
  } catch {
    // Keep the current language and say so (sequence diagram, "request fails").
    showStatus('status.langError');
    return false;
  }

  // Keep the visitor in the same place: lists re-render on "langchange" and could reset the scroll (AC-04).
  const scrollY = window.scrollY;

  current = next;
  document.documentElement.lang = next;
  apply(document);
  applyMeta();
  markButtons(next);
  updateLinks(next);

  if (save) {
    SettingsStore.setLang(next);
    updateAddressBar(next);
  }

  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: next } }));
  window.scrollTo(0, scrollY);
  window.requestAnimationFrame(() => window.scrollTo(0, scrollY));
  return true;
}
