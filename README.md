# Diana Dzhadrinova: personal website

Personal website for the Software Engineering assignment TSIS #01 (KBTU). Six pages about me,
my studies, projects, 3D works, hobbies and contacts, plus a privacy page and a 404 page.
The site is available in Kazakh, Russian, English and French.

- Plain HTML5, CSS and vanilla JavaScript (ES modules). No framework, no build step, no npm packages, no CDN.
- All visible text is in `i18n/*.json`; projects, subjects and gallery items are in `content/*.json`.
- No database, no login, no analytics, no cookies set by the site. Only the language and music
  settings are kept in the visitor's own browser (see `privacy.html`).
- Hosting: InfinityFree free plan (Apache), HTTPS only.

## Structure

```
index.html study.html projects.html 3d.html hobbies.html contact.html privacy.html 404.html .htaccess
css/      tokens.css (colours, fonts, sizes), layout.css (page, header, menu, footer), components.css
js/       main.js (entry), layout.js, i18n.js, settings.js, player.js, welcome.js, gallery.js, content.js, projects.js
i18n/     en.json kk.json ru.json fr.json  (one flat dictionary per language, same keys)
content/  works3d.json photos.json projects.json subjects.json
assets/   img/ video/ audio/ fonts/ cv/
tools/    check-i18n-keys.js
```

## Files to add before publishing

The repository does not contain media. Add these files (WebP images 200 KB or less, EXIF and GPS removed,
for example with `exiftool -all= file.webp`):

| Path | What |
|---|---|
| `assets/img/me.webp` | Portrait photo, square, about 760 × 760 |
| `assets/img/3d-*.webp` and `3d-*-thumb.webp` | 3D renders and small thumbnails (names in `content/works3d.json`) |
| `assets/img/cello.webp`, `me1.webp`, `me2.webp` and `-thumb` versions | Hobby photos (names in `content/photos.json`) |
| `assets/video/magic-library.mp4` | Animation converted from `.MOV` (H.264, e.g. `ffmpeg -i IMG_9533.MOV -c:v libx264 -crf 26 -preset veryfast -an magic-library.mp4`) |
| `assets/video/magic-library-poster.webp` | Poster frame for the video |
| `assets/audio/background.mp3` | A freely licensed track (CC0 or similar), plus `assets/audio/LICENSE.txt` |
| `assets/fonts/Anton-Regular.woff2`, `NotoSerif-Regular.woff2`, `NotoSerif-Bold.woff2` | Self-hosted fonts, plus `assets/fonts/OFL.txt` |
| `assets/cv/Diana-Dzhadrinova-CV.pdf` | CV |

Then replace every `CHANGE-ME` value (email, LinkedIn, Spotify) in `js/layout.js` (the `SITE` object)
and the fallback text in `contact.html` and `privacy.html`, the start year `YYYY` in `i18n/*.json`,
the music credit `TRACK TITLE, AUTHOR (LICENCE)` in `i18n/*.json`, and the example list in `content/subjects.json`.

## Run locally

The pages load JSON with `fetch()`, so they must be served over HTTP (opening the file directly will not work).
Any static server works, from the repository root:

```
python -m http.server 8000
```

Then open http://localhost:8000/ . With PHP installed, `php -S localhost:8000` works too.
To see the welcome screen again, clear the site's local storage in DevTools (Application, Local storage)
or open the site in a private window.

## Deploy to InfinityFree (FTP)

1. In the InfinityFree control panel, open the account and note the FTP host, user name and password
   (Accounts, FTP Details). Do not save these anywhere in the repository.
2. Connect with an FTP client such as FileZilla (protocol FTP, port 21).
3. Upload everything into the `htdocs` folder, keeping the folder structure. Include `.htaccess`
   (FileZilla: Server, Force showing hidden files). You do not need to upload `tools/`, `README.md` or `AGENTS.md`
   (`.htaccess` blocks them anyway).
4. Delete the default `index2.html` from `htdocs` if it is there.
5. In the control panel, turn on the free SSL certificate for the subdomain and wait until it is active.
6. Check: `http://` redirects to `https://`, a missing address shows the 404 page, the language JSON loads
   (DevTools, Network), and no cookies other than the host's security cookie appear.

InfinityFree shows a short browser check on the first visit. If it ever blocks the JSON requests,
see decision D1 in the report: the dictionaries can be served as `.js` modules instead.

## Add a language

1. Copy `i18n/en.json` to `i18n/<code>.json` (for example `de.json`) and translate every value. Keep the keys.
2. In `js/i18n.js`, add the code to `LANGUAGES`.
3. In every dictionary, add `lang.<code>.short`, `lang.<code>.name`, `lang.<code>.native` and `welcome.hello.<code>`.
4. Add the language to every localized object in `content/*.json`.
5. On the welcome screen in `index.html`, add one button with `data-welcome-lang="<code>"`.
6. Run the key check (below). The header and menu buttons are created from `LANGUAGES` automatically.

## Check the translation keys

Requires Node.js (only for this tool, not for the site):

```
node tools/check-i18n-keys.js
```

It reports keys that are missing or extra in any dictionary, keys used in the HTML or JS that do not exist,
English fallback text in the HTML that differs from `en.json`, inline `style` attributes, and texts in
`content/*.json` that miss a language. Exit code 1 means there are errors.

## Credits

- Fonts: Anton and Noto Serif, SIL Open Font License 1.1.
- Photos: Mariya Mamedova, used with permission.
- 3D renders and animation: own work, © Diana Dzhadrinova.
- Built with AI assistance; all code and text reviewed by me.
