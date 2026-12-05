// Music: Diana's Spotify playlist inside a pink iPod (report decision D2, updated).
// - The iPod is drawn by this module in every [data-ipod] block and in the panel opened by the
//   "Music" button in the header.
// - Nothing from Spotify loads until the visitor presses Play on the click wheel. Then Spotify's own
//   player appears on the iPod screen (it also works by itself: play button and track list).
// - Click wheel: centre and the play/pause button play or pause; the left button goes back to the
//   start of the song; the right button jumps 15 seconds forward; MENU shows the list of songs.
//   (Spotify's embed does not let a page switch tracks: songs are chosen on the screen itself.)
// - Closing the panel only hides it, so the music keeps playing. It stops when another page opens.

import { SITE } from './layout.js';
import { apply, t } from './i18n.js';


// Songs of the playlist, shown when MENU is pressed (titles as on Spotify).
const SONGS = [
  ['Wrap Me In Plastic', 'MOMOLAND, CHROMANCE'],
  ['ASAP', 'STAYC'],
  ['Love Options', 'BESTie'],
  ['Russian Roulette', 'Red Velvet'],
  ['Gee', "Girls' Generation"],
  ['Heart Attack', 'LOONA'],
  ['Hi High', 'LOONA'],
  ["You're Under Arrest", 'ILLIT'],
  ['Bad Girl Good Girl', 'miss A'],
  ['Miniskirt', 'AOA'],
  ['Twenty-Five', 'Song Ji Eun'],
  ['Tell Me', 'Wonder Girls'],
  ['Attention', 'NewJeans'],
  ['Cookie', 'NewJeans'],
  ['Hype Boy', 'NewJeans'],
  ['After LIKE', 'IVE'],
  ['Supernatural', 'NewJeans'],
  ['ETA', 'NewJeans'],
];

// Small icons for the click wheel, drawn as SVG (no icon font, no emoji).
const ICON = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="3" height="14"/><path d="M20 5v14L8 12z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v14l12-7z"/><rect x="17" y="5" width="3" height="14"/></svg>',
  playPause: '<svg viewBox="0 0 28 24" aria-hidden="true"><path d="M2 5v14l10-7z"/><rect x="16" y="5" width="3.5" height="14"/><rect x="22" y="5" width="3.5" height="14"/></svg>',
};

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, value));
  return node;
}

function keyed(tag, className, key) {
  const node = el(tag, className);
  node.dataset.i18n = key;
  return node;
}

class Ipod {
  constructor(root, { compact = false } = {}) {
    this.root = root;
    this.compact = compact;
    this.frame = null;
    this.position = 0;
    this.view = 'off';
    this.build();
  }

  build() {
    const body = el('div', `ipod${this.compact ? ' ipod--compact' : ''}`);

    this.screen = el('div', 'ipod__screen');

    this.offView = el('div', 'ipod__view ipod__off');
    const pic = el('img', 'ipod__pixel', { src: new URL('../assets/img/pixel/hobbies.svg', import.meta.url).href, alt: '', width: '48', height: '48' });
    this.offView.append(pic, keyed('p', 'ipod__title', 'music.panelTitle'), keyed('p', 'ipod__hint', 'music.pressPlay'));

    this.playerView = el('div', 'ipod__view ipod__player');
    this.playerView.hidden = true;
    this.slot = el('div', 'ipod__slot');
    this.playerView.append(this.slot);

    this.menuView = el('div', 'ipod__view ipod__menu-view');
    this.menuView.hidden = true;
    const menuTitle = keyed('p', 'ipod__menu-title', 'music.songs');
    const list = el('ol', 'ipod__songs');
    SONGS.forEach(([title, artist]) => {
      const li = el('li');
      const b = el('span', 'ipod__song');
      b.textContent = title;
      const a = el('span', 'ipod__artist');
      a.textContent = artist;
      li.append(b, a);
      list.append(li);
    });
    const open = keyed('a', 'ipod__open', 'music.openSpotify');
    open.href = SITE.spotify;
    open.target = '_blank';
    open.rel = 'noopener';
    this.menuView.append(menuTitle, list, open);

    this.screen.append(this.offView, this.playerView, this.menuView);

    const wheel = el('div', 'ipod__wheel');
    this.menuButton = keyed('button', 'ipod__btn ipod__btn--menu', 'music.menu');
    this.menuButton.type = 'button';
    this.menuButton.setAttribute('aria-pressed', 'false');

    this.prevButton = el('button', 'ipod__btn ipod__btn--prev', { type: 'button' });
    this.prevButton.innerHTML = ICON.prev;
    this.prevButton.dataset.i18nAttr = 'aria-label:music.restart';

    this.nextButton = el('button', 'ipod__btn ipod__btn--next', { type: 'button' });
    this.nextButton.innerHTML = ICON.next;
    this.nextButton.dataset.i18nAttr = 'aria-label:music.forward';

    this.playButton = el('button', 'ipod__btn ipod__btn--play', { type: 'button' });
    this.playButton.innerHTML = ICON.playPause;
    this.playButton.dataset.i18nAttr = 'aria-label:music.playPause';

    this.centerButton = el('button', 'ipod__center', { type: 'button' });
    this.centerButton.dataset.i18nAttr = 'aria-label:music.playPause';

    wheel.append(this.menuButton, this.prevButton, this.nextButton, this.playButton, this.centerButton);
    body.append(this.screen, wheel);

    this.status = el('p', 'visually-hidden', { role: 'status' });
    this.root.replaceChildren(body, this.status);
    apply(this.root);

    this.menuButton.addEventListener('click', () => this.toggleMenu());
    this.playButton.addEventListener('click', () => this.playPause());
    this.centerButton.addEventListener('click', () => this.playPause());
    this.prevButton.addEventListener('click', () => this.restart());
    this.nextButton.addEventListener('click', () => this.forward());
    this.root.ipodInstance = this;
  }

  setView(view) {
    this.view = view;
    this.offView.hidden = view !== 'off';
    // The player stays in the page while the menu is open, so the music goes on.
    this.playerView.hidden = view !== 'player';
    this.menuView.hidden = view !== 'menu';
    this.menuButton.setAttribute('aria-pressed', String(view === 'menu'));
  }

  toggleMenu() {
    if (this.view === 'menu') this.setView(this.frame ? 'player' : 'off');
    else this.setView('menu');
  }

  /** Send a command to the Spotify player inside the screen (the same messages the official iFrame API uses). */
  send(command, extra = {}) {
    const frame = this.slot.querySelector('iframe');
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage({ command, ...extra }, 'https://open.spotify.com');
  }

  playPause() {
    if (this.frame) {
      this.setView('player');
      this.send('toggle');
      return;
    }
    // First press: put Spotify's normal player on the screen. It works on its own (its play button and
    // track list), and the wheel sends it commands.
    this.setView('player');
    const height = this.screen.clientHeight || (this.compact ? 152 : 232);
    const frame = el('iframe', 'ipod__frame', {
      src: `${SITE.spotifyEmbed}&theme=0`,
      allow: 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture',
      title: t('music.frameTitle') || 'Spotify playlist',
    });
    frame.style.height = `${height}px`;
    frame.addEventListener('load', () => {
      this.status.textContent = '';
      // Try to start playing; if the browser does not allow it, the visitor presses play on the screen.
      window.setTimeout(() => this.send('toggle'), 800);
    }, { once: true });
    this.slot.replaceChildren(frame);
    this.frame = frame;
    this.status.textContent = t('music.loading') || '';
  }

  restart() {
    this.send('seek', { timestamp: 0 });
  }

  forward() {
    this.send('seek', { timestamp: Math.floor(this.position / 1000) + 15 });
  }
}

// Spotify's player reports its position with postMessage; keep it for the "forward" button.
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://open.spotify.com' || !event.data) return;
  const data = event.data;
  if (data.type === 'playback_update' && data.payload) {
    document.querySelectorAll('.ipod').forEach((node) => {
      const ipod = node.parentElement && node.parentElement.ipodInstance;
      if (ipod && ipod.frame && ipod.frame.contentWindow === event.source) {
        ipod.position = data.payload.position || 0;
      }
    });
  }
});

// ---------- Panel opened by the header "Music" button ----------
let panel = null;

function buildPanel() {
  panel = el('section', 'music-panel', { id: 'music-panel', 'aria-labelledby': 'music-panel-title' });
  panel.hidden = true;
  const top = el('div', 'music-panel__top');
  const title = keyed('h2', 'music-panel__title', 'music.panelTitle');
  title.id = 'music-panel-title';
  const close = keyed('button', 'btn btn--small', 'music.hide');
  close.type = 'button';
  close.dataset.musicClose = '';
  top.append(title, close);
  const box = el('div');
  panel.append(top, box);
  document.body.append(panel);
  apply(panel);
  panel.ipod = new Ipod(box, { compact: true });
}

function setExpanded(value) {
  document.querySelectorAll('[data-music-toggle]').forEach((button) => button.setAttribute('aria-expanded', String(value)));
}

function openPanel(opener) {
  if (!panel) buildPanel();
  panel.hidden = false;
  setExpanded(true);
  if (opener && opener.closest('.menu')) {
    const closeMenuButton = document.querySelector('[data-menu-close]');
    if (closeMenuButton) closeMenuButton.click();
  }
  panel.ipod.centerButton.focus();
}

function closePanel() {
  if (!panel) return;
  panel.hidden = true;
  setExpanded(false);
  const toggle = document.querySelector('.site-header [data-music-toggle]');
  if (toggle && toggle.offsetParent !== null) toggle.focus();
}

export const Spotify = {
  init() {
    document.querySelectorAll('[data-ipod]').forEach((box) => new Ipod(box));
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
      if (event.key === 'Escape' && panel && !panel.hidden && panel.contains(document.activeElement)) closePanel();
    });
  },
};
