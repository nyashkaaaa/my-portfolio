// Small interactive parts: flip card (Home), tabs (Hobbies), lightbox for photos,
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
    initCopy();
  },
};
