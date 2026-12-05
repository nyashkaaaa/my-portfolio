// Spotify player (replaces the own audio player, see report D2 and FR-11).
// Nothing from Spotify is loaded until the visitor asks for it:
// - the Music button in the header opens a small panel and only then inserts the Spotify iframe;
// - [data-spotify-embed] blocks (Hobbies page) show a "Load the player" button first.
// Closing the panel only hides it, so the music keeps playing while the visitor reads the page.
// Spotify's player stops when another page opens: that is a limit of the embedded player.

import { SITE } from './layout.js';
import { apply, t } from './i18n.js';

function frame() {
  const iframe = document.createElement('iframe');
  iframe.className = 'spotify__frame';
  iframe.src = SITE.spotifyEmbed;
  iframe.loading = 'lazy';
  iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  iframe.title = t('music.frameTitle') || 'Spotify playlist';
  iframe.dataset.i18nAttr = 'title:music.frameTitle';
  return iframe;
}

function buildPanel() {
  const panel = document.createElement('section');
  panel.className = 'music-panel';
  panel.id = 'music-panel';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'music-panel-title');

  const top = document.createElement('div');
  top.className = 'music-panel__top';

  const title = document.createElement('h2');
  title.className = 'music-panel__title';
  title.id = 'music-panel-title';
  title.dataset.i18n = 'music.panelTitle';

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn btn--small';
  close.dataset.musicClose = '';
  close.dataset.i18n = 'music.hide';

  top.append(title, close);

  const box = document.createElement('div');
  box.className = 'spotify';
  box.dataset.musicBox = '';

  const note = document.createElement('p');
  note.className = 'spotify__note';
  note.dataset.i18n = 'music.panelNote';

  panel.append(top, box, note);
  document.body.append(panel);
  apply(panel);
  return panel;
}

let panel = null;

function setExpanded(value) {
  document.querySelectorAll('[data-music-toggle]').forEach((button) => {
    button.setAttribute('aria-expanded', String(value));
  });
}

function openPanel(opener) {
  if (!panel) panel = buildPanel();
  const box = panel.querySelector('[data-music-box]');
  if (!box.querySelector('iframe')) box.append(frame());
  panel.hidden = false;
  setExpanded(true);
  // Opened from the mobile menu: close the menu so the panel can be seen.
  if (opener && opener.closest('.menu')) {
    const closeButton = document.querySelector('[data-menu-close]');
    if (closeButton) closeButton.click();
  }
  panel.querySelector('[data-music-close]').focus();
}

function closePanel() {
  if (!panel) return;
  // Keep the iframe: hidden, the music goes on.
  panel.hidden = true;
  setExpanded(false);
  const toggle = document.querySelector('.site-header [data-music-toggle]');
  if (toggle && toggle.offsetParent !== null) toggle.focus();
}

function initInline() {
  document.querySelectorAll('[data-spotify-embed]').forEach((box) => {
    const consent = document.createElement('div');
    consent.className = 'spotify__consent';
    const note = document.createElement('p');
    note.className = 'spotify__note';
    note.dataset.i18n = 'music.consentNote';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn--choc';
    button.dataset.i18n = 'music.load';
    const link = document.createElement('a');
    link.className = 'link-strong';
    link.href = SITE.spotify;
    link.target = '_blank';
    link.rel = 'noopener';
    link.dataset.i18n = 'music.openSpotify';
    consent.append(note, button, link);
    box.replaceChildren(consent);
    apply(box);

    button.addEventListener('click', () => {
      const iframe = frame();
      box.replaceChildren(iframe, link);
      apply(box);
      iframe.focus();
    });
  });
}

export const Spotify = {
  init() {
    document.addEventListener('click', (event) => {
      const toggle = event.target.closest('[data-music-toggle]');
      if (toggle) {
        if (panel && !panel.hidden) closePanel();
        else openPanel(toggle);
        return;
      }
      if (event.target.closest('[data-music-close]')) closePanel();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && panel && !panel.hidden && panel.contains(document.activeElement)) {
        closePanel();
      }
    });
    initInline();
  },
};
