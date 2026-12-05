// Gallery (FR-10, AC-12, AC-13, AC-14, report D4). One component for photos and 3D works.
// Previous/next buttons, thumbnails, arrow keys, swipe (Pointer Events), counter "3 / 8",
// wraps from the last item to the first. Usage in HTML:
//   <div data-gallery="works3d" data-label-key="works3d.galleryLabel" data-thumbs-key="works3d.allWorks"></div>

import { ContentStore, localize, showNote } from './content.js';
import { apply, t } from './i18n.js';

const SWIPE_MIN = 50;

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, value));
  return node;
}

function assetUrl(path) {
  return new URL(`../${path}`, import.meta.url).href;
}

function isTypingTarget(target) {
  return Boolean(
    target.closest &&
      target.closest('input, textarea, select, video, audio, [contenteditable="true"], .menu, .welcome'),
  );
}

export class Gallery {
  constructor(root, items) {
    this.root = root;
    this.items = items;
    this.index = 0;
    this.pointer = null;
    this.build();
    this.bind();
    this.render();
  }

  build() {
    const { labelKey, thumbsKey } = this.root.dataset;

    this.box = el('div', 'gallery', { role: 'region', 'aria-roledescription': 'carousel' });
    const attrs = ['aria-roledescription:gallery.roleDescription'];
    if (labelKey) attrs.push(`aria-label:${labelKey}`);
    this.box.dataset.i18nAttr = attrs.join(';');

    this.stage = el('figure', 'gallery__stage');
    this.counter = el('p', 'gallery__counter', { 'aria-live': 'polite', 'aria-atomic': 'true' });

    this.prevButton = el('button', 'gallery__nav gallery__nav--prev', { type: 'button' });
    this.prevButton.dataset.i18nAttr = 'aria-label:gallery.prev';
    this.prevButton.append(el('span', '', { 'aria-hidden': 'true' }));
    this.prevButton.firstChild.textContent = '<';

    this.nextButton = el('button', 'gallery__nav gallery__nav--next', { type: 'button' });
    this.nextButton.dataset.i18nAttr = 'aria-label:gallery.next';
    this.nextButton.append(el('span', '', { 'aria-hidden': 'true' }));
    this.nextButton.firstChild.textContent = '>';

    this.stage.append(this.counter, this.prevButton, this.nextButton);

    this.info = el('div', 'gallery__info');

    this.box.append(this.stage, this.info);

    if (this.items.length > 1) {
      if (thumbsKey) {
        const title = el('h3', 'gallery__thumbs-title');
        title.dataset.i18n = thumbsKey;
        this.box.append(title);
      }
      this.thumbs = el('ul', 'gallery__thumbs');
      this.box.append(this.thumbs);
    } else {
      this.prevButton.hidden = true;
      this.nextButton.hidden = true;
    }

    this.root.replaceChildren(this.box);
  }

  bind() {
    this.prevButton.addEventListener('click', () => this.prev());
    this.nextButton.addEventListener('click', () => this.next());

    if (this.thumbs) {
      this.thumbs.addEventListener('click', (event) => {
        const button = event.target.closest('[data-index]');
        if (button) this.go(Number(button.dataset.index));
      });
    }

    // Arrow keys on desktop, while the gallery is on screen.
    document.addEventListener('keydown', (event) => this.onKey(event));

    // Swipe on touch screens; the buttons stay for people who do not swipe.
    this.stage.addEventListener('pointerdown', (event) => {
      if (event.target.closest('button')) return;
      this.pointer = { x: event.clientX, y: event.clientY };
    });
    this.stage.addEventListener('pointerup', (event) => this.onSwipe(event));
    this.stage.addEventListener('pointercancel', () => {
      this.pointer = null;
    });

    document.addEventListener('langchange', () => this.render());
  }

  onKey(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (isTypingTarget(event.target) || !this.isOnScreen()) return;
    event.preventDefault();
    if (event.key === 'ArrowLeft') this.prev();
    else this.next();
  }

  onSwipe(event) {
    if (!this.pointer) return;
    const dx = event.clientX - this.pointer.x;
    const dy = event.clientY - this.pointer.y;
    this.pointer = null;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) this.next();
    else this.prev();
  }

  isOnScreen() {
    const rect = this.box.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
  }

  go(index) {
    const count = this.items.length;
    this.index = ((index % count) + count) % count;
    this.render();
  }

  next() {
    this.go(this.index + 1);
  }

  prev() {
    this.go(this.index - 1);
  }

  renderImage(item) {
    const img = el('img', 'gallery__img', {
      src: assetUrl(item.src),
      alt: localize(item.alt),
      decoding: 'async',
      loading: 'lazy',
      draggable: 'false',
    });
    if (item.width && item.height) {
      img.width = item.width;
      img.height = item.height;
    }
    const old = this.stage.querySelector('.gallery__img');
    if (old) old.replaceWith(img);
    else this.stage.prepend(img);
  }

  renderInfo(item) {
    const parts = [];

    const title = el('h3');
    title.textContent = localize(item.title);
    parts.push(title);

    const subtitle = localize(item.subtitle);
    if (subtitle) {
      const p = el('p', 'gallery__subtitle');
      p.textContent = subtitle;
      parts.push(p);
    }

    const description = localize(item.description);
    if (description) {
      const p = el('p');
      p.textContent = description;
      parts.push(p);
    }

    if (item.software) {
      const dl = el('dl', 'gallery__meta');
      const dt = el('dt');
      dt.dataset.i18n = 'gallery.software';
      const dd = el('dd');
      dd.textContent = item.software;
      dl.append(dt, dd);
      parts.push(dl);
    }

    if (item.credit) {
      const p = el('p', 'gallery__credit');
      p.textContent = t(item.credit.type === 'family' ? 'gallery.familyPhoto' : 'gallery.photoBy', {
        name: localize(item.credit.name),
      });
      parts.push(p);
    }

    this.info.replaceChildren(...parts);
  }

  renderThumbs() {
    if (!this.thumbs) return;
    const count = this.items.length;
    this.thumbs.replaceChildren(
      ...this.items.map((item, i) => {
        const li = el('li');
        const button = el('button', 'gallery__thumb', { type: 'button', 'data-index': String(i) });
        const label = t('gallery.show', { n: i + 1, total: count, title: localize(item.title) });
        if (label) button.setAttribute('aria-label', label);
        if (i === this.index) button.setAttribute('aria-current', 'true');
        const img = el('img', '', {
          src: assetUrl(item.thumb || item.src),
          alt: '',
          loading: 'lazy',
          decoding: 'async',
          width: '240',
          height: '180',
        });
        button.append(img);
        li.append(button);
        return li;
      }),
    );
  }

  render() {
    const item = this.items[this.index];
    const focusedThumb = this.thumbs && this.thumbs.contains(document.activeElement);

    this.renderImage(item);
    this.renderInfo(item);
    this.renderThumbs();
    this.counter.textContent = t('gallery.counter', { n: this.index + 1, total: this.items.length }) ||
      `${this.index + 1} / ${this.items.length}`;
    apply(this.box);

    if (focusedThumb) {
      const current = this.thumbs.querySelector('[aria-current="true"]');
      if (current) current.focus();
    }
  }
}

/** Build every gallery on the page from its content file. */
export async function initGalleries() {
  const roots = document.querySelectorAll('[data-gallery]');
  await Promise.all(
    Array.from(roots).map(async (root) => {
      try {
        const items = await ContentStore.load(root.dataset.gallery);
        if (!items.length) {
          showNote(root, 'content.empty');
          return;
        }
        root.gallery = new Gallery(root, items);
      } catch {
        showNote(root, 'content.loadError');
      }
    }),
  );
}
