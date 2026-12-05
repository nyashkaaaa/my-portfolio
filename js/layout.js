// Layout: header with six links, language switcher, music controls, full-screen mobile menu,
// footer and status box (FR-03, FR-02, FR-14, report 3.4 and 3.5).
// Header and footer are built from one list, so a link is changed in one place.
// No visible text is written here: elements only get data-i18n keys, and i18n.js fills them.

import { setLanguage, LANGUAGES } from './i18n.js';

// Site root, worked out from this file's address, so links also work from 404.html at any path.
const BASE = new URL('../', import.meta.url);

/** Main pages, in header order. key = i18n key of the link text. */
export const PAGES = [
  { id: 'home', file: 'index.html', key: 'nav.home' },
  { id: 'study', file: 'study.html', key: 'nav.study' },
  { id: 'projects', file: 'projects.html', key: 'nav.projects' },
  { id: 'works3d', file: '3d.html', key: 'nav.works3d' },
  { id: 'hobbies', file: 'hobbies.html', key: 'nav.hobbies' },
  { id: 'contact', file: 'contact.html', key: 'nav.contact' },
];

/**
 * Contact data and file paths, in one place (not translated text).
 * TODO before deploying: replace every CHANGE-ME value.
 */
export const SITE = {
  email: 'CHANGE-ME@example.com',
  github: 'https://github.com/nyashkaaaa',
  linkedin: 'https://www.linkedin.com/in/CHANGE-ME',
  spotify: 'https://open.spotify.com/playlist/CHANGE-ME',
  cv: 'assets/cv/Diana-Dzhadrinova-CV.pdf',
};

const MOBILE_QUERY = window.matchMedia('(max-width: 767.98px)');

function pageUrl(file) {
  return new URL(file, BASE).pathname;
}

/** Small element helper: h('a', { href: 'x', 'data-i18n': 'k' }, [children]) */
function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([name, value]) => {
    if (value === false || value === null || value === undefined) return;
    if (name === 'class') el.className = value;
    else el.setAttribute(name, value === true ? '' : String(value));
  });
  children.forEach((child) => {
    if (child) el.append(child);
  });
  return el;
}

function navList(pageId, listClass, linkClass) {
  return h(
    'ul',
    { class: listClass },
    PAGES.map((page) =>
      h('li', {}, [
        h('a', {
          class: linkClass,
          href: pageUrl(page.file),
          'data-i18n': page.key,
          'aria-current': page.id === pageId ? 'page' : null,
        }),
      ]),
    ),
  );
}

function languageSwitch() {
  return h(
    'div',
    { class: 'lang-switch', role: 'group', 'data-i18n-attr': 'aria-label:lang.switchLabel' },
    LANGUAGES.map((code) =>
      h('button', {
        type: 'button',
        class: 'lang-switch__btn',
        'data-lang': code,
        'aria-pressed': 'false',
        'data-i18n': `lang.${code}.short`,
        'data-i18n-attr': `aria-label:lang.${code}.name`,
      }),
    ),
  );
}

/** Music controls. Rendered twice (header and menu); player.js keeps both in sync. */
function playerControls() {
  return h('div', { class: 'player', role: 'group', 'data-i18n-attr': 'aria-label:player.label' }, [
    h('button', {
      type: 'button',
      class: 'player__toggle',
      'data-player-toggle': true,
      'data-state': 'paused',
      'data-i18n-attr': 'aria-label:player.play',
    }),
    h('label', { class: 'player__volume' }, [
      h('span', { class: 'visually-hidden', 'data-i18n': 'player.volume' }),
      h('input', {
        type: 'range',
        class: 'player__range',
        min: '0',
        max: '100',
        step: '1',
        value: '40',
        'data-player-volume': true,
      }),
    ]),
    h('button', {
      type: 'button',
      class: 'btn btn--small player__mute',
      'data-player-mute': true,
      'aria-pressed': 'false',
      'data-i18n': 'player.mute',
    }),
  ]);
}

export function renderHeader(pageId) {
  const slot = document.querySelector('[data-slot="header"]');
  if (!slot) return;

  const skip = h('a', { class: 'skip-link', href: '#main', 'data-i18n': 'a11y.skip' });

  const header = h('header', { class: 'site-header' }, [
    h('div', { class: 'site-header__inner' }, [
      h('a', { class: 'brand', href: pageUrl('index.html') }, [
        h('span', { class: 'brand__full', 'data-i18n': 'brand.full' }),
        h('span', { class: 'brand__short', 'data-i18n': 'brand.short' }),
      ]),
      h('nav', { class: 'site-nav', 'data-i18n-attr': 'aria-label:nav.label' }, [
        navList(pageId, 'site-nav__list', 'site-nav__link'),
      ]),
      h('div', { class: 'site-header__tools' }, [
        playerControls(),
        languageSwitch(),
        h('button', {
          type: 'button',
          class: 'btn btn--small lang-current',
          'data-lang-current': true,
          'data-menu-open': 'lang',
          'data-i18n-attr': 'aria-label:lang.changeLabel',
        }),
        h('button', {
          type: 'button',
          class: 'btn btn--small menu-toggle',
          'aria-expanded': 'false',
          'aria-controls': 'site-menu',
          'data-menu-open': 'nav',
          'data-i18n': 'menu.open',
        }),
      ]),
    ]),
  ]);

  const menu = h(
    'div',
    {
      class: 'menu',
      id: 'site-menu',
      role: 'dialog',
      'aria-modal': 'true',
      'data-i18n-attr': 'aria-label:menu.label',
      hidden: true,
    },
    [
      h('div', { class: 'menu__top' }, [
        h('span', { class: 'brand', 'data-i18n': 'brand.short' }),
        h('button', { type: 'button', class: 'btn btn--small', 'data-menu-close': true, 'data-i18n': 'menu.close' }),
      ]),
      h('nav', { 'data-i18n-attr': 'aria-label:nav.label' }, [navList(pageId, 'menu__list', 'menu__link')]),
      h('section', {}, [h('h2', { class: 'menu__label', 'data-i18n': 'menu.language' }), languageSwitch()]),
      h('section', {}, [h('h2', { class: 'menu__label', 'data-i18n': 'menu.music' }), playerControls()]),
    ],
  );

  slot.replaceWith(skip, header, menu);
}

export function renderFooter() {
  const slot = document.querySelector('[data-slot="footer"]');
  if (!slot) return;

  const footer = h('footer', { class: 'site-footer' }, [
    h('div', { class: 'container site-footer__inner' }, [
      h('ul', { class: 'site-footer__links' }, [
        h('li', {}, [h('a', { href: pageUrl('privacy.html'), 'data-i18n': 'footer.privacy' })]),
        h('li', {}, [h('a', { href: SITE.github, 'data-i18n': 'footer.github', rel: 'noopener', target: '_blank' })]),
        h('li', {}, [h('a', { href: SITE.linkedin, 'data-i18n': 'footer.linkedin', rel: 'noopener', target: '_blank' })]),
      ]),
      h('p', { class: 'site-footer__note', 'data-i18n': 'footer.ai' }),
      h('p', { class: 'site-footer__credits' }, [
        h('span', { 'data-i18n': 'footer.creditPhotos' }),
        document.createTextNode(' · '),
        h('span', { 'data-i18n': 'footer.creditMusic' }),
        document.createTextNode(' · '),
        h('span', { 'data-i18n': 'footer.creditFonts' }),
      ]),
    ]),
  ]);

  const status = h('p', { class: 'status', role: 'status', 'data-status': true, 'data-i18n': 'status.langError', hidden: true });

  slot.replaceWith(footer, status);
}

/** Fill every [data-site-link] with the address from SITE (email, GitHub, CV, ...). */
export function fillSiteLinks(root = document) {
  root.querySelectorAll('[data-site-link]').forEach((anchor) => {
    const name = anchor.dataset.siteLink;
    const value = SITE[name];
    if (!value) return;
    if (name === 'email') {
      anchor.href = `mailto:${value}`;
    } else if (name === 'cv') {
      anchor.href = new URL(value, BASE).pathname;
    } else {
      anchor.href = value;
    }
    // data-site-text: show the address itself as the link text (it is data, not translated text).
    if (anchor.hasAttribute('data-site-text')) {
      anchor.textContent = value.replace(/^https:\/\/(www\.)?/, '');
    }
  });
}

// ---------- Mobile menu ----------

let lastOpener = null;

function backgroundElements(menu) {
  return Array.from(document.body.children).filter(
    (el) => el !== menu && !el.classList.contains('welcome') && el.tagName !== 'SCRIPT',
  );
}

function focusables(container) {
  return Array.from(
    container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.offsetParent !== null);
}

export function openMenu(focusTarget = 'nav', opener = null) {
  const menu = document.getElementById('site-menu');
  if (!menu || !menu.hidden) return;
  lastOpener = opener;
  menu.hidden = false;
  document.querySelectorAll('.menu-toggle').forEach((btn) => btn.setAttribute('aria-expanded', 'true'));
  document.body.classList.add('is-locked');
  backgroundElements(menu).forEach((el) => el.setAttribute('inert', ''));

  const target =
    focusTarget === 'lang'
      ? menu.querySelector('.lang-switch__btn[aria-pressed="true"]') || menu.querySelector('.lang-switch__btn')
      : menu.querySelector('.menu__link');
  if (target) target.focus();
}

export function closeMenu() {
  const menu = document.getElementById('site-menu');
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  document.querySelectorAll('.menu-toggle').forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
  document.body.classList.remove('is-locked');
  backgroundElements(menu).forEach((el) => el.removeAttribute('inert'));
  const back = lastOpener || document.querySelector('.menu-toggle');
  if (back && MOBILE_QUERY.matches) back.focus();
  lastOpener = null;
}

function bindMenu() {
  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-menu-open]');
    if (opener) {
      openMenu(opener.dataset.menuOpen, opener);
      return;
    }
    if (event.target.closest('[data-menu-close]')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    const menu = document.getElementById('site-menu');
    if (!menu || menu.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key === 'Tab') {
      // Keep focus inside the open menu.
      const items = focusables(menu);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Turning the phone or resizing past 768px closes the menu.
  MOBILE_QUERY.addEventListener('change', (event) => {
    if (!event.matches) closeMenu();
  });
}

function bindLanguageButtons() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-lang]');
    if (!button || button.closest('.welcome')) return;
    setLanguage(button.dataset.lang);
  });
}

export const Layout = {
  init(pageId) {
    renderHeader(pageId);
    renderFooter();
    fillSiteLinks(document);
    bindMenu();
    bindLanguageButtons();
  },
};
