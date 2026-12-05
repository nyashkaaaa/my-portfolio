// Entry point for every page (report 3.4). Always starts Layout, I18nService, the Spotify button and UI,
// then only the modules the current page needs, so pages without a gallery do not load gallery code.
// The page is named by <body data-page="...">.

import { Layout } from './layout.js';
import { resolveInitial, setLanguage, DEFAULT_LANG } from './i18n.js';
import { Spotify } from './spotify.js';
import { UI } from './ui.js';

const page = document.body.dataset.page || 'other';

const PAGE_MODULES = {
  study: async () => (await import('./content.js')).SubjectList.init(),
  projects: async () => (await import('./projects.js')).ProjectList.init(),
  works3d: async () => (await import('./gallery.js')).initGalleries(),
};

async function start() {
  Layout.init(page);

  const initial = resolveInitial();
  const firstVisit = initial.source === 'none';

  // First visit: the page underneath is English and nothing is saved until the visitor chooses.
  let loaded = await setLanguage(initial.code, { save: !firstVisit });
  if (!loaded && initial.code !== DEFAULT_LANG) {
    loaded = await setLanguage(DEFAULT_LANG, { save: false });
  }

  Spotify.init();
  UI.init();

  // Intro: greeting + language, then the wheel of sections, once per visit (FR-01).
  if (page === 'home') {
    const { WelcomeScreen } = await import('./welcome.js');
    if (WelcomeScreen.shouldShow() && WelcomeScreen.init()) WelcomeScreen.show();
  }

  const pageModule = PAGE_MODULES[page];
  if (pageModule) await pageModule();
}

start();
