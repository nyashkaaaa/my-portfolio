// Gallery (FR-10, AC-12, AC-13, AC-14, report D4). One component for photos and 3D works.
// Previous/next buttons, thumbnails, arrow keys, swipe (Pointer Events), counter "3 / 8",
// wraps from the last item to the first. Usage in HTML:
//   <div data-gallery="works3d" data-label-key="works3d.galleryLabel" data-thumbs-key="works3d.allWorks"></div>

import { ContentStore, localize, showNote } from './content.js';
import { apply, t } from './i18n.js';
import { openLightbox } from './ui.js';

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

    // Picture, then a control bar under it: Back | 2 / 6 | Next | Full size
    this.frame = el('div', 'gallery__frame');
    this.stage = el('figure', 'gallery__stage');

    const bar = el('div', 'gallery__bar');
    this.prevButton = el('button', 'gallery__nav gallery__nav--prev', { type: 'button' });
    this.prevButton.dataset.i18nAttr = 'aria-label:gallery.prev';
    const prevText = el('span');
    prevText.dataset.i18n = 'gallery.prevShort';
    this.prevButton.append(prevText);

    this.counter = el('p', 'gallery__counter', { 'aria-live': 'polite', 'aria-atomic': 'true' });

    this.nextButton = el('button', 'gallery__nav gallery__nav--next', { type: 'button' });
    this.nextButton.dataset.i18nAttr = 'aria-label:gallery.next';
    const nextText = el('span');
    nextText.dataset.i18n = 'gallery.nextShort';
    this.nextButton.append(nextText);

    this.zoomButton = el('button', 'gallery__zoom', { type: 'button' });
    this.zoomButton.dataset.i18n = 'gallery.zoom';

    bar.append(this.prevButton, this.counter, this.nextButton, this.zoomButton);
    this.frame.append(this.stage, bar);

    this.info = el('div', 'gallery__info');
    this.box.append(this.frame, this.info);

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
    this.zoomButton.addEventListener('click', () => {
      const item = this.items[this.index];
      openLightbox(assetUrl(item.src), localize(item.alt), localize(item.title));
    });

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
    this.stage.replaceChildren(img);
  }

  renderInfo(item) {
    const parts = [];
    const wasOpen = Boolean(this.info.querySelector('details[open]'));

    const title = el('h3');
    title.textContent = localize(item.title);
    parts.push(title);

    const subtitle = localize(item.subtitle);
    if (subtitle) {
      const p = el('p', 'gallery__subtitle');
      p.textContent = subtitle;
      parts.push(p);
    }

    // Description drops down under a small arrow, like the other accordions on the site.
    const details = el('details', 'acc');
    if (wasOpen) details.open = true;
    const summary = el('summary');
    const summaryTitle = el('span', 'acc__title');
    summaryTitle.dataset.i18n = 'gallery.about';
    summary.append(summaryTitle);
    const body = el('div', 'acc__body');

    const description = localize(item.description);
    if (description) {
      const p = el('p');
      p.textContent = description;
      body.append(p);
    }

    const meta = el('dl', 'gallery__meta');
    if (item.software) {
      const dt = el('dt');
      dt.dataset.i18n = 'gallery.software';
      const dd = el('dd');
      dd.textContent = item.software;
      meta.append(dt, dd);
    }
    const made = localize(item.made);
    if (made) {
      const dt = el('dt');
      dt.dataset.i18n = 'gallery.made';
      const dd = el('dd');
      dd.textContent = made;
      meta.append(dt, dd);
    }
    if (meta.children.length) body.append(meta);

    if (item.credit) {
      const p = el('p', 'gallery__credit');
      p.textContent = t(item.credit.type === 'family' ? 'gallery.familyPhoto' : 'gallery.photoBy', {
        name: localize(item.credit.name),
      });
      body.append(p);
    }

    details.append(summary, body);
    parts.push(details);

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
