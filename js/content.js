// ContentStore: reads content/*.json once and keeps it in memory (report 3.3, 3.7).
// Texts inside content files are stored per language: { "kk": "...", "ru": "...", "en": "...", "fr": "..." }.
// Also holds SubjectList (FR-06), the simplest list built from content.

import { getLanguage, apply, DEFAULT_LANG } from './i18n.js';

const cache = new Map();

export const ContentStore = {
  /** @param {string} name file name without .json, e.g. "projects" */
  load(name) {
    if (!cache.has(name)) {
      const url = new URL(`../content/${name}.json`, import.meta.url);
      const request = fetch(url, { credentials: 'same-origin' })
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.json();
        })
        .then((data) => (Array.isArray(data.items) ? data.items : []))
        .catch((error) => {
          cache.delete(name);
          throw error;
        });
      cache.set(name, request);
    }
    return cache.get(name);
  },
};

/** Pick the text for the current language, falling back to English. */
export function localize(field, lang = getLanguage()) {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  return field[lang] ?? field[DEFAULT_LANG] ?? '';
}

/** Show a translated note (loading error, empty list) inside a container. */
export function showNote(container, key) {
  const tag = container.tagName === 'UL' || container.tagName === 'OL' ? 'li' : 'p';
  const note = document.createElement(tag);
  note.className = 'note';
  note.dataset.i18n = key;
  container.replaceChildren(note);
  apply(container);
}

/** Completed subjects, without grades (FR-06). Renders into <ul data-subjects>. */
export const SubjectList = {
  async init() {
    const list = document.querySelector('[data-subjects]');
    if (!list) return;
    let items;
    try {
      items = await ContentStore.load('subjects');
    } catch {
      showNote(list, 'content.loadError');
      return;
    }
    const render = () => {
      list.replaceChildren(
        ...items.map((item) => {
          const li = document.createElement('li');
          li.textContent = localize(item.name);
          return li;
        }),
      );
    };
    render();
    document.addEventListener('langchange', render);
  },
};
