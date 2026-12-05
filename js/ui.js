// Small interactive parts: flip card (Home), tabs (Hobbies), quiz (Home), lightbox for photos,
// "Copy" button for the email (Contact). All texts come from the i18n files.

import { apply, t } from './i18n.js';
import { SITE } from './layout.js';

// ---------- Flip card ----------
function initFlip() {
  document.querySelectorAll('[data-flip]').forEach((card) => {
    const button = card.querySelector('[data-flip-toggle]');
    const front = card.querySelector('[data-flip-front]');
    const back = card.querySelector('[data-flip-back]');
    if (!button) return;
    button.addEventListener('click', () => {
      const flipped = card.classList.toggle('is-flipped');
      button.setAttribute('aria-pressed', String(flipped));
      if (front) front.setAttribute('aria-hidden', String(flipped));
      if (back) back.setAttribute('aria-hidden', String(!flipped));
    });
  });
}

// ---------- Tabs (WAI-ARIA tabs pattern: arrow keys move between tabs) ----------
function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const select = (tab, focus = true) => {
      tabs.forEach((other) => {
        const selected = other === tab;
        other.setAttribute('aria-selected', String(selected));
        other.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(other.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab, false));
      tab.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === 'Home') next = tabs[0];
        if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          select(next);
        }
      });
    });
  });
}

// ---------- Lightbox ----------
let dialog = null;

function buildLightbox() {
  dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-labelledby', 'lightbox-caption');
  const img = document.createElement('img');
  img.alt = '';
  const bar = document.createElement('div');
  bar.className = 'lightbox__bar';
  const caption = document.createElement('p');
  caption.className = 'lightbox__caption';
  caption.id = 'lightbox-caption';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn btn--choc btn--small';
  close.dataset.i18n = 'common.close';
  close.addEventListener('click', () => dialog.close());
  bar.append(caption, close);
  dialog.append(img, bar);
  // Click on the dark backdrop closes it too.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.body.append(dialog);
  apply(dialog);
}

export function openLightbox(src, alt, caption) {
  if (!dialog) buildLightbox();
  const img = dialog.querySelector('img');
  img.src = src;
  img.alt = alt || '';
  dialog.querySelector('.lightbox__caption').textContent = caption || alt || '';
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else window.open(src, '_blank', 'noopener');
}

function initLightbox() {
  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-lightbox]');
    if (!opener) return;
    const img = opener.querySelector('img');
    if (!img) return;
    const figure = opener.closest('figure');
    const captionEl = figure && figure.querySelector('figcaption > span, figcaption');
    openLightbox(img.currentSrc || img.src, img.alt, captionEl ? captionEl.textContent.trim() : '');
  });
}

// ---------- Quiz ----------
// Each question: i18n keys quiz.q<n>, quiz.q<n>.a<k>; "answer" = number of the right option.
const QUESTIONS = [
  { id: 'q1', options: 3, answer: 2 },
  { id: 'q2', options: 3, answer: 1 },
  { id: 'q3', options: 3, answer: 3 },
  { id: 'q4', options: 3, answer: 1 },
];

function initQuiz() {
  const root = document.querySelector('[data-quiz]');
  if (!root) return;
  const body = root.querySelector('[data-quiz-body]');
  const state = { step: 0, score: 0, picked: null };

  const node = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  };

  const render = (focusFirst = false) => {
    if (state.step >= QUESTIONS.length) {
      const total = QUESTIONS.length;
      const title = node('p', 'quiz__question', t('quiz.result', { score: state.score, total }));
      const text = node('p', '', t(state.score >= total - 1 ? 'quiz.resultHigh' : 'quiz.resultLow'));
      const again = node('button', 'btn btn--choc', t('quiz.again'));
      again.type = 'button';
      again.addEventListener('click', () => {
        Object.assign(state, { step: 0, score: 0, picked: null });
        render(true);
      });
      body.replaceChildren(title, text, again);
      if (focusFirst) again.focus();
      return;
    }

    const q = QUESTIONS[state.step];
    const step = node('p', 'quiz__step', t('quiz.step', { n: state.step + 1, total: QUESTIONS.length }));
    const question = node('p', 'quiz__question', t(`quiz.${q.id}`));
    question.id = 'quiz-question';
    const list = node('ul', 'quiz__options');
    list.setAttribute('aria-labelledby', 'quiz-question');
    for (let k = 1; k <= q.options; k += 1) {
      const li = node('li');
      const button = node('button', 'btn quiz__option', t(`quiz.${q.id}.a${k}`));
      button.type = 'button';
      if (state.picked !== null) {
        button.disabled = true;
        if (k === q.answer) button.dataset.result = 'right';
        else if (k === state.picked) button.dataset.result = 'wrong';
      }
      button.addEventListener('click', () => {
        state.picked = k;
        if (k === q.answer) state.score += 1;
        render();
        const next = body.querySelector('[data-quiz-next]');
        if (next) next.focus();
      });
      li.append(button);
      list.append(li);
    }

    const feedback = node('p', 'quiz__feedback');
    feedback.setAttribute('role', 'status');
    const parts = [step, question, list, feedback];

    if (state.picked !== null) {
      feedback.textContent =
        state.picked === q.answer
          ? t('quiz.right')
          : t('quiz.wrong', { answer: t(`quiz.${q.id}.a${q.answer}`) });
      const next = node('button', 'btn btn--choc', t(state.step + 1 < QUESTIONS.length ? 'quiz.next' : 'quiz.finish'));
      next.type = 'button';
      next.dataset.quizNext = '';
      next.addEventListener('click', () => {
        state.step += 1;
        state.picked = null;
        render(true);
      });
      parts.push(next);
    }

    body.replaceChildren(...parts);
    if (focusFirst) {
      const first = body.querySelector('.quiz__option');
      if (first) first.focus();
    }
  };

  render();
  document.addEventListener('langchange', () => render());
}

// ---------- Copy email ----------
function initCopy() {
  const button = document.querySelector('[data-copy-email]');
  const status = document.querySelector('[data-copy-status]');
  if (!button) return;
  button.addEventListener('click', async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(SITE.email);
      ok = true;
    } catch {
      ok = false;
    }
    if (status) status.textContent = t(ok ? 'contact.copied' : 'contact.copyFailed', { email: SITE.email });
  });
}

export const UI = {
  init() {
    initFlip();
    initTabs();
    initLightbox();
    initQuiz();
    initCopy();
  },
};
