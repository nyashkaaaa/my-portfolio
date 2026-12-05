# Diana Dzhadrinova: personal website

Personal website for the Software Engineering assignment TSIS #01 (KBTU). Six pages about me,
my studies, projects, 3D works, hobbies and contacts, plus a privacy page and a 404 page.
The site is available in Kazakh, Russian, English and French.

- Plain HTML5, CSS and vanilla JavaScript (ES modules). No framework, no build step, no npm packages, no CDN.
- All visible text is in `i18n/*.json`; projects, subjects and gallery items are in `content/*.json`.
- No database, no login, no analytics, no cookies set by the site. Only the chosen language is kept
  in the visitor's own browser (see `privacy.html`). Spotify loads only after a click.
- Hosting: InfinityFree free plan (Apache), HTTPS only.

## Structure

```
index.html study.html projects.html 3d.html hobbies.html contact.html privacy.html 404.html .htaccess
css/      tokens.css (colours, fonts, sizes), layout.css (page, header, menu, footer), components.css
js/       main.js (entry), layout.js, i18n.js, settings.js, spotify.js, ui.js, welcome.js, gallery.js, content.js, projects.js
i18n/     en.json kk.json ru.json fr.json  (one flat dictionary per language, same keys)
content/  works3d.json projects.json subjects.json
assets/   img/ (img/deco: bow, heart, note SVG) video/ fonts/ (Pacifico, Pangolin, Nunito + OFL licences)
tools/    check-i18n-keys.js, prepare_media.py
```

## Photos, renders and video

The repository does not contain the original photos. Put them in one folder with these names
(portrait_photo.png, autumn_me.JPG, uni_photo.JPG, cello.png, code.jpg, 3d_1.png ... 3d_6.png, 3d_video.MOV) and run:

```
python3 tools/prepare_media.py /path/to/photos
```

It writes WebP files (200 KB or less, all EXIF and GPS data removed) to `assets/img/` and, if ffmpeg is installed,
the animation as `assets/video/magic-library.mp4` with a poster image. The family photo is not used (privacy, Task #02).

The contact email is set in `js/layout.js` (the `SITE` object) and as fallback text in `contact.html` and `privacy.html`.

## Music

Music is Diana's Spotify playlist shown inside a pink iPod drawn in CSS (js/spotify.js, report decision D2, updated).
Nothing from Spotify loads until the visitor presses play on the click wheel; then the official Spotify iFrame API
is loaded. The wheel plays and pauses, goes back to the start of a song, jumps 15 s forward, and MENU lists the songs.

## Intro

On the first page view of each visit, index.html shows a greeting in four languages with language buttons
(like the Apple setup screen), then a slowly turning wheel of sections with pixel icons (js/welcome.js).
"Go to the home page" or Esc closes it. The pixel icons and the animated scene are in assets/img/pixel.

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

- Fonts: Pacifico, Pangolin and Nunito (Fontsource builds), SIL Open Font License 1.1, licences in assets/fonts/.
- Ornaments (bow, heart, note) in assets/img/deco: drawn for this site.
- Photos: Mariya Mamedova, used with permission.
- 3D renders and animation: own work, © Diana Dzhadrinova.
- Built with AI assistance; all code and text reviewed by me.
