# Instructions for AI assistants

This repository is Diana Dzhadrinova's personal website (TSIS #01, Software Engineering, KBTU).
The requirements (FR-01 to FR-14, NFR-01 to NFR-10), acceptance criteria (AC-01 to AC-20) and the design
(sitemap, wireframes, architecture, UML, decisions D1 to D5) are in the TSIS report. Follow them.
If a request conflicts with them, say so instead of changing the behaviour silently.

## Scope

- In scope: the eight static pages, the language system, the Spotify music button, the gallery, accordions, tabs, quiz, flip card, the project list,
  content and translations, `.htaccess`, the key-check tool and documentation.
- Out of scope unless the owner asks: login, accounts, database, admin panel, comments, analytics,
  e-commerce, any server code. The contact form (FR-13) is optional and not built.

## File structure

```
*.html              one file per page; <body data-page="..."> names the page
css/tokens.css      all colours, fonts, sizes as CSS variables (change the look here)
css/layout.css      base, header, mobile menu, footer, single 768px breakpoint
css/components.css  buttons, language switcher, music, flip card, quiz, accordions, tabs, gallery, lightbox, welcome
css/fonts.css       self-hosted Pacifico, Pangolin, Nunito
js/main.js          entry point; loads page modules on demand
js/layout.js        header, footer, menu, PAGES list, SITE contact data
js/i18n.js          I18nService: resolveInitial, setLanguage, t, apply
js/settings.js      SettingsStore: localStorage "lang", "music"; sessionStorage "music-pos"
js/spotify.js       Spotify panel and embed, loaded only after a click
js/ui.js            flip card, tabs, quiz, lightbox, copy email
js/welcome.js       WelcomeScreen (index.html only)
js/gallery.js       Gallery for content/works3d.json and content/photos.json
js/content.js       ContentStore, localize(), SubjectList
js/projects.js      ProjectList
i18n/*.json         flat dictionaries, identical keys in all four files
content/*.json      { "_comment": "...", "items": [ ... ] }, texts as { "kk", "ru", "en", "fr" }
tools/check-i18n-keys.js
```

## Commands

```
python -m http.server 8000          # serve locally, then open http://localhost:8000/
node tools/check-i18n-keys.js       # must print OK before any commit
```

There is no build step and no package manager. Do not add one.

## Coding conventions

- Semantic HTML: header, nav, main, section, footer, lists for lists, headings in order (one h1 per page).
- No inline styles (`style="..."`) and no styles set from JS except toggling classes or `hidden`.
- All visible text, `alt`, `aria-label`, titles and meta descriptions go through i18n keys:
  `data-i18n="key"` for text, `data-i18n-attr="alt:key;aria-label:key2"` for attributes, `t('key')` in JS.
  The English text inside the HTML is only a fallback and must equal `en.json`.
- JS must not contain visible text. Add a key to all four dictionaries instead.
- Never use `innerHTML` with dictionary or content data; use `textContent`.
- Add a new key to all four dictionaries in the same change. Kazakh and French texts must be checked by a person (NFR-08).
- No new dependencies, libraries, CDNs, external fonts or icon sets. The only third-party embed is Spotify, loaded on click.
- Design rules: `border-radius: 0` everywhere; no gradients, shadows, blur, glassmorphism, emoji, icon fonts,
  checkmark bullets, card grids of three, coloured side stripes, animated arrows, Inter/Geist/Grotesk fonts.
  Only short fades, and they must respect `prefers-reduced-motion`.
- No em dashes in site text. Text colour is `--dark-brown` or `--ink`; never put `--brown` text on cream (3.99:1).
- Every control is at least 44 × 44 px, focus is always visible, everything works with the keyboard.
- Use relative paths in pages, except `404.html`, which uses absolute paths.

## Privacy rules

- The site stores only `lang` and `music` in localStorage and `music-pos` in sessionStorage. Nothing else.
- No cookies, analytics, tracking pixels, fingerprinting or requests to other domains.
- Video must not download before the visitor presses Play (`preload="none"`); Spotify loads only on click.
- Never publish a phone number, home address, exact birth date, student ID, grades, document scans,
  hometown or school name. Strip EXIF/GPS from every image. Do not use the family photo (IMG-05).
- Show a repository link only when `"public": true` in `content/projects.json`.
- No passwords, FTP details or API keys in the repository.
- If `privacy.html` and the code disagree, fix the code or update the statement in all four languages.

## Acceptance criteria

Before finishing a change, check the affected criteria AC-01 to AC-20 from the report and run the key check.
Quick manual pass: clear localStorage and open `index.html` (AC-01 to AC-03); switch language on the Projects
page (AC-04, AC-05); check 360, 768, 1280 and 1920 px for horizontal scrolling (AC-11, NFR-01); gallery
buttons, arrow keys, swipe and wrap-around (AC-12 to AC-14); music off and not downloaded on load, state kept
between pages (AC-15, AC-16); no cookies or analytics (AC-20); Lighthouse Accessibility 90+ and Performance 80+.
