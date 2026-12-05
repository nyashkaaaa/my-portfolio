// Intro (FR-01, AC-01, AC-02): shown over index.html once per visit (browser session).
// Step 1: a greeting that changes every 2 s (Hello / Сәлем / Привет / Bonjour) and four language buttons,
//         like the Apple setup screen. Each button is written in its own language.
// Step 2: a slowly turning wheel of the six sections with pixel icons; the visitor picks one.
// With prefers-reduced-motion the greeting does not change and the wheel does not turn.

import { setLanguage, t } from './i18n.js';

const INTERVAL = 2000;
const GREETING_ORDER = ['en', 'kk', 'ru', 'fr'];
const SESSION_KEY = 'intro-done';

function sessionDone() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markDone() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // storage blocked: the intro may show again, nothing breaks
  }
}

export const WelcomeScreen = {
  root: null,
  timer: 0,
  step: 0,

  /** True when the intro should be shown on this page view. */
  shouldShow() {
    return !sessionDone();
  },

  init() {
    this.root = document.querySelector('[data-welcome]');
    return Boolean(this.root);
  },

  show() {
    if (!this.root && !this.init()) return;
    this.root.hidden = false;
    document.body.classList.add('is-locked');
    this.background().forEach((el) => el.setAttribute('inert', ''));

    this.root.addEventListener('click', (event) => {
      const langButton = event.target.closest('[data-welcome-lang]');
      if (langButton) {
        this.choose(langButton.dataset.welcomeLang);
        return;
      }
      const link = event.target.closest('[data-wheel-link]');
      if (link) {
        markDone();
        if (link.hasAttribute('data-welcome-close')) {
          event.preventDefault();
          this.hide();
        }
        return;
      }
      if (event.target.closest('[data-welcome-close]')) this.hide();
    });
    this.root.addEventListener('keydown', (event) => this.onKey(event));
    this.bindWheel();

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) this.timer = window.setInterval(() => this.cycleGreeting(), INTERVAL);

    const first = this.root.querySelector('[data-welcome-lang]');
    if (first) first.focus();
  },

  background() {
    return Array.from(document.body.children).filter((el) => el !== this.root && el.tagName !== 'SCRIPT');
  },

  cycleGreeting() {
    const box = this.root.querySelector('[data-welcome-word]');
    if (!box) return;
    this.step = (this.step + 1) % GREETING_ORDER.length;
    const code = GREETING_ORDER[this.step];
    const word = document.createElement('span');
    word.className = 'welcome__word';
    word.lang = code;
    word.textContent = t(`welcome.hello.${code}`) || '';
    box.replaceChildren(word);
  },

  visibleFocusables() {
    const step = this.root.querySelector('[data-welcome-step]:not([hidden])');
    return step ? Array.from(step.querySelectorAll('button, a[href]')) : [];
  },

  onKey(event) {
    if (event.key === 'Escape') {
      this.hide();
      return;
    }
    const wheelLinks = Array.from(this.root.querySelectorAll('[data-wheel-link]'));
    const index = wheelLinks.indexOf(document.activeElement);
    if (index >= 0 && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
      event.preventDefault();
      const delta = event.key === 'ArrowRight' ? 1 : -1;
      wheelLinks[(index + delta + wheelLinks.length) % wheelLinks.length].focus();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = this.visibleFocusables();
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
  },

  /** The centre of the wheel shows the name and a short text of the section in focus. */
  bindWheel() {
    const name = this.root.querySelector('[data-wheel-name]');
    const text = this.root.querySelector('[data-wheel-text]');
    const show = (link) => {
      if (!name || !text) return;
      if (link) {
        name.textContent = t(link.dataset.nameKey) || '';
        text.textContent = t(link.dataset.textKey) || '';
      } else {
        name.textContent = t('intro.pick') || '';
        text.textContent = t('intro.hint') || '';
      }
    };
    this.root.querySelectorAll('[data-wheel-link]').forEach((link) => {
      link.addEventListener('mouseenter', () => show(link));
      link.addEventListener('focus', () => show(link));
      link.addEventListener('mouseleave', () => show(null));
    });
  },

  async choose(code) {
    window.clearInterval(this.timer);
    await setLanguage(code);
    const langStep = this.root.querySelector('[data-welcome-step="lang"]');
    const wheelStep = this.root.querySelector('[data-welcome-step="sections"]');
    if (!wheelStep) {
      this.hide();
      return;
    }
    langStep.hidden = true;
    wheelStep.hidden = false;
    const title = wheelStep.querySelector('.welcome__title');
    if (title) title.focus();
  },

  hide() {
    window.clearInterval(this.timer);
    markDone();
    this.root.hidden = true;
    document.body.classList.remove('is-locked');
    this.background().forEach((el) => el.removeAttribute('inert'));
    const main = document.getElementById('main');
    if (main) main.focus();
  },
};
