// ContentStore: reads content/*.json once and keeps it in memory (report 3.3, 3.7).
// Texts inside content files are stored per language: { "kk": "...", "ru": "...", "en": "...", "fr": "..." }.
// Also holds SubjectList (FR-06), the simplest list built from content.

import { getLanguage, apply, t, DEFAULT_LANG } from './i18n.js';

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

/**
 * Subjects by semester (FR-06), without grades. Renders accordions into [data-subjects]:
 * each semester is a <details> with its subjects. The semester in progress is marked.
 * The badge [data-subject-count] shows how many subjects are completed.
 */
export const SubjectList = {
  async init() {
    const root = document.querySelector('[data-subjects]');
    if (!root) return;
    let semesters;
    try {
      semesters = await ContentStore.load('subjects');
    } catch {
      showNote(root, 'content.loadError');
      return;
    }
    const badge = document.querySelector('[data-subject-count]');
    const completed = semesters
      .filter((semester) => !semester.current)
      .reduce((sum, semester) => sum + semester.subjects.length, 0);

    const render = () => {
      const open = new Set(Array.from(root.querySelectorAll('details[open]')).map((d) => d.dataset.id));
      root.replaceChildren(
        ...semesters.map((semester, index) => {
          const details = document.createElement('details');
          details.className = 'acc';
          details.dataset.id = semester.id;
          if (open.has(semester.id) || (open.size === 0 && index === semesters.length - 1)) details.open = true;

          const summary = document.createElement('summary');
          const kicker = document.createElement('p');
          kicker.className = 'acc__kicker';
          kicker.textContent = localize(semester.period);
          const title = document.createElement('h3');
          title.className = 'acc__title';
          title.textContent = localize(semester.title);
          summary.append(kicker, title);

          const body = document.createElement('div');
          body.className = 'acc__body';
          if (semester.current) {
            const note = document.createElement('p');
            note.className = 'note';
            note.dataset.i18n = 'study.inProgress';
            body.append(note);
          }
          const list = document.createElement('ul');
          list.className = 'hearts hearts--cols';
          semester.subjects.forEach((subject) => {
            const li = document.createElement('li');
            li.textContent = localize(subject);
            if (semester.current) li.className = 'is-current';
            list.append(li);
          });
          body.append(list);
          details.append(summary, body);
          return details;
        }),
      );
      apply(root);
      if (badge) {
        badge.textContent = t('study.subjectCount', { n: completed }) || '';
        badge.hidden = false;
      }
    };
    render();
    document.addEventListener('langchange', render);
  },
};
