You are an experienced front-end developer. Build the first working version of my personal website for a university Software Engineering assignment (TSIS #01, KBTU). The full requirements (FR-01 to FR-14, NFR-01 to NFR-10) and the design (Task #03: sitemap, wireframes, architecture, UML) are in the attached report. Follow them. Below is a summary of what matters most for the code.

## 1. Stack and constraints
- Plain HTML5, CSS and vanilla JavaScript (ES modules). No frameworks, no build step, no npm packages, no CDN links.
- Hosting: InfinityFree free plan (Apache, PHP available, no Node.js). HTTPS only.
- No database, no login, no analytics, no third-party cookies, no tracking.
- Content must be separate from presentation: texts in JSON, styles in CSS files, no inline styles, no text hard-coded in JS.
- Must work in the latest Chrome, Firefox, Edge and Safari on iOS, at 360, 768, 1280 and 1920 px wide.

## 2. File structure (create exactly this)
```
index.html  study.html  projects.html  3d.html  hobbies.html  contact.html  privacy.html  404.html  .htaccess
css/tokens.css  css/layout.css  css/components.css
js/main.js  js/layout.js  js/welcome.js  js/i18n.js  js/settings.js  js/player.js  js/gallery.js  js/content.js  js/projects.js
i18n/en.json  i18n/kk.json  i18n/ru.json  i18n/fr.json
content/works3d.json  content/photos.json  content/projects.json  content/subjects.json
assets/img/  assets/video/  assets/audio/  assets/fonts/  assets/cv/
tools/check-i18n-keys.js
README.md  AGENTS.md
```

## 3. Pages
- index.html: Home / About me. Name, my photo (assets/img/me.webp), 2-3 sentence intro, short "About me", "Download CV" button, then a numbered list of the other pages as full-width rows (not cards).
- study.html: Education (Kazakh-British Technical University, Information Systems, 3rd year, start year as a placeholder), Completed subjects (from content/subjects.json, no grades), Future plans.
- projects.html: Projects from content/projects.json (title, description, technologies, my role, link only if the repo is public), Achievements in text only.
- 3d.html: gallery of my 3D works from content/works3d.json and the "Magic library" animation as a video with controls, poster image, no autoplay.
- hobbies.html: Hobbies, Interests, Activities, photo gallery from content/photos.json, plain external link to my Spotify playlist (no embedded player).
- contact.html: email as a mailto: link, GitHub, LinkedIn, CV download. No contact form in this version.
- privacy.html: what the site stores (only language and music settings, in the visitor's own browser), no tracking, how to contact me.
- 404.html: short message and a link to Home.
Each page has its own translated <title> and meta description.

## 4. Shared parts (js/layout.js builds them from one list of pages)
- Header on every page: name (link to Home), 6 links (About, Study, IS Portfolio, 3D Portfolio, Hobbies, Contact), music controls, language buttons KZ / RU / EN / FR. Current page link has aria-current="page".
- Below 768 px: links, volume and mute move into a full-screen menu opened by a "Menu" button (aria-expanded, focus moves into the menu, Esc closes it). Play, current language and Menu stay in the header.
- Footer on every page: Privacy link, GitHub, LinkedIn, photo credit "Photos: Mariya Mamedova", music credit, "Built with AI assistance".
- "Skip to content" link as the first focusable element.
- Pages with several sections start with a short list of in-page anchor links.

## 5. Behaviour
- Welcome screen (FR-01, js/welcome.js): on the first visit only, a full-screen overlay on index.html. A greeting cycles every 2 s: Hello, Сәлем, Привет, Bonjour. Below it 4 buttons written in their own language: Қазақша, Русский, English, Français. Clicking one sets the language and hides the overlay. With prefers-reduced-motion the greeting does not change.
- Languages (FR-02, js/i18n.js): elements carry data-i18n="key" (text) or data-i18n-attr="alt:key;aria-label:key". Language order: ?lang= in URL, then localStorage "lang", otherwise show the welcome screen (English underneath). setLanguage(code) loads i18n/{code}.json once and caches it, replaces all texts, sets <html lang>, title and meta description, saves to localStorage, adds ?lang= to internal links, marks the active button with aria-pressed. No page reload, scroll position stays. If loading fails, keep the current language and show a short message.
- Music player (FR-11, js/player.js): off on load; the audio file (assets/audio/track.mp3) is requested only after the first Play. Play/pause, volume slider 0-100 %, mute. Save {playing, volume, muted} in localStorage "music" and the current time in sessionStorage, and restore them on the next page.
- Gallery (FR-10, js/gallery.js): one reusable component used on 3d.html and hobbies.html. Previous/next buttons, ← → keys, swipe with Pointer Events, counter "3 / 8", wraps from last to first, caption and credit per item, alt text from JSON in the current language, thumbnails that jump to an item. Images use loading="lazy".
- Content (js/content.js): loads content/*.json. Text fields there are objects per language: {"en": "...", "kk": "...", "ru": "...", "fr": "..."}.
- tools/check-i18n-keys.js: a Node script that compares keys in the 4 i18n files and prints any missing key.
- .htaccess: redirect http to https, ErrorDocument 404 /404.html, UTF-8 charset.

## 6. Content (use exactly this, mark anything missing as a clear TODO placeholder, do not invent facts)
- Name: Diana Dzhadrinova (Dyanne). 3rd-year Information Systems student at KBTU, Almaty.
- Languages: English, Russian; learning Kazakh and French.
- Hobbies: gym, cello, 3D modelling. Interests: manga and manhwa, anime, k-pop, video games.
- Achievements: a 3D modelling project; the AnimeTracker website.
- Plans: build a 3D portfolio, prepare a CV (add TODO for more).
- Projects: AnimeTracker (TODO: description, stack, link). Add one more TODO entry for team projects with "my role".
- Completed subjects: TODO list.
- Links: https://github.com/nyashkaaaa and https://www.linkedin.com/in/diana-dzhadrinova-1425a3372/ ; email: TODO.
- Spotify playlist link: https://open.spotify.com/playlist/2K6DWdjM3XF2YKMfnjPIhD
- 3D works (files 3d_1 to 3d_5 .webp, video magic-library.mp4): Living room (3D scene), Bathroom (3D scene), Magic library (3D scene and animation), Japanese house with garden (3D scene). Russian and Kazakh captions: Гостиная / Қонақ бөлмесі; Ванная комната / Жуынатын бөлме; Магическая библиотека / Сиқырлы кітапхана; Японский дом с садом / Бақшасы бар жапон үйі. Write French captions.
- Photos: cello.webp "Playing the cello" (Играю на виолончели / Виолончельде ойнап отырмын), me1.webp "At KBTU" (У здания КБТУ / ҚБТУ ғимаратының алдында), me2.webp "Autumn evening" (Осенний вечер / Күзгі кеш). Credit for all three: "Photo: Mariya Mamedova".
- Privacy: do NOT put my date of birth, hometown, school name, phone, address, grades or documents anywhere.
- Write all 4 language files with identical keys. Use simple, neutral wording. I will proofread Kazakh and French myself.

## 7. Visual design
- Colours as CSS variables in tokens.css: --pink #FA94C4, --rose #F494B5, --cream #FFDDBD (page background), --brown #8C6551, --dark-brown #725349 (text). Text contrast at least 4.5:1.
- Fonts: Anton for headings, Noto Serif for body text, self-hosted from assets/fonts/ (I will add the .woff2 files) with system fallbacks.
- Square corners everywhere (border-radius: 0). Layout follows the wireframes in the report.
- Do NOT use: gradients, checkmark bullet lists, Lucide or any icon library, emoji, sparkle icons, pure white background, rainbow colours, purple on black, neon, glassmorphism or blur, blurred blobs, dot-grid backgrounds, bento grids, three cards in a row, a coloured stripe on the side of blocks, shadows on everything, hover effects on everything, animated arrows, Inter / Geist / any Grotesk font, em dashes in the text, and the phrase pattern "this is not X, it is Y".
- Visible focus outline, all controls at least 44 × 44 px on touch screens, animations only short fades that respect prefers-reduced-motion.

## 8. README.md and AGENTS.md
- README.md: what the site is, how to run it locally (any static server), how to deploy to InfinityFree by FTP, how to add a language, how to run tools/check-i18n-keys.js.
- AGENTS.md: instructions for AI assistants working on this repo: scope, file structure, commands, coding conventions (semantic HTML, no inline styles, all text through i18n keys, no new dependencies, privacy rules from section 6) and acceptance criteria (point to AC-01 to AC-20 in the report).

## 9. Output
- Give the complete content of every file, each in its own code block with the file path as a heading. No "..." or omitted parts.
- Images, video, audio and fonts are not included: reference the paths above and I will add the files.
- After the code, list: which requirements (FR/NFR) this version covers, what is still a TODO, and any assumption you made.
