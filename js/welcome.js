// WelcomeScreen (FR-01, AC-01 to AC-03). Shown over index.html only when no language
// is saved and none is given in the address. The greeting changes every 2 s with a short fade;
// with prefers-reduced-motion it does not change. Each button is written in its own language.

import { setLanguage, t } from './i18n.js';

const INTERVAL = 2000;
// Order from the requirement: Hello / Сәлем / Привет / Bonjour
const GREETING_ORDER = ['en', 'kk', 'ru', 'fr'];

export const WelcomeScreen = {
  root: null,
  timer: 0,
  step: 0,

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
      const button = event.target.closest('[data-welcome-lang]');
      if (button) this.choose(button.dataset.welcomeLang);
    });
    this.root.addEventListener('keydown', (event) => this.trapFocus(event));

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      this.timer = window.setInterval(() => this.cycleGreeting(), INTERVAL);
    }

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

  trapFocus(event) {
    if (event.key !== 'Tab') return;
    const buttons = Array.from(this.root.querySelectorAll('[data-welcome-lang]'));
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  },

  async choose(code) {
    window.clearInterval(this.timer);
    await setLanguage(code);
    this.hide();
  },

  hide() {
    this.root.hidden = true;
    document.body.classList.remove('is-locked');
    this.background().forEach((el) => el.removeAttribute('inert'));
    const main = document.getElementById('main');
    if (main) main.focus();
  },
};
