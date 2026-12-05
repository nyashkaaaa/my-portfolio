# TSIS #01 personal website: all files
Every file of the first version, complete. Media files are not included (see README.md).

## index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Diana Dzhadrinova | About me</title>
  <meta name="description" content="Diana Dzhadrinova, Information Systems student at KBTU in Almaty: about me, studies, projects, 3D works and hobbies.">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#ffddbd">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <script type="module" src="js/main.js"></script>
</head>
<body data-page="home">
  <div data-slot="header"></div>

  <main id="main" tabindex="-1">
    <div class="container">

      <section class="hero" aria-labelledby="intro-title">
        <div class="hero__text">
          <h1 class="hero__name" id="intro-title">
            <span data-i18n="home.nameFirst">Diana</span>
            <span data-i18n="home.nameLast">Dzhadrinova</span>
          </h1>
          <p class="hero__intro" data-i18n="home.intro">I am a third-year Information Systems student at Kazakh-British Technical University in Almaty. I like turning ideas into clear requirements and simple, useful websites, and in my free time I build 3D scenes. Here you can see my studies, projects, 3D works and hobbies.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="assets/cv/Diana-Dzhadrinova-CV.pdf" data-site-link="cv" download data-i18n="common.downloadCv">Download CV</a>
            <a class="link-strong" href="contact.html" data-i18n="home.contactMe">Contact me</a>
          </div>
        </div>
        <figure class="hero__photo">
          <img src="assets/img/me.webp" width="760" height="760" fetchpriority="high" decoding="async"
               alt="Diana Dzhadrinova, portrait photo" data-i18n-attr="alt:home.photoAlt">
        </figure>
      </section>

      <section class="section" aria-labelledby="about-title">
        <h2 id="about-title" data-i18n="home.aboutTitle">About me</h2>
        <div class="columns-2">
          <p data-i18n="home.about1">At university I learn how information systems support a business, from analysis and requirements to databases and web development. In team projects I usually take the analysis part: I find out what the system has to do and write it down as clear requirements and functions.</p>
          <p data-i18n="home.about2">Outside of study I go to the gym, play the cello and model 3D interiors. I speak English and Russian and I am learning Kazakh and French, so this site is available in all four languages.</p>
        </div>
      </section>

      <section class="section" aria-labelledby="sections-title">
        <h2 id="sections-title" data-i18n="home.sectionsTitle">Sections</h2>
        <ol class="page-rows">
          <li>
            <a class="page-row" href="study.html">
              <span class="page-row__num" aria-hidden="true">01</span>
              <span class="page-row__title" data-i18n="nav.study">Study</span>
              <span class="page-row__text" data-i18n="home.rowStudy">Education at KBTU, completed subjects and future plans.</span>
              <span class="page-row__open" aria-hidden="true" data-i18n="home.open">Open</span>
            </a>
          </li>
          <li>
            <a class="page-row" href="projects.html">
              <span class="page-row__num" aria-hidden="true">02</span>
              <span class="page-row__title" data-i18n="nav.projects">IS Portfolio</span>
              <span class="page-row__text" data-i18n="home.rowProjects">University and personal projects, with my role in each one.</span>
              <span class="page-row__open" aria-hidden="true" data-i18n="home.open">Open</span>
            </a>
          </li>
          <li>
            <a class="page-row" href="3d.html">
              <span class="page-row__num" aria-hidden="true">03</span>
              <span class="page-row__title" data-i18n="nav.works3d">3D Portfolio</span>
              <span class="page-row__text" data-i18n="home.rowWorks3d">Interior scenes and the Magic library animation.</span>
              <span class="page-row__open" aria-hidden="true" data-i18n="home.open">Open</span>
            </a>
          </li>
          <li>
            <a class="page-row" href="hobbies.html">
              <span class="page-row__num" aria-hidden="true">04</span>
              <span class="page-row__title" data-i18n="nav.hobbies">Hobbies</span>
              <span class="page-row__text" data-i18n="home.rowHobbies">Gym, cello, 3D modelling and what I read, watch and play.</span>
              <span class="page-row__open" aria-hidden="true" data-i18n="home.open">Open</span>
            </a>
          </li>
          <li>
            <a class="page-row" href="contact.html">
              <span class="page-row__num" aria-hidden="true">05</span>
              <span class="page-row__title" data-i18n="nav.contact">Contact</span>
              <span class="page-row__text" data-i18n="home.rowContact">Email, GitHub, LinkedIn and my CV.</span>
              <span class="page-row__open" aria-hidden="true" data-i18n="home.open">Open</span>
            </a>
          </li>
        </ol>
      </section>

    </div>
  </main>

  <div data-slot="footer"></div>

  <!-- Welcome screen (FR-01): shown by js/welcome.js on the first visit only. -->
  <div class="welcome" data-welcome role="dialog" aria-modal="true" aria-labelledby="welcome-title" hidden>
    <h2 class="visually-hidden" id="welcome-title" data-i18n="welcome.title">Choose a language</h2>
    <p class="welcome__greeting" aria-hidden="true" data-welcome-word><span class="welcome__word" lang="en" data-i18n="welcome.hello.en">Hello</span></p>
    <p class="welcome__all" aria-hidden="true" data-i18n="welcome.all">Hello · Сәлем · Привет · Bonjour</p>
    <ul class="welcome__choices">
      <li><button type="button" class="btn welcome__btn" data-welcome-lang="kk" lang="kk" data-i18n="lang.kk.native">Қазақша</button></li>
      <li><button type="button" class="btn welcome__btn" data-welcome-lang="ru" lang="ru" data-i18n="lang.ru.native">Русский</button></li>
      <li><button type="button" class="btn welcome__btn" data-welcome-lang="en" lang="en" data-i18n="lang.en.native">English</button></li>
      <li><button type="button" class="btn welcome__btn" data-welcome-lang="fr" lang="fr" data-i18n="lang.fr.native">Français</button></li>
    </ul>
  </div>
</body>
</html>
```

## study.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Study | Diana Dzhadrinova</title>
  <meta name="description" content="Education of Diana Dzhadrinova: Information Systems at Kazakh-British Technical University, completed subjects and future plans.">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#ffddbd">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <script type="module" src="js/main.js"></script>
</head>
<body data-page="study">
  <div data-slot="header"></div>

  <main id="main" tabindex="-1">
    <div class="container">

      <header class="page-head">
        <h1 data-i18n="study.title">Study</h1>
        <p class="page-head__lead" data-i18n="study.lead">What I study, what I have already completed and where I want to go next.</p>
        <nav data-i18n-attr="aria-label:common.onThisPage" aria-label="On this page">
          <ul class="toc">
            <li><a href="#education" data-i18n="study.educationTitle">Education</a></li>
            <li><a href="#subjects" data-i18n="study.subjectsTitle">Completed subjects</a></li>
            <li><a href="#plans" data-i18n="study.plansTitle">Future plans</a></li>
          </ul>
        </nav>
      </header>

      <section class="section" id="education" aria-labelledby="education-title">
        <h2 id="education-title" data-i18n="study.educationTitle">Education</h2>
        <dl class="facts">
          <dt data-i18n="study.universityLabel">University</dt>
          <dd data-i18n="study.university">Kazakh-British Technical University (KBTU), Almaty</dd>
          <dt data-i18n="study.programmeLabel">Programme</dt>
          <dd data-i18n="study.programme">Information Systems, bachelor's degree</dd>
          <dt data-i18n="study.yearLabel">Year of study</dt>
          <dd data-i18n="study.year">3rd year</dd>
          <dt data-i18n="study.startLabel">Started</dt>
          <dd data-i18n="study.start">YYYY</dd>
        </dl>
        <p data-i18n="study.educationText">Information Systems connects business and IT. We study how companies use data, how to analyse and describe a system before it is built, and how to build it: databases, programming and web development.</p>
      </section>

      <section class="section" id="subjects" aria-labelledby="subjects-title">
        <h2 id="subjects-title" data-i18n="study.subjectsTitle">Completed subjects</h2>
        <p class="section__intro" data-i18n="study.subjectsIntro">Subjects I have already completed. Grades are not published on this site.</p>
        <ul class="subject-list" data-subjects>
          <li data-i18n="common.loading">Loading...</li>
        </ul>
      </section>

      <section class="section" id="plans" aria-labelledby="plans-title">
        <h2 id="plans-title" data-i18n="study.plansTitle">Future plans</h2>
        <ul class="item-list">
          <li>
            <h3 data-i18n="study.planStudyTitle">Study</h3>
            <p data-i18n="study.planStudyText">Finish my bachelor's degree in Information Systems and keep improving my Kazakh and French.</p>
          </li>
          <li>
            <h3 data-i18n="study.planCareerTitle">Career</h3>
            <p data-i18n="study.planCareerText">Work as a business or systems analyst, or in front-end development, in a team that builds products people use every day.</p>
          </li>
          <li>
            <h3 data-i18n="study.planSkillsTitle">Skills</h3>
            <p data-i18n="study.planSkillsText">Get better at requirements, UML and databases, and add animated scenes to my 3D portfolio.</p>
          </li>
        </ul>
      </section>

    </div>
  </main>

  <div data-slot="footer"></div>
</body>
</html>
```

## projects.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>IS Portfolio | Diana Dzhadrinova</title>
  <meta name="description" content="Projects of Diana Dzhadrinova: personal and team projects in Information Systems, with technologies and her role in each.">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#ffddbd">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <script type="module" src="js/main.js"></script>
</head>
<body data-page="projects">
  <div data-slot="header"></div>

  <main id="main" tabindex="-1">
    <div class="container">

      <header class="page-head">
        <h1 data-i18n="projects.title">IS Portfolio</h1>
        <p class="page-head__lead" data-i18n="projects.lead">Personal and team projects. For team work I name the part I did myself.</p>
        <nav data-i18n-attr="aria-label:common.onThisPage" aria-label="On this page">
          <ul class="toc">
            <li><a href="#projects" data-i18n="projects.listTitle">Projects</a></li>
            <li><a href="#achievements" data-i18n="projects.achievementsTitle">Achievements</a></li>
          </ul>
        </nav>
      </header>

      <section class="section" id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title" data-i18n="projects.listTitle">Projects</h2>
        <ol class="project-list" data-projects>
          <li data-i18n="common.loading">Loading...</li>
        </ol>
      </section>

      <section class="section" id="achievements" aria-labelledby="achievements-title">
        <h2 id="achievements-title" data-i18n="projects.achievementsTitle">Achievements</h2>
        <ul class="item-list">
          <li>
            <h3 data-i18n="projects.ach1Title">A website in four languages</h3>
            <p data-i18n="projects.ach1Text">Planned, designed and built this personal website on my own, in English, Kazakh, Russian and French, and published it on free hosting.</p>
          </li>
          <li>
            <h3 data-i18n="projects.ach2Title">Team project presentations</h3>
            <p data-i18n="projects.ach2Text">Presented my parts of team projects at university: the business objectives and system functions of BeautyStore, and the requirements of the gym booking system.</p>
          </li>
        </ul>
      </section>

    </div>
  </main>

  <div data-slot="footer"></div>
</body>
</html>
```

## 3d.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>3D Portfolio | Diana Dzhadrinova</title>
  <meta name="description" content="3D scenes by Diana Dzhadrinova: living room, bathroom, Magic library and a Japanese house with a garden, plus the Magic library animation.">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#ffddbd">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <script type="module" src="js/main.js"></script>
</head>
<body data-page="works3d">
  <div data-slot="header"></div>

  <main id="main" tabindex="-1">
    <div class="container">

      <header class="page-head">
        <h1 data-i18n="works3d.title">3D Portfolio</h1>
        <p class="page-head__lead" data-i18n="works3d.lead">Interior scenes I modelled, lit and rendered myself. Use the buttons, the arrow keys or swipe to look through them.</p>
        <nav data-i18n-attr="aria-label:common.onThisPage" aria-label="On this page">
          <ul class="toc">
            <li><a href="#gallery" data-i18n="works3d.galleryTitle">Gallery</a></li>
            <li><a href="#animation" data-i18n="works3d.animationTitle">Magic library: animation</a></li>
          </ul>
        </nav>
      </header>

      <section class="section" id="gallery" aria-labelledby="gallery-title">
        <h2 id="gallery-title" data-i18n="works3d.galleryTitle">Gallery</h2>
        <div data-gallery="works3d" data-label-key="works3d.galleryLabel" data-thumbs-key="works3d.allWorks">
          <p class="note" data-i18n="common.loading">Loading...</p>
        </div>
      </section>

      <section class="section" id="animation" aria-labelledby="animation-title">
        <h2 id="animation-title" data-i18n="works3d.animationTitle">Magic library: animation</h2>
        <div class="video-block">
          <video controls muted playsinline preload="none" width="1280" height="720"
                 poster="assets/video/magic-library-poster.webp"
                 aria-describedby="animation-text"
                 data-i18n-attr="aria-label:works3d.videoLabel" aria-label="Magic library, 3D animation">
            <source src="assets/video/magic-library.mp4" type="video/mp4">
            <p data-i18n="works3d.videoFallback">Your browser cannot play this video.</p>
          </video>
          <div>
            <p id="animation-text" data-i18n="works3d.animationText">A short animation of my Magic library scene. The video does not start by itself and is muted at first: press Play to watch it.</p>
          </div>
        </div>
      </section>

    </div>
  </main>

  <div data-slot="footer"></div>
</body>
</html>
```

## hobbies.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hobbies and interests | Diana Dzhadrinova</title>
  <meta name="description" content="Hobbies and interests of Diana Dzhadrinova: gym, cello, 3D modelling, manga and manhwa, anime, k-pop and video games.">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#ffddbd">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <script type="module" src="js/main.js"></script>
</head>
<body data-page="hobbies">
  <div data-slot="header"></div>

  <main id="main" tabindex="-1">
    <div class="container">

      <header class="page-head">
        <h1 data-i18n="hobbies.title">Hobbies and interests</h1>
        <p class="page-head__lead" data-i18n="hobbies.lead">What I do when I am not studying.</p>
        <nav data-i18n-attr="aria-label:common.onThisPage" aria-label="On this page">
          <ul class="toc">
            <li><a href="#hobbies" data-i18n="hobbies.hobbiesTitle">Hobbies</a></li>
            <li><a href="#interests" data-i18n="hobbies.interestsTitle">Interests</a></li>
            <li><a href="#activities" data-i18n="hobbies.activitiesTitle">Activities</a></li>
            <li><a href="#photos" data-i18n="hobbies.photosTitle">Photos</a></li>
          </ul>
        </nav>
      </header>

      <section class="section" id="hobbies" aria-labelledby="hobbies-title">
        <h2 id="hobbies-title" data-i18n="hobbies.hobbiesTitle">Hobbies</h2>
        <ul class="item-list">
          <li>
            <h3 data-i18n="hobbies.gymTitle">Gym</h3>
            <p data-i18n="hobbies.gymText">Regular training keeps me focused and gives me energy for long study days.</p>
          </li>
          <li>
            <h3 data-i18n="hobbies.celloTitle">Cello</h3>
            <p data-i18n="hobbies.celloText">I play the cello. Practising an instrument taught me patience and attention to detail.</p>
          </li>
          <li>
            <h3 data-i18n="hobbies.modellingTitle">3D modelling</h3>
            <p data-i18n="hobbies.modellingText">I model and render interiors in 3ds Max. My scenes are on the 3D Portfolio page.</p>
            <p><a href="3d.html" data-i18n="hobbies.modellingLink">See my 3D works</a></p>
          </li>
        </ul>
      </section>

      <section class="section" id="interests" aria-labelledby="interests-title">
        <h2 id="interests-title" data-i18n="hobbies.interestsTitle">Interests</h2>
        <ul class="item-list">
          <li>
            <h3 data-i18n="hobbies.mangaTitle">Manga and manhwa</h3>
            <p data-i18n="hobbies.mangaText">I read Japanese manga and Korean manhwa, especially for the art and the long stories.</p>
          </li>
          <li>
            <h3 data-i18n="hobbies.animeTitle">Anime</h3>
            <p data-i18n="hobbies.animeText">I watch anime and keep track of what I have seen. That is where my AnimeTracker project came from.</p>
          </li>
          <li>
            <h3 data-i18n="hobbies.kpopTitle">K-pop</h3>
            <p data-i18n="hobbies.kpopText">K-pop is what I listen to most while studying and modelling.</p>
            <p><a href="contact.html" data-site-link="spotify" target="_blank" rel="noopener" data-i18n="hobbies.spotifyLink">My playlist on Spotify (opens in a new tab)</a></p>
          </li>
          <li>
            <h3 data-i18n="hobbies.gamesTitle">Video games</h3>
            <p data-i18n="hobbies.gamesText">I play video games to relax, and I like to notice how their worlds and interiors are designed.</p>
          </li>
        </ul>
      </section>

      <section class="section" id="activities" aria-labelledby="activities-title">
        <h2 id="activities-title" data-i18n="hobbies.activitiesTitle">Activities</h2>
        <ul class="item-list">
          <li>
            <h3 data-i18n="hobbies.languagesTitle">Learning languages</h3>
            <p data-i18n="hobbies.languagesText">I am learning Kazakh and French. Translating this site was part of the practice.</p>
          </li>
          <li>
            <h3 data-i18n="hobbies.teamTitle">Team projects</h3>
            <p data-i18n="hobbies.teamText">At university I often work in teams of four or five, where I take the analysis and requirements part.</p>
          </li>
        </ul>
      </section>

      <section class="section" id="photos" aria-labelledby="photos-title">
        <h2 id="photos-title" data-i18n="hobbies.photosTitle">Photos</h2>
        <div data-gallery="photos" data-label-key="hobbies.galleryLabel">
          <p class="note" data-i18n="common.loading">Loading...</p>
        </div>
      </section>

    </div>
  </main>

  <div data-slot="footer"></div>
</body>
</html>
```

## contact.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contact | Diana Dzhadrinova</title>
  <meta name="description" content="How to contact Diana Dzhadrinova: email, GitHub, LinkedIn and CV download.">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#ffddbd">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <script type="module" src="js/main.js"></script>
</head>
<body data-page="contact">
  <div data-slot="header"></div>

  <main id="main" tabindex="-1">
    <div class="container">

      <header class="page-head">
        <h1 data-i18n="contact.title">Contact</h1>
        <p class="page-head__lead" data-i18n="contact.lead">The quickest way to reach me is email. I usually answer within a few days.</p>
      </header>

      <section class="section" aria-labelledby="links-title">
        <h2 id="links-title" data-i18n="contact.linksTitle">Contact links</h2>
        <ul class="contact-list">
          <li>
            <span class="contact-list__label" data-i18n="contact.email">Email</span>
            <a href="contact.html" data-site-link="email" data-site-text>CHANGE-ME@example.com</a>
          </li>
          <li>
            <span class="contact-list__label" data-i18n="contact.github">GitHub</span>
            <a href="https://github.com/nyashkaaaa" data-site-link="github" data-site-text target="_blank" rel="noopener">github.com/nyashkaaaa</a>
          </li>
          <li>
            <span class="contact-list__label" data-i18n="contact.linkedin">LinkedIn</span>
            <a href="contact.html" data-site-link="linkedin" data-site-text target="_blank" rel="noopener">linkedin.com/in/CHANGE-ME</a>
          </li>
          <li>
            <span class="contact-list__label" data-i18n="contact.cv">CV</span>
            <a href="assets/cv/Diana-Dzhadrinova-CV.pdf" data-site-link="cv" download data-i18n="contact.cvLink">Download my CV (PDF)</a>
          </li>
        </ul>
        <p class="section__intro note" data-i18n="contact.note">I do not publish a phone number or a home address. Links to GitHub and LinkedIn open in a new tab.</p>
      </section>

    </div>
  </main>

  <div data-slot="footer"></div>
</body>
</html>
```

## privacy.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Privacy | Diana Dzhadrinova</title>
  <meta name="description" content="Privacy statement: this site keeps only your language and music settings in your own browser and uses no tracking.">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#ffddbd">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <script type="module" src="js/main.js"></script>
</head>
<body data-page="privacy">
  <div data-slot="header"></div>

  <main id="main" tabindex="-1">
    <div class="container">

      <header class="page-head">
        <h1 data-i18n="privacy.title">Privacy</h1>
        <p class="page-head__lead" data-i18n="privacy.lead">This site does not collect information about you. It only remembers two settings, and it keeps them in your own browser.</p>
      </header>

      <section class="section" aria-labelledby="stored-title">
        <h2 id="stored-title" data-i18n="privacy.storedTitle">What the site stores</h2>
        <ul class="item-list">
          <li>
            <h3 data-i18n="privacy.langTitle">Your language</h3>
            <p data-i18n="privacy.langText">Saved in your browser's local storage under the name "lang", so the welcome screen is not shown again and pages open in your language.</p>
          </li>
          <li>
            <h3 data-i18n="privacy.musicTitle">Your music settings</h3>
            <p data-i18n="privacy.musicText">Saved in local storage under the name "music": whether music is playing, the volume and mute. The playback position is kept in session storage only until you close the tab.</p>
          </li>
        </ul>
        <p data-i18n="privacy.storedNote">This data never leaves your device and I cannot see it. To delete it, clear the site data for this address in your browser settings.</p>
      </section>

      <section class="section" aria-labelledby="not-title">
        <h2 id="not-title" data-i18n="privacy.notTitle">What the site does not do</h2>
        <ul class="item-list">
          <li>
            <h3 data-i18n="privacy.noTrackingTitle">No tracking</h3>
            <p data-i18n="privacy.noTrackingText">No analytics, no advertising, no tracking pixels and no cookies set by this site.</p>
          </li>
          <li>
            <h3 data-i18n="privacy.noThirdTitle">Nothing from other services</h3>
            <p data-i18n="privacy.noThirdText">Fonts, music and images are stored on this site. There are no embedded players or widgets. GitHub, LinkedIn and Spotify open only when you click their links, and then their own privacy rules apply.</p>
          </li>
        </ul>
      </section>

      <section class="section" aria-labelledby="hosting-title">
        <h2 id="hosting-title" data-i18n="privacy.hostingTitle">Hosting</h2>
        <p data-i18n="privacy.hostingText">The site is hosted by InfinityFree. Like any web server, it may keep technical logs, and it may set a short security cookie to check that a visitor is not a bot. I do not use this data.</p>
      </section>

      <section class="section" aria-labelledby="privacy-contact-title">
        <h2 id="privacy-contact-title" data-i18n="privacy.contactTitle">Questions</h2>
        <p data-i18n="privacy.contactText">If you have a question about privacy on this site, write to me by email.</p>
        <p><a class="link-strong" href="contact.html" data-site-link="email" data-site-text>CHANGE-ME@example.com</a></p>
        <p class="note" data-i18n="privacy.updated">Last updated: December 2026.</p>
      </section>

    </div>
  </main>

  <div data-slot="footer"></div>
</body>
</html>
```

## 404.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found | Diana Dzhadrinova</title>
  <meta name="description" content="This page does not exist.">
  <meta name="robots" content="noindex">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#ffddbd">
  <link rel="icon" href="data:,">
  <!-- Absolute paths: Apache serves this page for any missing address, at any depth. -->
  <link rel="stylesheet" href="/css/tokens.css">
  <link rel="stylesheet" href="/css/layout.css">
  <link rel="stylesheet" href="/css/components.css">
  <script type="module" src="/js/main.js"></script>
</head>
<body data-page="notFound">
  <div data-slot="header"></div>

  <main id="main" tabindex="-1">
    <div class="container not-found">
      <h1 data-i18n="notFound.title">Page not found</h1>
      <p class="page-head__lead" data-i18n="notFound.text">This address does not exist on the site. It may have moved, or the link has a typo.</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="/index.html" data-i18n="notFound.home">Go to the home page</a>
      </div>
    </div>
  </main>

  <div data-slot="footer"></div>
</body>
</html>
```

## .htaccess

```apache
# Apache settings for InfinityFree (NFR-05, NFR-06, report 3.5).

Options -Indexes
AddDefaultCharset UTF-8
DirectoryIndex index.html

# ---------- HTTP to HTTPS (NFR-05) ----------
# InfinityFree sits behind a proxy, so X-Forwarded-Proto is checked as well as HTTPS.
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>

# ---------- Error page ----------
ErrorDocument 404 /404.html

# ---------- Files that are not part of the public site ----------
RedirectMatch 404 ^/(tools|docs|\.git)(/|$)
<FilesMatch "^(README|AGENTS)\.md$|\.(mmd|puml)$">
  Require all denied
</FilesMatch>

# ---------- Types and charset ----------
<IfModule mod_mime.c>
  AddType application/json .json
  AddType text/javascript .js
  AddType image/webp .webp
  AddType font/woff2 .woff2
  AddType video/mp4 .mp4
  AddType audio/mpeg .mp3
  AddCharset UTF-8 .html .css .js .json .md
</IfModule>

# ---------- Security headers ----------
<IfModule mod_headers.c>
  Header always set Strict-Transport-Security "max-age=31536000"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "DENY"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  # Everything comes from this site: no CDN, no inline scripts or styles.
  Header always set Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
</IfModule>

# ---------- Caching (NFR-06) ----------
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresDefault "access plus 1 hour"
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType application/json "access plus 1 hour"
  ExpiresByType text/css "access plus 1 week"
  ExpiresByType text/javascript "access plus 1 week"
  ExpiresByType image/webp "access plus 1 month"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType video/mp4 "access plus 1 month"
  ExpiresByType audio/mpeg "access plus 1 month"
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/json image/svg+xml
</IfModule>
```

## css/tokens.css

```css
/* Design tokens (report 3.10). Change the look of the whole site here. */

@font-face {
  font-family: "Anton";
  src: url("../assets/fonts/Anton-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Noto Serif";
  src: url("../assets/fonts/NotoSerif-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Noto Serif";
  src: url("../assets/fonts/NotoSerif-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

:root {
  /* Colours from the report */
  --pink: #fa94c4;
  --rose: #f494b5;
  --cream: #ffddbd;
  --brown: #8c6551;
  --dark-brown: #725349;

  /* Added: darker ink for text on pink and for the focus ring.
     Dark brown on pink is only 3.31:1, ink on pink is 5.34:1, ink on cream 8.64:1. */
  --ink: #4e362e;

  /* Roles */
  --color-bg: var(--cream);
  --color-text: var(--dark-brown);
  --color-heading: var(--ink);
  --color-border: var(--brown);      /* 3.99:1 on cream: fine for borders, not for text */
  --color-accent: var(--pink);
  --color-accent-2: var(--rose);
  --color-on-accent: var(--ink);
  --color-strong-bg: var(--dark-brown);
  --color-on-strong: var(--cream);   /* 5.36:1 */
  --color-focus: var(--ink);

  /* Fonts. Anton may miss some Kazakh letters; the browser then falls back
     glyph by glyph to the next condensed font in the list (report 3.10, NFR-08). */
  --font-display: "Anton", "Arial Narrow", "Liberation Sans Narrow", "Noto Serif", serif;
  --font-body: "Noto Serif", Georgia, "Times New Roman", serif;
  --display-weight: 400;

  /* Type scale */
  --fs-small: 0.875rem;
  --fs-body: 1.0625rem;
  --fs-lead: 1.25rem;
  --fs-h3: 1.375rem;
  --fs-h2: clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem);
  --fs-h1: clamp(2.75rem, 1.6rem + 5vw, 5.5rem);
  --fs-name: clamp(3rem, 1rem + 6.5vw, 7rem);
  --lh-body: 1.6;
  --lh-tight: 1.02;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4.5rem;

  /* Sizes */
  --container: 75rem;
  --gutter: clamp(1rem, 4vw, 2.5rem);
  --tap: 44px;
  --border: 2px;
  --radius: 0;
  --header-h: 4.5rem;

  /* Motion: only short fades */
  --fade: 180ms ease-out;
}

/* Anton has no Kazakh letters (and the usual Google Fonts build has no Cyrillic at all), so
   Kazakh and Russian headings use bold Noto Serif instead of mixing two fonts in one word (NFR-08).
   If you download an Anton build that covers Cyrillic and ә ғ қ ң ө ұ ү һ і, delete this block. */
:root:lang(kk),
:root:lang(ru) {
  --font-display: "Noto Serif", Georgia, "Times New Roman", serif;
  --display-weight: 700;
  --fs-name: clamp(2.25rem, 0.8rem + 5.5vw, 6rem);
  --fs-h1: clamp(2.25rem, 1.2rem + 4vw, 4.5rem);
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --fade: 0ms linear;
  }
}
```

## css/layout.css

```css
/* Base styles, page grid, header, menu, footer. One breakpoint: 768px (report 3.2). */

*,
*::before,
*::after {
  box-sizing: border-box;
  border-radius: var(--radius);
}

html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  scroll-padding-top: var(--space-5);
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  overflow-x: hidden;
}

body.is-locked {
  overflow: hidden;
}

img,
video {
  display: block;
  max-width: 100%;
  height: auto;
}

h1,
h2,
h3 {
  margin: 0 0 var(--space-4);
  color: var(--color-heading);
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  line-height: var(--lh-tight);
  text-transform: uppercase;
  letter-spacing: 0.01em;
  overflow-wrap: break-word;
}

h1 {
  font-size: var(--fs-h1);
}

h2 {
  font-size: var(--fs-h2);
}

h3 {
  font-size: var(--fs-h3);
  letter-spacing: 0.02em;
}

p {
  margin: 0 0 var(--space-4);
  max-width: 68ch;
}

ul,
ol {
  margin: 0;
  padding: 0;
}

a {
  color: var(--color-heading);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

a:hover {
  text-decoration-thickness: 3px;
}

:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}

[hidden] {
  display: none !important;
}

.visually-hidden {
  position: absolute !important;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* Skip link (NFR-03) */
.skip-link {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  z-index: 100;
  padding: var(--space-3) var(--space-4);
  background: var(--color-strong-bg);
  color: var(--color-on-strong);
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: none;
}

/* Container */
.container {
  width: 100%;
  max-width: var(--container);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

main {
  flex: 1 0 auto;
  padding-block: var(--space-7) var(--space-8);
}

main:focus {
  outline: none;
}

/* ---------- Header ---------- */
.site-header {
  border-bottom: var(--border) solid var(--color-heading);
  background: var(--color-bg);
}

.site-header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-5);
  min-height: var(--header-h);
  padding: var(--space-3) var(--gutter);
}

.brand {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
  color: var(--color-heading);
  font-weight: 700;
  font-size: 0.9375rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
}

.brand__short {
  display: none;
}

.site-nav {
  flex: 1 1 auto;
}

.site-nav__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-1);
  list-style: none;
}

.site-nav__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--tap);
  min-height: var(--tap);
  padding-inline: var(--space-2);
  color: var(--color-text);
  text-decoration: none;
  white-space: nowrap;
}

.site-nav__link:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
}

.site-nav__link[aria-current="page"] {
  color: var(--color-heading);
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 3px;
  text-decoration-color: var(--color-heading);
}

.site-header__tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3) var(--space-5);
  margin-left: auto;
}

.site-header .lang-current,
.site-header .menu-toggle {
  display: none;
}

/* ---------- Full-screen menu (below 768px) ---------- */
.menu {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  padding: var(--space-3) var(--gutter) var(--space-7);
  overflow-y: auto;
  background: var(--color-bg);
  animation: fade-in var(--fade);
}

.menu__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: calc(var(--header-h) - var(--space-3));
}

.menu__list {
  list-style: none;
}

.menu__link {
  display: flex;
  align-items: center;
  min-height: 3.5rem;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-heading);
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: 1.75rem;
  text-transform: uppercase;
  text-decoration: none;
}

.menu__link[aria-current="page"] {
  text-decoration: underline;
  text-decoration-thickness: 3px;
}

.menu__label {
  margin-bottom: var(--space-3);
  color: var(--color-text);
  font-family: var(--font-body);
  font-size: var(--fs-small);
  font-weight: 700;
  letter-spacing: 0.08em;
}

/* ---------- Page heading and in-page links ---------- */
.page-head {
  margin-bottom: var(--space-7);
}

.page-head__lead {
  font-size: var(--fs-lead);
}

.toc {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  margin-top: var(--space-5);
  list-style: none;
}

.toc a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--tap);
  min-height: var(--tap);
  font-weight: 700;
}

.section {
  margin-top: var(--space-8);
  padding-top: var(--space-5);
  border-top: var(--border) solid var(--color-heading);
}

.section:first-of-type {
  margin-top: 0;
}

.section__intro {
  margin-bottom: var(--space-6);
}

/* Two columns of text, as in the "About me" wireframe */
.columns-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
}

/* ---------- Footer ---------- */
.site-footer {
  flex-shrink: 0;
  background: var(--color-accent);
  color: var(--color-on-accent);
  border-top: var(--border) solid var(--color-heading);
}

.site-footer__inner {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-3) var(--space-6);
  padding-block: var(--space-5);
}

.site-footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-5);
  list-style: none;
}

.site-footer__links a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--tap);
  min-height: var(--tap);
  color: var(--color-on-accent);
  font-weight: 700;
}

.site-footer__note {
  align-self: center;
  margin: 0;
  font-size: var(--fs-small);
}

.site-footer__credits {
  grid-column: 1 / -1;
  margin: 0;
  max-width: none;
  font-size: var(--fs-small);
}

/* Status message, e.g. "could not load the language" */
.status {
  position: fixed;
  left: var(--gutter);
  right: var(--gutter);
  bottom: var(--space-4);
  z-index: 60;
  max-width: 32rem;
  margin: 0;
  padding: var(--space-3) var(--space-4);
  border: var(--border) solid var(--color-heading);
  background: var(--color-bg);
  color: var(--color-heading);
  animation: fade-in var(--fade);
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* ---------- Below 768px ---------- */
@media (max-width: 767.98px) {
  main {
    padding-block: var(--space-6) var(--space-7);
  }

  .site-header__inner {
    flex-wrap: nowrap;
    gap: var(--space-2);
  }

  .brand {
    margin-right: auto;
  }

  .brand__full {
    display: none;
  }

  .brand__short {
    display: inline;
  }

  .site-header .site-nav,
  .site-header .lang-switch,
  .site-header .player__volume,
  .site-header .player__mute {
    display: none;
  }

  .site-header__tools {
    flex-wrap: nowrap;
    gap: var(--space-2);
    margin-left: 0;
  }

  .site-header .lang-current,
  .site-header .menu-toggle {
    display: inline-flex;
  }

  .columns-2 {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .site-footer__inner {
    grid-template-columns: 1fr;
  }
}

/* The menu exists only on small screens */
@media (min-width: 768px) {
  .menu {
    display: none !important;
  }
}
```

## css/components.css

```css
/* Components: buttons, language switcher, music player, home, gallery,
   video, projects, lists, welcome screen. */

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--tap);
  min-height: var(--tap);
  padding: var(--space-2) var(--space-5);
  border: var(--border) solid var(--color-heading);
  background: transparent;
  color: var(--color-heading);
  font: inherit;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
}

.btn--primary {
  background: var(--color-strong-bg);
  border-color: var(--color-strong-bg);
  color: var(--color-on-strong);
}

.btn--primary:hover {
  background: var(--ink);
  border-color: var(--ink);
  text-decoration: none;
}

.btn--small {
  padding-inline: var(--space-3);
  font-size: var(--fs-small);
}

.btn-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4) var(--space-6);
  margin-top: var(--space-6);
}

.link-strong {
  display: inline-flex;
  align-items: center;
  min-width: var(--tap);
  min-height: var(--tap);
  font-weight: 700;
}

/* ---------- Language switcher ---------- */
.lang-switch {
  display: flex;
  gap: var(--space-1);
}

.lang-switch__btn {
  min-width: var(--tap);
  min-height: var(--tap);
  padding: 0 var(--space-2);
  border: 1px solid var(--color-heading);
  background: transparent;
  color: var(--color-heading);
  font: inherit;
  font-size: var(--fs-small);
  font-weight: 700;
  cursor: pointer;
}

.lang-switch__btn[aria-pressed="true"] {
  background: var(--color-accent);
  border-width: var(--border);
  color: var(--color-on-accent);
}

.menu .lang-switch {
  gap: var(--space-2);
}

.menu .lang-switch__btn {
  flex: 1 1 0;
  min-height: 3rem;
}

/* ---------- Music player ---------- */
.player {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.player__toggle {
  position: relative;
  width: var(--tap);
  height: var(--tap);
  padding: 0;
  border: 1px solid var(--color-heading);
  background: transparent;
  cursor: pointer;
}

/* Play triangle drawn with borders, no icon library */
.player__toggle::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  border-style: solid;
  border-width: 8px 0 8px 13px;
  border-color: transparent transparent transparent var(--color-heading);
  transform: translate(-40%, -50%);
}

/* Pause: two bars */
.player__toggle[data-state="playing"]::before {
  width: 12px;
  height: 16px;
  border-width: 0 4px;
  border-color: var(--color-heading);
  transform: translate(-50%, -50%);
}

.player__volume {
  display: flex;
  align-items: center;
}

.player__range {
  width: 7.5rem;
  height: var(--tap);
  margin: 0;
  background: transparent;
  accent-color: var(--color-heading);
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}

.player__range::-webkit-slider-runnable-track {
  height: 2px;
  background: var(--color-heading);
}

.player__range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 22px;
  margin-top: -10px;
  border: 0;
  background: var(--color-heading);
}

.player__range::-moz-range-track {
  height: 2px;
  background: var(--color-heading);
}

.player__range::-moz-range-thumb {
  width: 14px;
  height: 22px;
  border: 0;
  background: var(--color-heading);
}

.player__mute[aria-pressed="true"] {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.menu .player__range {
  flex: 1 1 auto;
  width: auto;
}

/* ---------- Home ---------- */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: var(--space-7);
  align-items: start;
}

.hero__name {
  margin-bottom: var(--space-5);
  font-size: var(--fs-name);
  line-height: 0.95;
}

.hero__name span {
  display: block;
}

.hero__intro {
  font-size: var(--fs-lead);
}

.hero__photo {
  margin: 0;
  border: var(--border) solid var(--color-heading);
  background: var(--color-accent);
}

.hero__photo img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

/* Numbered full-width rows instead of cards */
.page-rows {
  list-style: none;
  border-top: var(--border) solid var(--color-heading);
}

.page-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1.2fr) minmax(0, 1.6fr) auto;
  gap: var(--space-4);
  align-items: center;
  min-height: 5rem;
  padding-block: var(--space-4);
  border-bottom: var(--border) solid var(--color-heading);
  color: var(--color-text);
  text-decoration: none;
}

.page-row__num {
  color: var(--color-heading);
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: 2rem;
  line-height: 1;
}

.page-row__title {
  color: var(--color-heading);
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: 1.75rem;
  line-height: 1.1;
  text-transform: uppercase;
}

.page-row__text {
  margin: 0;
}

.page-row__open {
  color: var(--color-heading);
  font-weight: 700;
  font-size: var(--fs-small);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.page-row:hover .page-row__title {
  text-decoration: underline;
  text-decoration-thickness: 3px;
  text-underline-offset: 0.15em;
}

/* ---------- Gallery (FR-10) ---------- */
.gallery {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: var(--space-5) var(--space-6);
}

.gallery:focus-visible {
  outline-offset: 8px;
}

.gallery__stage {
  position: relative;
  margin: 0;
  border: var(--border) solid var(--color-heading);
  background: var(--color-strong-bg);
  touch-action: pan-y;
  user-select: none;
}

.gallery__img {
  width: 100%;
  -webkit-user-drag: none;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  animation: fade-in var(--fade);
}

.gallery__counter {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  margin: 0;
  padding: var(--space-1) var(--space-3);
  border: 1px solid var(--color-heading);
  background: var(--color-bg);
  color: var(--color-heading);
  font-weight: 700;
  font-size: var(--fs-small);
}

.gallery__nav {
  position: absolute;
  top: 50%;
  width: var(--tap);
  height: var(--tap);
  padding: 0;
  border: 1px solid var(--color-heading);
  background: var(--color-bg);
  color: var(--color-heading);
  font: inherit;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transform: translateY(-50%);
}

.gallery__nav--prev {
  left: var(--space-3);
}

.gallery__nav--next {
  right: var(--space-3);
}

.gallery__info h3 {
  font-size: clamp(1.375rem, 0.9rem + 1.4vw, 2.25rem);
  margin-bottom: var(--space-2);
  overflow-wrap: normal;
  hyphens: auto;
}

.gallery__subtitle {
  font-style: italic;
}

.gallery__meta {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--space-1) var(--space-4);
  margin: var(--space-5) 0 0;
}

.gallery__meta dt {
  font-size: var(--fs-small);
}

.gallery__meta dd {
  margin: 0;
  color: var(--color-heading);
  font-weight: 700;
}

.gallery__credit {
  font-size: var(--fs-small);
}

.gallery__thumbs-title {
  grid-column: 1 / -1;
  margin: var(--space-4) 0 0;
  font-size: var(--fs-h3);
}

.gallery__thumbs {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(7.5rem, 1fr));
  gap: var(--space-3);
  list-style: none;
}

.gallery__thumb {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--color-border);
  background: var(--color-strong-bg);
  cursor: pointer;
}

.gallery__thumb img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.gallery__thumb[aria-current="true"] {
  outline: 4px solid var(--color-heading);
  outline-offset: 2px;
}

.gallery__thumb[aria-current="true"]:focus-visible {
  outline-color: var(--color-focus);
  outline-width: 6px;
}

/* ---------- Video ---------- */
.video-block {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: var(--space-6);
}

.video-block video {
  width: 100%;
  aspect-ratio: 16 / 9;
  border: var(--border) solid var(--color-heading);
  background: var(--color-strong-bg);
}

/* ---------- Plain item lists (hobbies, achievements, plans) ---------- */
.item-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 var(--space-6);
  list-style: none;
}

.item-list > li {
  padding-block: var(--space-4) var(--space-3);
  border-top: 1px solid var(--color-border);
}

.item-list h3 {
  margin-bottom: var(--space-2);
}

.item-list p {
  margin-bottom: var(--space-2);
}

/* ---------- Subjects (FR-06) ---------- */
.subject-list {
  columns: 2;
  column-gap: var(--space-6);
  list-style: none;
}

.subject-list li {
  break-inside: avoid;
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.facts {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: var(--space-2) var(--space-6);
  margin: 0 0 var(--space-5);
}

.facts dt {
  font-weight: 700;
  color: var(--color-heading);
}

.facts dd {
  margin: 0;
}

/* ---------- Projects (FR-08) ---------- */
.project-list {
  list-style: none;
  border-top: var(--border) solid var(--color-heading);
}

.project {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: var(--space-3) var(--space-6);
  padding-block: var(--space-5);
  border-bottom: var(--border) solid var(--color-heading);
}

.project h3 {
  font-size: var(--fs-h2);
  margin-bottom: var(--space-3);
}

.project__type {
  margin-bottom: var(--space-2);
  font-size: var(--fs-small);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.project__meta {
  display: grid;
  gap: var(--space-1);
  margin: 0;
}

.project__meta dt {
  font-size: var(--fs-small);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.project__meta dd {
  margin: 0 0 var(--space-3);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  list-style: none;
}

.tags li {
  padding: 0 var(--space-2);
  border: 1px solid var(--color-border);
  font-size: var(--fs-small);
}

/* ---------- Contact rows ---------- */
.contact-list {
  list-style: none;
  border-top: var(--border) solid var(--color-heading);
}

.contact-list li {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  gap: var(--space-4);
  align-items: center;
  min-height: 4.5rem;
  padding-block: var(--space-3);
  border-bottom: var(--border) solid var(--color-heading);
}

.contact-list__label {
  font-weight: 700;
  font-size: var(--fs-small);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.contact-list a {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
  font-size: var(--fs-lead);
  overflow-wrap: anywhere;
}

/* ---------- Loading and empty states ---------- */
.note {
  font-size: var(--fs-small);
  font-style: italic;
}

/* ---------- Welcome screen (FR-01) ---------- */
.welcome {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-6) var(--gutter);
  overflow-y: auto;
  background: var(--color-accent);
  color: var(--color-on-accent);
  text-align: center;
}

.welcome__greeting {
  min-height: 1.1em;
  font-weight: 400;
  margin: 0 0 var(--space-3);
  color: var(--color-on-accent);
  font-family: var(--font-display);
  font-size: clamp(4rem, 2rem + 10vw, 9rem);
  line-height: 1.05;
  text-transform: none;
}

.welcome__word {
  display: inline-block;
  animation: fade-in 400ms ease-out;
}

.welcome__all {
  margin: 0 auto var(--space-6);
}

.welcome__choices {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  list-style: none;
}

.welcome__btn {
  min-width: 10rem;
  min-height: 3rem;
  background: var(--color-bg);
  border-color: var(--color-on-accent);
  color: var(--color-on-accent);
}

.welcome__btn:hover {
  background: var(--color-on-accent);
  color: var(--color-bg);
}

@media (prefers-reduced-motion: reduce) {
  .welcome__word,
  .gallery__img,
  .menu,
  .status {
    animation: none;
  }
}

/* ---------- 404 ---------- */
.not-found {
  padding-block: var(--space-7);
}

/* ---------- Below 768px ---------- */
@media (max-width: 767.98px) {
  .hero {
    grid-template-columns: 1fr;
    gap: var(--space-5);
  }

  .hero__photo {
    order: 2;
  }

  .hero__text {
    display: contents;
  }

  .hero__name {
    order: 1;
  }

  .hero__intro {
    order: 1;
  }

  .hero .btn-row {
    order: 3;
    margin-top: 0;
  }

  .hero .btn--primary {
    flex: 1 1 100%;
  }

  .page-row {
    grid-template-columns: 3rem minmax(0, 1fr);
    gap: var(--space-1) var(--space-3);
    min-height: 4rem;
  }

  .page-row__num {
    font-size: 1.5rem;
  }

  .page-row__title {
    font-size: 1.375rem;
  }

  .page-row__text,
  .page-row__open {
    display: none;
  }

  .gallery,
  .video-block,
  .project {
    grid-template-columns: 1fr;
  }

  .item-list {
    grid-template-columns: 1fr;
  }

  .subject-list {
    columns: 1;
  }

  .facts {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .facts dd {
    margin-bottom: var(--space-3);
  }

  .contact-list li {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .welcome__choices {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    max-width: 22rem;
  }

  .welcome__btn {
    width: 100%;
  }
}
```

## js/main.js

```javascript
// Entry point for every page (report 3.4). Always starts Layout, I18nService and MusicPlayer,
// then only the modules the current page needs, so pages without a gallery do not load gallery code.
// The page is named by <body data-page="...">.

import { Layout } from './layout.js';
import { resolveInitial, setLanguage, DEFAULT_LANG } from './i18n.js';
import { player } from './player.js';

const page = document.body.dataset.page || 'other';

const PAGE_MODULES = {
  study: async () => (await import('./content.js')).SubjectList.init(),
  projects: async () => (await import('./projects.js')).ProjectList.init(),
  works3d: async () => (await import('./gallery.js')).initGalleries(),
  hobbies: async () => (await import('./gallery.js')).initGalleries(),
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

  player.init();

  if (firstVisit && page === 'home') {
    const { WelcomeScreen } = await import('./welcome.js');
    if (WelcomeScreen.init()) WelcomeScreen.show();
  }

  const pageModule = PAGE_MODULES[page];
  if (pageModule) await pageModule();
}

start();
```

## js/layout.js

```javascript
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
```

## js/welcome.js

```javascript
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
```

## js/i18n.js

```javascript
// I18nService (FR-02, NFR-07, NFR-08, report 3.6).
// Chooses the language, loads the JSON dictionary once, replaces every [data-i18n] text and
// every attribute listed in [data-i18n-attr], sets <html lang>, the title and the description,
// saves the choice, adds ?lang= to internal links and marks the active language buttons.

import { SettingsStore } from './settings.js';

// To add a language: add its code here, add i18n/<code>.json, add "lang.<code>.*" keys to every file.
export const LANGUAGES = ['kk', 'ru', 'en', 'fr'];
export const DEFAULT_LANG = 'en';

const cache = new Map();
let current = null;
let statusTimer = 0;

function isSupported(code) {
  return LANGUAGES.includes(code);
}

function dictionaryUrl(code) {
  return new URL(`../i18n/${code}.json`, import.meta.url);
}

async function loadDictionary(code) {
  if (cache.has(code)) return cache.get(code);
  const response = await fetch(dictionaryUrl(code), { credentials: 'same-origin' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  cache.set(code, data);
  return data;
}

function format(text, vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/**
 * Translate a key. Returns null when the key is unknown, so callers can keep the
 * English fallback text that is already in the HTML.
 */
export function t(key, vars) {
  const dict = cache.get(current);
  const fallback = cache.get(DEFAULT_LANG);
  const text = (dict && dict[key]) ?? (fallback && fallback[key]);
  return typeof text === 'string' ? format(text, vars) : null;
}

export function getLanguage() {
  return current || DEFAULT_LANG;
}

/** Replace texts and attributes inside root (document by default). */
export function apply(root = document) {
  if (!current) return;

  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const text = t(el.dataset.i18n);
    if (text !== null) el.textContent = text;
  });

  // Format: data-i18n-attr="alt:gallery.prev;aria-label:nav.label"
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((part) => part.trim());
      if (!attr || !key) return;
      const text = t(key);
      if (text !== null) el.setAttribute(attr, text);
    });
  });
}

function applyMeta() {
  const page = document.body.dataset.page;
  if (!page) return;
  const title = t(`meta.${page}.title`);
  const description = t(`meta.${page}.description`);
  if (title) document.title = title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta && description) meta.setAttribute('content', description);
}

function isInternalPage(anchor) {
  const raw = anchor.getAttribute('href');
  if (!raw || raw.startsWith('#') || anchor.hasAttribute('download')) return null;
  let url;
  try {
    url = new URL(raw, window.location.href);
  } catch {
    return null;
  }
  if (url.protocol !== window.location.protocol || url.host !== window.location.host) return null;
  if (!/(\.html|\/)$/.test(url.pathname)) return null;
  return url;
}

/** Links between pages keep the language with ?lang=xx (report 3.5). */
function updateLinks(code) {
  document.querySelectorAll('a[href]').forEach((anchor) => {
    const url = isInternalPage(anchor);
    if (!url) return;
    url.searchParams.set('lang', code);
    anchor.setAttribute('href', url.pathname + url.search + url.hash);
  });
}

function updateAddressBar(code) {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.get('lang') === code) return;
    url.searchParams.set('lang', code);
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  } catch {
    // file:// or a sandboxed frame: not important.
  }
}

function markButtons(code) {
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === code));
  });
  document.querySelectorAll('[data-lang-current]').forEach((el) => {
    const label = t(`lang.${code}.short`);
    if (label) el.textContent = label;
  });
}

/** Short message in the status box rendered by layout.js. */
export function showStatus(key) {
  const box = document.querySelector('[data-status]');
  if (!box) return;
  const text = t(key);
  if (text) box.textContent = text;
  box.hidden = false;
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => {
    box.hidden = true;
  }, 6000);
}

/**
 * Language for this page view, in the order of report 3.6:
 * 1. ?lang= in the address, 2. saved choice, 3. none (first visit).
 */
export function resolveInitial() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isSupported(fromUrl)) return { code: fromUrl, source: 'url' };
  const saved = SettingsStore.getLang();
  if (isSupported(saved)) return { code: saved, source: 'saved' };
  return { code: DEFAULT_LANG, source: 'none' };
}

/**
 * Switch the whole page to a language without reloading (AC-04).
 * Called by the welcome screen and by the header switcher.
 * @returns {Promise<boolean>} false when the dictionary could not be loaded.
 */
export async function setLanguage(code, { save = true } = {}) {
  const next = isSupported(code) ? code : DEFAULT_LANG;
  try {
    await loadDictionary(next);
  } catch {
    // Keep the current language and say so (sequence diagram, "request fails").
    showStatus('status.langError');
    return false;
  }

  current = next;
  document.documentElement.lang = next;
  apply(document);
  applyMeta();
  markButtons(next);
  updateLinks(next);

  if (save) {
    SettingsStore.setLang(next);
    updateAddressBar(next);
  }

  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: next } }));
  return true;
}
```

## js/settings.js

```javascript
// SettingsStore: the only data the site keeps, and only in the visitor's own browser
// (FR-02, FR-11, FR-14). Keys: localStorage "lang" and "music", sessionStorage "music-pos".
// Every call is wrapped in try/catch: storage can be disabled (private mode, strict settings).

const LANG_KEY = 'lang';
const MUSIC_KEY = 'music';
const POSITION_KEY = 'music-pos';

const DEFAULT_MUSIC = Object.freeze({ playing: false, volume: 40, muted: false });

function read(storage, key) {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function write(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch {
    // Storage is unavailable: the site still works, it just forgets the setting.
  }
}

function local() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function session() {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export const SettingsStore = {
  getLang() {
    const store = local();
    return store ? read(store, LANG_KEY) : null;
  },

  setLang(code) {
    const store = local();
    if (store) write(store, LANG_KEY, code);
  },

  getMusic() {
    const store = local();
    const raw = store ? read(store, MUSIC_KEY) : null;
    if (!raw) return { ...DEFAULT_MUSIC };
    try {
      const data = JSON.parse(raw);
      const volume = Number(data.volume);
      return {
        playing: data.playing === true,
        volume: Number.isFinite(volume) ? Math.min(100, Math.max(0, Math.round(volume))) : DEFAULT_MUSIC.volume,
        muted: data.muted === true,
      };
    } catch {
      return { ...DEFAULT_MUSIC };
    }
  },

  setMusic(state) {
    const store = local();
    if (!store) return;
    const clean = {
      playing: state.playing === true,
      volume: Math.min(100, Math.max(0, Math.round(Number(state.volume) || 0))),
      muted: state.muted === true,
    };
    write(store, MUSIC_KEY, JSON.stringify(clean));
  },

  // Playback position is kept only for the current visit (sessionStorage).
  getPosition() {
    const store = session();
    const value = store ? Number(read(store, POSITION_KEY)) : 0;
    return Number.isFinite(value) && value > 0 ? value : 0;
  },

  setPosition(seconds) {
    const store = session();
    if (store) write(store, POSITION_KEY, String(Math.max(0, seconds)));
  },
};
```

## js/player.js

```javascript
// MusicPlayer (FR-11, NFR-06, AC-15, AC-16).
// Nothing plays and nothing downloads until the visitor presses Play: the <audio> element
// and its src are created only then. State (playing, volume, muted) is saved in localStorage,
// the position in sessionStorage, so the music continues on the next page.

import { SettingsStore } from './settings.js';
import { apply } from './i18n.js';

// TODO: add a freely licensed track (CC0 or similar) here and credit it in the footer.
const TRACK_URL = new URL('../assets/audio/background.mp3', import.meta.url);

class MusicPlayer {
  constructor() {
    this.audio = null;
    this.state = SettingsStore.getMusic();
    this.waitingForGesture = false;
    this.lastPositionSave = 0;
  }

  init() {
    document.addEventListener('click', (event) => {
      if (event.target.closest('[data-player-toggle]')) this.toggle();
      else if (event.target.closest('[data-player-mute]')) this.toggleMute();
    });

    document.addEventListener('input', (event) => {
      const range = event.target.closest('[data-player-volume]');
      if (range) this.setVolume(Number(range.value));
    });

    document.addEventListener('langchange', () => this.render());
    window.addEventListener('pagehide', () => this.savePosition(true));

    this.render();

    // Music was playing on the previous page (AC-16).
    if (this.state.playing) this.resume();
  }

  ensureAudio() {
    if (this.audio) return this.audio;
    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = true;
    const start = SettingsStore.getPosition();
    if (start > 0) {
      audio.addEventListener(
        'loadedmetadata',
        () => {
          if (start < audio.duration) audio.currentTime = start;
        },
        { once: true },
      );
    }
    audio.addEventListener('timeupdate', () => this.savePosition(false));
    // Keep the buttons right when the system media keys pause or play the track.
    audio.addEventListener('play', () => this.render());
    audio.addEventListener('pause', () => this.render());
    audio.src = TRACK_URL.href;
    this.audio = audio;
    this.applyVolume();
    return audio;
  }

  applyVolume() {
    if (!this.audio) return;
    // iOS Safari ignores .volume (hardware buttons only); mute still works there.
    this.audio.volume = this.state.volume / 100;
    this.audio.muted = this.state.muted;
  }

  async play() {
    const audio = this.ensureAudio();
    this.waitingForGesture = false;
    try {
      await audio.play();
      this.state.playing = true;
    } catch (error) {
      this.state.playing = false;
      if (error && error.name !== 'NotAllowedError' && error.name !== 'AbortError') {
        // File missing or unsupported: stay paused.
        this.audio = null;
      }
    }
    this.save();
    this.render();
  }

  pause() {
    if (this.audio) this.audio.pause();
    this.savePosition(true);
    this.state.playing = false;
    this.waitingForGesture = false;
    this.save();
    this.render();
  }

  toggle() {
    if (this.state.playing && this.audio && !this.audio.paused) this.pause();
    else this.play();
  }

  /**
   * Try to continue after a page change. Most browsers block sound before the visitor
   * interacts with the new page; then playback resumes on the first click or key press.
   */
  async resume() {
    const audio = this.ensureAudio();
    try {
      await audio.play();
      this.render();
    } catch {
      this.waitingForGesture = true;
      this.render();
      const onGesture = (event) => {
        document.removeEventListener('pointerdown', onGesture, true);
        document.removeEventListener('keydown', onGesture, true);
        if (!this.waitingForGesture) return;
        // A click on the play button itself is handled by toggle().
        if (event.target.closest && event.target.closest('[data-player-toggle]')) return;
        this.play();
      };
      document.addEventListener('pointerdown', onGesture, true);
      document.addEventListener('keydown', onGesture, true);
    }
  }

  setVolume(value) {
    this.state.volume = Math.min(100, Math.max(0, Math.round(value)));
    if (this.state.volume > 0 && this.state.muted) this.state.muted = false;
    this.applyVolume();
    this.save();
    this.render();
  }

  toggleMute() {
    this.state.muted = !this.state.muted;
    this.applyVolume();
    this.save();
    this.render();
  }

  isAudible() {
    return Boolean(this.audio && !this.audio.paused);
  }

  save() {
    SettingsStore.setMusic(this.state);
  }

  savePosition(force) {
    if (!this.audio) return;
    const now = Date.now();
    if (!force && now - this.lastPositionSave < 2000) return;
    this.lastPositionSave = now;
    SettingsStore.setPosition(this.audio.currentTime || 0);
  }

  render() {
    const playing = this.isAudible();

    document.querySelectorAll('[data-player-toggle]').forEach((button) => {
      button.dataset.state = playing ? 'playing' : 'paused';
      button.dataset.i18nAttr = `aria-label:${playing ? 'player.pause' : 'player.play'}`;
      apply(button.parentElement);
    });

    document.querySelectorAll('[data-player-volume]').forEach((range) => {
      range.value = String(this.state.volume);
      range.setAttribute('aria-valuetext', `${this.state.volume} %`);
    });

    document.querySelectorAll('[data-player-mute]').forEach((button) => {
      button.setAttribute('aria-pressed', String(this.state.muted));
    });
  }
}

export const player = new MusicPlayer();
```

## js/gallery.js

```javascript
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
```

## js/content.js

```javascript
// ContentStore: reads content/*.json once and keeps it in memory (report 3.3, 3.7).
// Texts inside content files are stored per language: { "kk": "...", "ru": "...", "en": "...", "fr": "..." }.
// Also holds SubjectList (FR-06), the simplest list built from content.

import { getLanguage, apply, DEFAULT_LANG } from './i18n.js';

const cache = new Map();

export const ContentStore = {
  /** @param {string} name file name without .json, e.g. "projects" */
  load(name) {
    if (!cache.has(name)) {
      const url = new URL(`../content/${name}.json`, import.meta.url);
      const request = fetch(url, { credentials: 'same-origin' })
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.json();
        })
        .then((data) => (Array.isArray(data.items) ? data.items : []))
        .catch((error) => {
          cache.delete(name);
          throw error;
        });
      cache.set(name, request);
    }
    return cache.get(name);
  },
};

/** Pick the text for the current language, falling back to English. */
export function localize(field, lang = getLanguage()) {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  return field[lang] ?? field[DEFAULT_LANG] ?? '';
}

/** Show a translated note (loading error, empty list) inside a container. */
export function showNote(container, key) {
  const tag = container.tagName === 'UL' || container.tagName === 'OL' ? 'li' : 'p';
  const note = document.createElement(tag);
  note.className = 'note';
  note.dataset.i18n = key;
  container.replaceChildren(note);
  apply(container);
}

/** Completed subjects, without grades (FR-06). Renders into <ul data-subjects>. */
export const SubjectList = {
  async init() {
    const list = document.querySelector('[data-subjects]');
    if (!list) return;
    let items;
    try {
      items = await ContentStore.load('subjects');
    } catch {
      showNote(list, 'content.loadError');
      return;
    }
    const render = () => {
      list.replaceChildren(
        ...items.map((item) => {
          const li = document.createElement('li');
          li.textContent = localize(item.name);
          return li;
        }),
      );
    };
    render();
    document.addEventListener('langchange', render);
  },
};
```

## js/projects.js

```javascript
// ProjectList (FR-08, AC-08, AC-09). Renders content/projects.json into <ol data-projects>.
// A repository link is shown only when "repoUrl" is set AND "public" is true.

import { ContentStore, localize, showNote } from './content.js';
import { apply, t } from './i18n.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function keyed(tag, key) {
  const node = document.createElement(tag);
  node.dataset.i18n = key;
  return node;
}

function isSafeLink(url) {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

function renderProject(project) {
  const item = el('li', 'project');

  const main = el('div', 'project__main');
  const type = localize(project.type);
  if (type) main.append(el('p', 'project__type', type));
  main.append(el('h3', '', localize(project.title)));
  main.append(el('p', '', localize(project.description)));

  const meta = el('dl', 'project__meta');

  const role = localize(project.role);
  if (role) {
    meta.append(keyed('dt', 'projects.role'), el('dd', '', role));
  }

  if (Array.isArray(project.stack) && project.stack.length) {
    const tags = el('ul', 'tags');
    project.stack.forEach((name) => tags.append(el('li', '', name)));
    const dd = el('dd');
    dd.append(tags);
    meta.append(keyed('dt', 'projects.stack'), dd);
  }

  if (project.public === true && project.repoUrl && isSafeLink(project.repoUrl)) {
    const link = keyed('a', 'projects.repo');
    link.className = 'link-strong';
    link.href = project.repoUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    const label = t('projects.repoLabel', { title: localize(project.title) });
    if (label) link.setAttribute('aria-label', label);
    const dd = el('dd');
    dd.append(link);
    meta.append(keyed('dt', 'projects.link'), dd);
  }

  item.append(main, meta);
  return item;
}

export const ProjectList = {
  async init() {
    const list = document.querySelector('[data-projects]');
    if (!list) return;
    let projects;
    try {
      projects = await ContentStore.load('projects');
    } catch {
      showNote(list, 'content.loadError');
      return;
    }
    const render = () => {
      list.replaceChildren(...projects.map(renderProject));
      apply(list);
    };
    render();
    document.addEventListener('langchange', render);
  },
};
```

## i18n/en.json

```json
{
  "a11y.skip": "Skip to content",
  "brand.full": "Diana Dzhadrinova",
  "brand.short": "Diana D.",
  "common.downloadCv": "Download CV",
  "common.loading": "Loading...",
  "common.onThisPage": "On this page",
  "contact.cv": "CV",
  "contact.cvLink": "Download my CV (PDF)",
  "contact.email": "Email",
  "contact.github": "GitHub",
  "contact.lead": "The quickest way to reach me is email. I usually answer within a few days.",
  "contact.linkedin": "LinkedIn",
  "contact.linksTitle": "Contact links",
  "contact.note": "I do not publish a phone number or a home address. Links to GitHub and LinkedIn open in a new tab.",
  "contact.title": "Contact",
  "content.empty": "Nothing here yet.",
  "content.loadError": "This list could not be loaded. Please reload the page.",
  "footer.ai": "Built with AI assistance · 2026",
  "footer.creditFonts": "Fonts: Anton and Noto Serif (SIL Open Font License)",
  "footer.creditMusic": "Music: TRACK TITLE, AUTHOR (LICENCE)",
  "footer.creditPhotos": "Photos: Mariya Mamedova (with permission)",
  "footer.github": "GitHub",
  "footer.linkedin": "LinkedIn",
  "footer.privacy": "Privacy",
  "gallery.counter": "{n} / {total}",
  "gallery.familyPhoto": "Family photo",
  "gallery.next": "Next",
  "gallery.photoBy": "Photo: {name}",
  "gallery.prev": "Previous",
  "gallery.roleDescription": "gallery",
  "gallery.show": "Show {n} of {total}: {title}",
  "gallery.software": "Software",
  "hobbies.activitiesTitle": "Activities",
  "hobbies.animeText": "I watch anime and keep track of what I have seen. That is where my AnimeTracker project came from.",
  "hobbies.animeTitle": "Anime",
  "hobbies.celloText": "I play the cello. Practising an instrument taught me patience and attention to detail.",
  "hobbies.celloTitle": "Cello",
  "hobbies.galleryLabel": "Photos",
  "hobbies.gamesText": "I play video games to relax, and I like to notice how their worlds and interiors are designed.",
  "hobbies.gamesTitle": "Video games",
  "hobbies.gymText": "Regular training keeps me focused and gives me energy for long study days.",
  "hobbies.gymTitle": "Gym",
  "hobbies.hobbiesTitle": "Hobbies",
  "hobbies.interestsTitle": "Interests",
  "hobbies.kpopText": "K-pop is what I listen to most while studying and modelling.",
  "hobbies.kpopTitle": "K-pop",
  "hobbies.languagesText": "I am learning Kazakh and French. Translating this site was part of the practice.",
  "hobbies.languagesTitle": "Learning languages",
  "hobbies.lead": "What I do when I am not studying.",
  "hobbies.mangaText": "I read Japanese manga and Korean manhwa, especially for the art and the long stories.",
  "hobbies.mangaTitle": "Manga and manhwa",
  "hobbies.modellingLink": "See my 3D works",
  "hobbies.modellingText": "I model and render interiors in 3ds Max. My scenes are on the 3D Portfolio page.",
  "hobbies.modellingTitle": "3D modelling",
  "hobbies.photosTitle": "Photos",
  "hobbies.spotifyLink": "My playlist on Spotify (opens in a new tab)",
  "hobbies.teamText": "At university I often work in teams of four or five, where I take the analysis and requirements part.",
  "hobbies.teamTitle": "Team projects",
  "hobbies.title": "Hobbies and interests",
  "home.about1": "At university I learn how information systems support a business, from analysis and requirements to databases and web development. In team projects I usually take the analysis part: I find out what the system has to do and write it down as clear requirements and functions.",
  "home.about2": "Outside of study I go to the gym, play the cello and model 3D interiors. I speak English and Russian and I am learning Kazakh and French, so this site is available in all four languages.",
  "home.aboutTitle": "About me",
  "home.contactMe": "Contact me",
  "home.intro": "I am a third-year Information Systems student at Kazakh-British Technical University in Almaty. I like turning ideas into clear requirements and simple, useful websites, and in my free time I build 3D scenes. Here you can see my studies, projects, 3D works and hobbies.",
  "home.nameFirst": "Diana",
  "home.nameLast": "Dzhadrinova",
  "home.open": "Open",
  "home.photoAlt": "Diana Dzhadrinova, portrait photo",
  "home.rowContact": "Email, GitHub, LinkedIn and my CV.",
  "home.rowHobbies": "Gym, cello, 3D modelling and what I read, watch and play.",
  "home.rowProjects": "University and personal projects, with my role in each one.",
  "home.rowStudy": "Education at KBTU, completed subjects and future plans.",
  "home.rowWorks3d": "Interior scenes and the Magic library animation.",
  "home.sectionsTitle": "Sections",
  "lang.changeLabel": "Change language",
  "lang.en.name": "English",
  "lang.en.native": "English",
  "lang.en.short": "EN",
  "lang.fr.name": "French",
  "lang.fr.native": "Français",
  "lang.fr.short": "FR",
  "lang.kk.name": "Kazakh",
  "lang.kk.native": "Қазақша",
  "lang.kk.short": "KZ",
  "lang.ru.name": "Russian",
  "lang.ru.native": "Русский",
  "lang.ru.short": "RU",
  "lang.switchLabel": "Site language",
  "menu.close": "Close",
  "menu.label": "Site menu",
  "menu.language": "Language",
  "menu.music": "Music",
  "menu.open": "Menu",
  "meta.contact.description": "How to contact Diana Dzhadrinova: email, GitHub, LinkedIn and CV download.",
  "meta.contact.title": "Contact | Diana Dzhadrinova",
  "meta.hobbies.description": "Hobbies and interests of Diana Dzhadrinova: gym, cello, 3D modelling, manga and manhwa, anime, k-pop and video games.",
  "meta.hobbies.title": "Hobbies and interests | Diana Dzhadrinova",
  "meta.home.description": "Diana Dzhadrinova, Information Systems student at KBTU in Almaty: about me, studies, projects, 3D works and hobbies.",
  "meta.home.title": "Diana Dzhadrinova | About me",
  "meta.notFound.description": "This page does not exist.",
  "meta.notFound.title": "Page not found | Diana Dzhadrinova",
  "meta.privacy.description": "Privacy statement: this site keeps only your language and music settings in your own browser and uses no tracking.",
  "meta.privacy.title": "Privacy | Diana Dzhadrinova",
  "meta.projects.description": "Projects of Diana Dzhadrinova: personal and team projects in Information Systems, with technologies and her role in each.",
  "meta.projects.title": "IS Portfolio | Diana Dzhadrinova",
  "meta.study.description": "Education of Diana Dzhadrinova: Information Systems at Kazakh-British Technical University, completed subjects and future plans.",
  "meta.study.title": "Study | Diana Dzhadrinova",
  "meta.works3d.description": "3D scenes by Diana Dzhadrinova: living room, bathroom, Magic library and a Japanese house with a garden, plus the Magic library animation.",
  "meta.works3d.title": "3D Portfolio | Diana Dzhadrinova",
  "nav.contact": "Contact",
  "nav.hobbies": "Hobbies",
  "nav.home": "About",
  "nav.label": "Main menu",
  "nav.projects": "IS Portfolio",
  "nav.study": "Study",
  "nav.works3d": "3D Portfolio",
  "notFound.home": "Go to the home page",
  "notFound.text": "This address does not exist on the site. It may have moved, or the link has a typo.",
  "notFound.title": "Page not found",
  "player.label": "Background music",
  "player.mute": "Mute",
  "player.pause": "Pause music",
  "player.play": "Play music",
  "player.volume": "Volume",
  "privacy.contactText": "If you have a question about privacy on this site, write to me by email.",
  "privacy.contactTitle": "Questions",
  "privacy.hostingText": "The site is hosted by InfinityFree. Like any web server, it may keep technical logs, and it may set a short security cookie to check that a visitor is not a bot. I do not use this data.",
  "privacy.hostingTitle": "Hosting",
  "privacy.langText": "Saved in your browser's local storage under the name \"lang\", so the welcome screen is not shown again and pages open in your language.",
  "privacy.langTitle": "Your language",
  "privacy.lead": "This site does not collect information about you. It only remembers two settings, and it keeps them in your own browser.",
  "privacy.musicText": "Saved in local storage under the name \"music\": whether music is playing, the volume and mute. The playback position is kept in session storage only until you close the tab.",
  "privacy.musicTitle": "Your music settings",
  "privacy.noThirdText": "Fonts, music and images are stored on this site. There are no embedded players or widgets. GitHub, LinkedIn and Spotify open only when you click their links, and then their own privacy rules apply.",
  "privacy.noThirdTitle": "Nothing from other services",
  "privacy.noTrackingText": "No analytics, no advertising, no tracking pixels and no cookies set by this site.",
  "privacy.noTrackingTitle": "No tracking",
  "privacy.notTitle": "What the site does not do",
  "privacy.storedNote": "This data never leaves your device and I cannot see it. To delete it, clear the site data for this address in your browser settings.",
  "privacy.storedTitle": "What the site stores",
  "privacy.title": "Privacy",
  "privacy.updated": "Last updated: December 2026.",
  "projects.ach1Text": "Planned, designed and built this personal website on my own, in English, Kazakh, Russian and French, and published it on free hosting.",
  "projects.ach1Title": "A website in four languages",
  "projects.ach2Text": "Presented my parts of team projects at university: the business objectives and system functions of BeautyStore, and the requirements of the gym booking system.",
  "projects.ach2Title": "Team project presentations",
  "projects.achievementsTitle": "Achievements",
  "projects.lead": "Personal and team projects. For team work I name the part I did myself.",
  "projects.link": "Link",
  "projects.listTitle": "Projects",
  "projects.repo": "Code on GitHub",
  "projects.repoLabel": "{title}: code on GitHub (opens in a new tab)",
  "projects.role": "My role",
  "projects.stack": "Technologies",
  "projects.title": "IS Portfolio",
  "status.langError": "Could not load this language. Please try again.",
  "study.educationText": "Information Systems connects business and IT. We study how companies use data, how to analyse and describe a system before it is built, and how to build it: databases, programming and web development.",
  "study.educationTitle": "Education",
  "study.lead": "What I study, what I have already completed and where I want to go next.",
  "study.planCareerText": "Work as a business or systems analyst, or in front-end development, in a team that builds products people use every day.",
  "study.planCareerTitle": "Career",
  "study.planSkillsText": "Get better at requirements, UML and databases, and add animated scenes to my 3D portfolio.",
  "study.planSkillsTitle": "Skills",
  "study.planStudyText": "Finish my bachelor's degree in Information Systems and keep improving my Kazakh and French.",
  "study.planStudyTitle": "Study",
  "study.plansTitle": "Future plans",
  "study.programme": "Information Systems, bachelor's degree",
  "study.programmeLabel": "Programme",
  "study.start": "YYYY",
  "study.startLabel": "Started",
  "study.subjectsIntro": "Subjects I have already completed. Grades are not published on this site.",
  "study.subjectsTitle": "Completed subjects",
  "study.title": "Study",
  "study.university": "Kazakh-British Technical University (KBTU), Almaty",
  "study.universityLabel": "University",
  "study.year": "3rd year",
  "study.yearLabel": "Year of study",
  "welcome.all": "Hello · Сәлем · Привет · Bonjour",
  "welcome.hello.en": "Hello",
  "welcome.hello.fr": "Bonjour",
  "welcome.hello.kk": "Сәлем",
  "welcome.hello.ru": "Привет",
  "welcome.title": "Choose a language",
  "works3d.allWorks": "All works",
  "works3d.animationText": "A short animation of my Magic library scene. The video does not start by itself and is muted at first: press Play to watch it.",
  "works3d.animationTitle": "Magic library: animation",
  "works3d.galleryLabel": "3D works",
  "works3d.galleryTitle": "Gallery",
  "works3d.lead": "Interior scenes I modelled, lit and rendered myself. Use the buttons, the arrow keys or swipe to look through them.",
  "works3d.title": "3D Portfolio",
  "works3d.videoFallback": "Your browser cannot play this video.",
  "works3d.videoLabel": "Magic library, 3D animation"
}
```

## i18n/kk.json

```json
{
  "a11y.skip": "Мазмұнға өту",
  "brand.full": "Диана Джадринова",
  "brand.short": "Диана Д.",
  "common.downloadCv": "Түйіндемені жүктеу",
  "common.loading": "Жүктелуде...",
  "common.onThisPage": "Осы бетте",
  "contact.cv": "Түйіндеме",
  "contact.cvLink": "Түйіндемемді жүктеу (PDF)",
  "contact.email": "Пошта",
  "contact.github": "GitHub",
  "contact.lead": "Маған хабарласудың ең жылдам жолы: электрондық пошта. Әдетте бірнеше күн ішінде жауап беремін.",
  "contact.linkedin": "LinkedIn",
  "contact.linksTitle": "Байланыс сілтемелері",
  "contact.note": "Мен телефон нөмірін және үй мекенжайын жарияламаймын. GitHub пен LinkedIn сілтемелері жаңа бетте ашылады.",
  "contact.title": "Байланыс",
  "content.empty": "Әзірге бос.",
  "content.loadError": "Бұл тізім жүктелмеді. Бетті қайта жүктеңіз.",
  "footer.ai": "ЖИ көмегімен жасалған · 2026",
  "footer.creditFonts": "Қаріптер: Anton және Noto Serif (SIL Open Font License)",
  "footer.creditMusic": "Музыка: TRACK TITLE, AUTHOR (LICENCE)",
  "footer.creditPhotos": "Фото: Мария Мамедова (рұқсатымен)",
  "footer.github": "GitHub",
  "footer.linkedin": "LinkedIn",
  "footer.privacy": "Құпиялылық",
  "gallery.counter": "{n} / {total}",
  "gallery.familyPhoto": "Отбасылық фото",
  "gallery.next": "Келесі",
  "gallery.photoBy": "Фото: {name}",
  "gallery.prev": "Алдыңғы",
  "gallery.roleDescription": "галерея",
  "gallery.show": "{total} ішінен {n}-ін көрсету: {title}",
  "gallery.software": "Бағдарлама",
  "hobbies.activitiesTitle": "Белсенділік",
  "hobbies.animeText": "Аниме көремін және көргендерімді белгілеп отырамын. AnimeTracker жобам осыдан басталды.",
  "hobbies.animeTitle": "Аниме",
  "hobbies.celloText": "Виолончельде ойнаймын. Аспапта жаттығу маған шыдамдылық пен ұқыптылықты үйретті.",
  "hobbies.celloTitle": "Виолончель",
  "hobbies.galleryLabel": "Фотосуреттер",
  "hobbies.gamesText": "Демалу үшін бейне ойындар ойнаймын және олардағы әлемдер мен интерьерлердің қалай жасалғанын байқағанды ұнатамын.",
  "hobbies.gamesTitle": "Бейне ойындар",
  "hobbies.gymText": "Тұрақты жаттығу зейінімді сақтап, ұзақ оқу күндеріне күш береді.",
  "hobbies.gymTitle": "Спортзал",
  "hobbies.hobbiesTitle": "Хоббилер",
  "hobbies.interestsTitle": "Қызығушылықтар",
  "hobbies.kpopText": "Оқығанда және модельдегенде көбіне k-pop тыңдаймын.",
  "hobbies.kpopTitle": "K-pop",
  "hobbies.languagesText": "Қазақ және француз тілдерін үйреніп жүрмін. Осы сайтты аудару да жаттығудың бір бөлігі болды.",
  "hobbies.languagesTitle": "Тіл үйрену",
  "hobbies.lead": "Оқудан бос уақытта не істейтінім.",
  "hobbies.mangaText": "Жапон мангасы мен корей манхвасын оқимын, әсіресе суреттері мен ұзақ оқиғалары үшін.",
  "hobbies.mangaTitle": "Манга мен манхва",
  "hobbies.modellingLink": "3D жұмыстарымды көру",
  "hobbies.modellingText": "3ds Max бағдарламасында интерьерлерді модельдеп, рендерлеймін. Сахналарым 3D портфолио бетінде.",
  "hobbies.modellingTitle": "3D модельдеу",
  "hobbies.photosTitle": "Фотосуреттер",
  "hobbies.spotifyLink": "Spotify-дағы ойнату тізімім (жаңа бетте ашылады)",
  "hobbies.teamText": "Университетте жиі төрт-бес адамдық командада жұмыс істеймін, онда талдау мен талаптар бөлігін аламын.",
  "hobbies.teamTitle": "Командалық жобалар",
  "hobbies.title": "Хоббилер мен қызығушылықтар",
  "home.about1": "Университетте ақпараттық жүйелердің бизнеске қалай көмектесетінін үйренемін: талдау мен талаптардан бастап дерекқорлар мен веб-әзірлеуге дейін. Командалық жобаларда әдетте талдау бөлігін аламын: жүйе не істеуі керек екенін анықтап, оны нақты талаптар мен функциялар ретінде жазамын.",
  "home.about2": "Оқудан тыс уақытта спортзалға барамын, виолончельде ойнаймын және 3D интерьерлер жасаймын. Ағылшын және орыс тілдерінде сөйлеймін, қазақ және француз тілдерін үйреніп жүрмін, сондықтан сайт осы төрт тілде қолжетімді.",
  "home.aboutTitle": "Мен туралы",
  "home.contactMe": "Маған жазу",
  "home.intro": "Мен Алматыдағы Қазақстан-Британ техникалық университетінде Ақпараттық жүйелер мамандығы бойынша үшінші курста оқимын. Идеяларды нақты талаптарға және қарапайым, пайдалы сайттарға айналдыру маған ұнайды, ал бос уақытымда 3D сахналар жасаймын. Мұнда менің оқуым, жобаларым, 3D жұмыстарым мен хоббилерім бар.",
  "home.nameFirst": "Диана",
  "home.nameLast": "Джадринова",
  "home.open": "Ашу",
  "home.photoAlt": "Диана Джадринова, портрет",
  "home.rowContact": "Электрондық пошта, GitHub, LinkedIn және түйіндемем.",
  "home.rowHobbies": "Спортзал, виолончель, 3D модельдеу және мен оқитын, көретін, ойнайтын нәрселер.",
  "home.rowProjects": "Университеттік және жеке жобалар, әрқайсысындағы менің рөлім.",
  "home.rowStudy": "ҚБТУ-дағы білім, өткен пәндер және болашақ жоспарлар.",
  "home.rowWorks3d": "Интерьер сахналары және Сиқырлы кітапхана анимациясы.",
  "home.sectionsTitle": "Бөлімдер",
  "lang.changeLabel": "Тілді ауыстыру",
  "lang.en.name": "Ағылшын тілі",
  "lang.en.native": "English",
  "lang.en.short": "EN",
  "lang.fr.name": "Француз тілі",
  "lang.fr.native": "Français",
  "lang.fr.short": "FR",
  "lang.kk.name": "Қазақ тілі",
  "lang.kk.native": "Қазақша",
  "lang.kk.short": "KZ",
  "lang.ru.name": "Орыс тілі",
  "lang.ru.native": "Русский",
  "lang.ru.short": "RU",
  "lang.switchLabel": "Сайт тілі",
  "menu.close": "Жабу",
  "menu.label": "Сайт мәзірі",
  "menu.language": "Тіл",
  "menu.music": "Музыка",
  "menu.open": "Мәзір",
  "meta.contact.description": "Диана Джадриновамен байланыс: электрондық пошта, GitHub, LinkedIn және түйіндемені жүктеу.",
  "meta.contact.title": "Байланыс | Диана Джадринова",
  "meta.hobbies.description": "Диана Джадринованың хоббилері мен қызығушылықтары: спортзал, виолончель, 3D модельдеу, манга мен манхва, аниме, k-pop және бейне ойындар.",
  "meta.hobbies.title": "Хоббилер мен қызығушылықтар | Диана Джадринова",
  "meta.home.description": "Диана Джадринова, Алматыдағы ҚБТУ-дың Ақпараттық жүйелер студенті: мен туралы, оқу, жобалар, 3D жұмыстар және хоббилер.",
  "meta.home.title": "Диана Джадринова | Мен туралы",
  "meta.notFound.description": "Мұндай бет жоқ.",
  "meta.notFound.title": "Бет табылмады | Диана Джадринова",
  "meta.privacy.description": "Құпиялылық туралы мәлімдеме: сайт тек тіл мен музыка баптауларын сіздің браузеріңізде сақтайды және бақылау құралдарын қолданбайды.",
  "meta.privacy.title": "Құпиялылық | Диана Джадринова",
  "meta.projects.description": "Диана Джадринованың жобалары: ақпараттық жүйелер бойынша жеке және командалық жобалар, технологиялар және әр жобадағы рөлі.",
  "meta.projects.title": "АЖ портфолиосы | Диана Джадринова",
  "meta.study.description": "Диана Джадринованың білімі: Қазақстан-Британ техникалық университетіндегі Ақпараттық жүйелер, өткен пәндер және болашақ жоспарлар.",
  "meta.study.title": "Оқу | Диана Джадринова",
  "meta.works3d.description": "Диана Джадринованың 3D сахналары: қонақ бөлмесі, жуынатын бөлме, Сиқырлы кітапхана, бақшасы бар жапон үйі және Сиқырлы кітапхана анимациясы.",
  "meta.works3d.title": "3D портфолио | Диана Джадринова",
  "nav.contact": "Байланыс",
  "nav.hobbies": "Хоббилер",
  "nav.home": "Мен туралы",
  "nav.label": "Негізгі мәзір",
  "nav.projects": "АЖ портфолиосы",
  "nav.study": "Оқу",
  "nav.works3d": "3D портфолио",
  "notFound.home": "Басты бетке өту",
  "notFound.text": "Сайтта мұндай мекенжай жоқ. Бет басқа жерге көшірілген болуы немесе сілтемеде қате болуы мүмкін.",
  "notFound.title": "Бет табылмады",
  "player.label": "Фондық музыка",
  "player.mute": "Дыбыссыз",
  "player.pause": "Музыканы тоқтату",
  "player.play": "Музыканы қосу",
  "player.volume": "Дыбыс деңгейі",
  "privacy.contactText": "Сайттағы құпиялылық туралы сұрағыңыз болса, маған электрондық поштамен жазыңыз.",
  "privacy.contactTitle": "Сұрақтар",
  "privacy.hostingText": "Сайт InfinityFree хостингінде орналасқан. Кез келген веб-сервер сияқты ол техникалық журналдарды сақтауы және келушінің бот емес екенін тексеру үшін қысқа қауіпсіздік cookie файлын орнатуы мүмкін. Мен бұл деректерді пайдаланбаймын.",
  "privacy.hostingTitle": "Хостинг",
  "privacy.langText": "Браузердің жергілікті жадында «lang» атымен сақталады, сондықтан сәлемдесу экраны қайта шықпайды және беттер сіздің тіліңізде ашылады.",
  "privacy.langTitle": "Сіздің тіліңіз",
  "privacy.lead": "Бұл сайт сіз туралы ақпарат жинамайды. Ол тек екі баптауды есте сақтайды және оларды сіздің браузеріңізде сақтайды.",
  "privacy.musicText": "Жергілікті жадта «music» атымен сақталады: музыка ойнап тұр ма, дыбыс деңгейі және дыбыссыз режим. Ойнату орны сессия жадында тек бетті жапқанша сақталады.",
  "privacy.musicTitle": "Музыка баптаулары",
  "privacy.noThirdText": "Қаріптер, музыка мен суреттер осы сайтта сақталады. Енгізілген ойнатқыштар мен виджеттер жоқ. GitHub, LinkedIn және Spotify сілтемесін басқанда ғана ашылады, сонда олардың өз құпиялылық ережелері қолданылады.",
  "privacy.noThirdTitle": "Басқа сервистерден ештеңе жоқ",
  "privacy.noTrackingText": "Аналитика, жарнама, бақылау пиксельдері жоқ және сайт cookie файлдарын орнатпайды.",
  "privacy.noTrackingTitle": "Бақылау жоқ",
  "privacy.notTitle": "Сайт не істемейді",
  "privacy.storedNote": "Бұл деректер құрылғыңыздан шықпайды және мен оларды көре алмаймын. Оларды өшіру үшін браузер баптауларынан осы сайттың деректерін тазалаңыз.",
  "privacy.storedTitle": "Сайт не сақтайды",
  "privacy.title": "Құпиялылық",
  "privacy.updated": "Соңғы жаңарту: 2026 жылғы желтоқсан.",
  "projects.ach1Text": "Осы жеке сайтты ағылшын, қазақ, орыс және француз тілдерінде өзім жоспарлап, жобалап, жасадым және тегін хостингте жарияладым.",
  "projects.ach1Title": "Төрт тілдегі сайт",
  "projects.ach2Text": "Университетте командалық жобалардағы өз бөліктерімді таныстырдым: BeautyStore жобасының бизнес-мақсаттары мен жүйе функциялары және спортзалға жазылу жүйесінің талаптары.",
  "projects.ach2Title": "Командалық жобаларды таныстыру",
  "projects.achievementsTitle": "Жетістіктер",
  "projects.lead": "Жеке және командалық жобалар. Командалық жұмыстарда өзім жасаған бөлікті көрсетемін.",
  "projects.link": "Сілтеме",
  "projects.listTitle": "Жобалар",
  "projects.repo": "GitHub-тағы код",
  "projects.repoLabel": "{title}: GitHub-тағы код (жаңа бетте ашылады)",
  "projects.role": "Менің рөлім",
  "projects.stack": "Технологиялар",
  "projects.title": "АЖ портфолиосы",
  "status.langError": "Бұл тілді жүктеу мүмкін болмады. Қайталап көріңіз.",
  "study.educationText": "Ақпараттық жүйелер бизнес пен IT-ді байланыстырады. Біз компаниялардың деректерді қалай пайдаланатынын, жүйені жасамас бұрын оны қалай талдап, сипаттау керектігін және оны қалай құру керектігін оқимыз: дерекқорлар, бағдарламалау және веб-әзірлеу.",
  "study.educationTitle": "Білім",
  "study.lead": "Не оқитыным, нені аяқтағаным және әрі қарай қайда барғым келетіні.",
  "study.planCareerText": "Адамдар күнде қолданатын өнімдерді жасайтын командада бизнес-талдаушы, жүйелік талдаушы немесе фронтенд-әзірлеуші болып жұмыс істеу.",
  "study.planCareerTitle": "Мансап",
  "study.planSkillsText": "Талаптар, UML және дерекқорлар бойынша дағдыларымды арттыру және 3D портфолиоға анимациялық сахналар қосу.",
  "study.planSkillsTitle": "Дағдылар",
  "study.planStudyText": "Ақпараттық жүйелер бойынша бакалавриатты аяқтау және қазақ пен француз тілдерін жетілдіре беру.",
  "study.planStudyTitle": "Оқу",
  "study.plansTitle": "Болашақ жоспарлар",
  "study.programme": "Ақпараттық жүйелер, бакалавриат",
  "study.programmeLabel": "Білім беру бағдарламасы",
  "study.start": "YYYY",
  "study.startLabel": "Оқуды бастаған жыл",
  "study.subjectsIntro": "Мен аяқтаған пәндер. Бағалар бұл сайтта жарияланбайды.",
  "study.subjectsTitle": "Өткен пәндер",
  "study.title": "Оқу",
  "study.university": "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы",
  "study.universityLabel": "Университет",
  "study.year": "3-курс",
  "study.yearLabel": "Курс",
  "welcome.all": "Hello · Сәлем · Привет · Bonjour",
  "welcome.hello.en": "Hello",
  "welcome.hello.fr": "Bonjour",
  "welcome.hello.kk": "Сәлем",
  "welcome.hello.ru": "Привет",
  "welcome.title": "Тілді таңдаңыз",
  "works3d.allWorks": "Барлық жұмыстар",
  "works3d.animationText": "Сиқырлы кітапхана сахнасының қысқа анимациясы. Бейне өздігінен қосылмайды және алдымен дыбыссыз болады: көру үшін Play батырмасын басыңыз.",
  "works3d.animationTitle": "Сиқырлы кітапхана: анимация",
  "works3d.galleryLabel": "3D жұмыстар",
  "works3d.galleryTitle": "Галерея",
  "works3d.lead": "Өзім модельдеп, жарықтандырып, рендерлеген интерьер сахналары. Көру үшін батырмаларды, көрсеткі пернелерін немесе экранды сырғытуды қолданыңыз.",
  "works3d.title": "3D портфолио",
  "works3d.videoFallback": "Браузеріңіз бұл бейнені ойната алмайды.",
  "works3d.videoLabel": "Сиқырлы кітапхана, 3D анимация"
}
```

## i18n/ru.json

```json
{
  "a11y.skip": "Перейти к содержанию",
  "brand.full": "Диана Джадринова",
  "brand.short": "Диана Д.",
  "common.downloadCv": "Скачать резюме",
  "common.loading": "Загрузка...",
  "common.onThisPage": "На этой странице",
  "contact.cv": "Резюме",
  "contact.cvLink": "Скачать моё резюме (PDF)",
  "contact.email": "Почта",
  "contact.github": "GitHub",
  "contact.lead": "Быстрее всего со мной связаться по электронной почте. Обычно я отвечаю в течение нескольких дней.",
  "contact.linkedin": "LinkedIn",
  "contact.linksTitle": "Ссылки для связи",
  "contact.note": "Я не публикую номер телефона и домашний адрес. Ссылки на GitHub и LinkedIn открываются в новой вкладке.",
  "contact.title": "Контакты",
  "content.empty": "Пока здесь ничего нет.",
  "content.loadError": "Не удалось загрузить список. Обновите страницу.",
  "footer.ai": "Сделано с помощью ИИ · 2026",
  "footer.creditFonts": "Шрифты: Anton и Noto Serif (SIL Open Font License)",
  "footer.creditMusic": "Музыка: TRACK TITLE, AUTHOR (LICENCE)",
  "footer.creditPhotos": "Фото: Мария Мамедова (с разрешения)",
  "footer.github": "GitHub",
  "footer.linkedin": "LinkedIn",
  "footer.privacy": "Конфиденциальность",
  "gallery.counter": "{n} / {total}",
  "gallery.familyPhoto": "Семейное фото",
  "gallery.next": "Вперёд",
  "gallery.photoBy": "Фото: {name}",
  "gallery.prev": "Назад",
  "gallery.roleDescription": "галерея",
  "gallery.show": "Показать {n} из {total}: {title}",
  "gallery.software": "Программа",
  "hobbies.activitiesTitle": "Активности",
  "hobbies.animeText": "Я смотрю аниме и отмечаю, что уже посмотрела. Отсюда и появился мой проект AnimeTracker.",
  "hobbies.animeTitle": "Аниме",
  "hobbies.celloText": "Я играю на виолончели. Занятия на инструменте научили меня терпению и вниманию к деталям.",
  "hobbies.celloTitle": "Виолончель",
  "hobbies.galleryLabel": "Фотографии",
  "hobbies.gamesText": "Я играю в видеоигры, чтобы отдохнуть, и люблю замечать, как в них устроены миры и интерьеры.",
  "hobbies.gamesTitle": "Видеоигры",
  "hobbies.gymText": "Регулярные тренировки помогают сосредоточиться и дают энергию на длинные учебные дни.",
  "hobbies.gymTitle": "Спортзал",
  "hobbies.hobbiesTitle": "Хобби",
  "hobbies.interestsTitle": "Интересы",
  "hobbies.kpopText": "Во время учёбы и моделирования я чаще всего слушаю k-pop.",
  "hobbies.kpopTitle": "K-pop",
  "hobbies.languagesText": "Я учу казахский и французский. Перевод этого сайта тоже стал частью практики.",
  "hobbies.languagesTitle": "Изучение языков",
  "hobbies.lead": "Чем я занимаюсь, когда не учусь.",
  "hobbies.mangaText": "Я читаю японскую мангу и корейскую манхву, особенно люблю рисовку и длинные истории.",
  "hobbies.mangaTitle": "Манга и манхва",
  "hobbies.modellingLink": "Посмотреть мои 3D-работы",
  "hobbies.modellingText": "Я моделирую и рендерю интерьеры в 3ds Max. Мои сцены собраны на странице 3D-портфолио.",
  "hobbies.modellingTitle": "3D-моделирование",
  "hobbies.photosTitle": "Фотографии",
  "hobbies.spotifyLink": "Мой плейлист в Spotify (откроется в новой вкладке)",
  "hobbies.teamText": "В университете я часто работаю в командах по четыре-пять человек и беру на себя анализ и требования.",
  "hobbies.teamTitle": "Командные проекты",
  "hobbies.title": "Хобби и интересы",
  "home.about1": "В университете я изучаю, как информационные системы помогают бизнесу: от анализа и требований до баз данных и веб-разработки. В командных проектах я обычно беру аналитическую часть: выясняю, что должна делать система, и описываю это в виде понятных требований и функций.",
  "home.about2": "Вне учёбы я хожу в спортзал, играю на виолончели и моделирую 3D-интерьеры. Я говорю на английском и русском и учу казахский и французский, поэтому сайт доступен на всех четырёх языках.",
  "home.aboutTitle": "Обо мне",
  "home.contactMe": "Связаться со мной",
  "home.intro": "Я студентка третьего курса Казахстанско-Британского технического университета в Алматы, направление «Информационные системы». Мне нравится превращать идеи в чёткие требования и простые полезные сайты, а в свободное время я создаю 3D-сцены. Здесь можно посмотреть мою учёбу, проекты, 3D-работы и хобби.",
  "home.nameFirst": "Диана",
  "home.nameLast": "Джадринова",
  "home.open": "Открыть",
  "home.photoAlt": "Диана Джадринова, портретное фото",
  "home.rowContact": "Почта, GitHub, LinkedIn и моё резюме.",
  "home.rowHobbies": "Спортзал, виолончель, 3D-моделирование и то, что я читаю, смотрю и во что играю.",
  "home.rowProjects": "Университетские и личные проекты и моя роль в каждом.",
  "home.rowStudy": "Образование в КБТУ, пройденные предметы и планы на будущее.",
  "home.rowWorks3d": "Интерьерные сцены и анимация Магической библиотеки.",
  "home.sectionsTitle": "Разделы",
  "lang.changeLabel": "Сменить язык",
  "lang.en.name": "Английский",
  "lang.en.native": "English",
  "lang.en.short": "EN",
  "lang.fr.name": "Французский",
  "lang.fr.native": "Français",
  "lang.fr.short": "FR",
  "lang.kk.name": "Казахский",
  "lang.kk.native": "Қазақша",
  "lang.kk.short": "KZ",
  "lang.ru.name": "Русский",
  "lang.ru.native": "Русский",
  "lang.ru.short": "RU",
  "lang.switchLabel": "Язык сайта",
  "menu.close": "Закрыть",
  "menu.label": "Меню сайта",
  "menu.language": "Язык",
  "menu.music": "Музыка",
  "menu.open": "Меню",
  "meta.contact.description": "Как связаться с Дианой Джадриновой: электронная почта, GitHub, LinkedIn и скачивание резюме.",
  "meta.contact.title": "Контакты | Диана Джадринова",
  "meta.hobbies.description": "Хобби и интересы Дианы Джадриновой: спортзал, виолончель, 3D-моделирование, манга и манхва, аниме, k-pop и видеоигры.",
  "meta.hobbies.title": "Хобби и интересы | Диана Джадринова",
  "meta.home.description": "Диана Джадринова, студентка КБТУ (Алматы) по направлению «Информационные системы»: обо мне, учёба, проекты, 3D-работы и хобби.",
  "meta.home.title": "Диана Джадринова | Обо мне",
  "meta.notFound.description": "Такой страницы нет.",
  "meta.notFound.title": "Страница не найдена | Диана Джадринова",
  "meta.privacy.description": "Заявление о конфиденциальности: сайт хранит только настройки языка и музыки в вашем браузере и не использует отслеживание.",
  "meta.privacy.title": "Конфиденциальность | Диана Джадринова",
  "meta.projects.description": "Проекты Дианы Джадриновой: личные и командные проекты по информационным системам, технологии и её роль в каждом.",
  "meta.projects.title": "Портфолио ИС | Диана Джадринова",
  "meta.study.description": "Образование Дианы Джадриновой: «Информационные системы» в Казахстанско-Британском техническом университете, пройденные предметы и планы.",
  "meta.study.title": "Учёба | Диана Джадринова",
  "meta.works3d.description": "3D-сцены Дианы Джадриновой: гостиная, ванная комната, Магическая библиотека, японский дом с садом и анимация Магической библиотеки.",
  "meta.works3d.title": "3D-портфолио | Диана Джадринова",
  "nav.contact": "Контакты",
  "nav.hobbies": "Хобби",
  "nav.home": "Обо мне",
  "nav.label": "Главное меню",
  "nav.projects": "Портфолио ИС",
  "nav.study": "Учёба",
  "nav.works3d": "3D-портфолио",
  "notFound.home": "На главную",
  "notFound.text": "Такого адреса на сайте нет. Возможно, страница переехала или в ссылке опечатка.",
  "notFound.title": "Страница не найдена",
  "player.label": "Фоновая музыка",
  "player.mute": "Без звука",
  "player.pause": "Поставить музыку на паузу",
  "player.play": "Включить музыку",
  "player.volume": "Громкость",
  "privacy.contactText": "Если у вас есть вопрос о конфиденциальности на этом сайте, напишите мне на почту.",
  "privacy.contactTitle": "Вопросы",
  "privacy.hostingText": "Сайт размещён на хостинге InfinityFree. Как любой веб-сервер, он может вести технические журналы и устанавливать короткий защитный cookie, чтобы проверить, что посетитель не бот. Я эти данные не использую.",
  "privacy.hostingTitle": "Хостинг",
  "privacy.langText": "Сохраняется в локальном хранилище браузера под именем «lang», чтобы экран приветствия больше не появлялся, а страницы открывались на вашем языке.",
  "privacy.langTitle": "Ваш язык",
  "privacy.lead": "Этот сайт не собирает информацию о вас. Он запоминает только две настройки и хранит их в вашем браузере.",
  "privacy.musicText": "Сохраняются в локальном хранилище под именем «music»: играет ли музыка, громкость и режим без звука. Позиция воспроизведения хранится в хранилище сессии только до закрытия вкладки.",
  "privacy.musicTitle": "Настройки музыки",
  "privacy.noThirdText": "Шрифты, музыка и изображения хранятся на этом сайте. Встроенных плееров и виджетов нет. GitHub, LinkedIn и Spotify открываются, только когда вы нажимаете на ссылку, и тогда действуют их собственные правила конфиденциальности.",
  "privacy.noThirdTitle": "Ничего от сторонних сервисов",
  "privacy.noTrackingText": "Нет аналитики, рекламы и пикселей отслеживания, и сайт не устанавливает cookie.",
  "privacy.noTrackingTitle": "Никакого отслеживания",
  "privacy.notTitle": "Чего сайт не делает",
  "privacy.storedNote": "Эти данные не покидают ваше устройство, и я их не вижу. Чтобы удалить их, очистите данные этого сайта в настройках браузера.",
  "privacy.storedTitle": "Что хранит сайт",
  "privacy.title": "Конфиденциальность",
  "privacy.updated": "Последнее обновление: декабрь 2026 года.",
  "projects.ach1Text": "Сама спланировала, спроектировала и сделала этот личный сайт на английском, казахском, русском и французском и опубликовала его на бесплатном хостинге.",
  "projects.ach1Title": "Сайт на четырёх языках",
  "projects.ach2Text": "Представила в университете свои части командных проектов: бизнес-цели и функции системы BeautyStore и требования к системе записи в спортзал.",
  "projects.ach2Title": "Презентации командных проектов",
  "projects.achievementsTitle": "Достижения",
  "projects.lead": "Личные и командные проекты. В командных работах я указываю ту часть, которую сделала сама.",
  "projects.link": "Ссылка",
  "projects.listTitle": "Проекты",
  "projects.repo": "Код на GitHub",
  "projects.repoLabel": "{title}: код на GitHub (откроется в новой вкладке)",
  "projects.role": "Моя роль",
  "projects.stack": "Технологии",
  "projects.title": "Портфолио ИС",
  "status.langError": "Не удалось загрузить этот язык. Попробуйте ещё раз.",
  "study.educationText": "Информационные системы соединяют бизнес и IT. Мы изучаем, как компании используют данные, как проанализировать и описать систему до её создания и как её построить: базы данных, программирование и веб-разработка.",
  "study.educationTitle": "Образование",
  "study.lead": "Что я изучаю, что уже прошла и куда хочу двигаться дальше.",
  "study.planCareerText": "Работать бизнес- или системным аналитиком либо во фронтенд-разработке, в команде, которая делает продукты для ежедневного использования.",
  "study.planCareerTitle": "Карьера",
  "study.planSkillsText": "Прокачать навыки в требованиях, UML и базах данных и добавить анимированные сцены в 3D-портфолио.",
  "study.planSkillsTitle": "Навыки",
  "study.planStudyText": "Окончить бакалавриат по информационным системам и дальше улучшать казахский и французский.",
  "study.planStudyTitle": "Учёба",
  "study.plansTitle": "Планы на будущее",
  "study.programme": "Информационные системы, бакалавриат",
  "study.programmeLabel": "Направление",
  "study.start": "YYYY",
  "study.startLabel": "Год поступления",
  "study.subjectsIntro": "Предметы, которые я уже прошла. Оценки на сайте не публикуются.",
  "study.subjectsTitle": "Пройденные предметы",
  "study.title": "Учёба",
  "study.university": "Казахстанско-Британский технический университет (КБТУ), Алматы",
  "study.universityLabel": "Университет",
  "study.year": "3 курс",
  "study.yearLabel": "Курс",
  "welcome.all": "Hello · Сәлем · Привет · Bonjour",
  "welcome.hello.en": "Hello",
  "welcome.hello.fr": "Bonjour",
  "welcome.hello.kk": "Сәлем",
  "welcome.hello.ru": "Привет",
  "welcome.title": "Выберите язык",
  "works3d.allWorks": "Все работы",
  "works3d.animationText": "Короткая анимация моей сцены «Магическая библиотека». Видео не запускается само и сначала идёт без звука: нажмите Play, чтобы посмотреть.",
  "works3d.animationTitle": "Магическая библиотека: анимация",
  "works3d.galleryLabel": "3D-работы",
  "works3d.galleryTitle": "Галерея",
  "works3d.lead": "Интерьерные сцены, которые я сама смоделировала, осветила и отрендерила. Листайте кнопками, стрелками на клавиатуре или свайпом.",
  "works3d.title": "3D-портфолио",
  "works3d.videoFallback": "Ваш браузер не может воспроизвести это видео.",
  "works3d.videoLabel": "Магическая библиотека, 3D-анимация"
}
```

## i18n/fr.json

```json
{
  "a11y.skip": "Aller au contenu",
  "brand.full": "Diana Dzhadrinova",
  "brand.short": "Diana D.",
  "common.downloadCv": "Télécharger le CV",
  "common.loading": "Chargement...",
  "common.onThisPage": "Sur cette page",
  "contact.cv": "CV",
  "contact.cvLink": "Télécharger mon CV (PDF)",
  "contact.email": "E-mail",
  "contact.github": "GitHub",
  "contact.lead": "Le plus rapide pour me joindre est l’e-mail. Je réponds en général en quelques jours.",
  "contact.linkedin": "LinkedIn",
  "contact.linksTitle": "Liens de contact",
  "contact.note": "Je ne publie ni numéro de téléphone ni adresse. Les liens vers GitHub et LinkedIn s’ouvrent dans un nouvel onglet.",
  "contact.title": "Contact",
  "content.empty": "Rien ici pour le moment.",
  "content.loadError": "Impossible de charger cette liste. Veuillez recharger la page.",
  "footer.ai": "Réalisé avec l’aide de l’IA · 2026",
  "footer.creditFonts": "Polices : Anton et Noto Serif (SIL Open Font License)",
  "footer.creditMusic": "Musique : TRACK TITLE, AUTHOR (LICENCE)",
  "footer.creditPhotos": "Photos : Mariya Mamedova (avec autorisation)",
  "footer.github": "GitHub",
  "footer.linkedin": "LinkedIn",
  "footer.privacy": "Confidentialité",
  "gallery.counter": "{n} / {total}",
  "gallery.familyPhoto": "Photo de famille",
  "gallery.next": "Suivant",
  "gallery.photoBy": "Photo : {name}",
  "gallery.prev": "Précédent",
  "gallery.roleDescription": "galerie",
  "gallery.show": "Afficher {n} sur {total} : {title}",
  "gallery.software": "Logiciel",
  "hobbies.activitiesTitle": "Activités",
  "hobbies.animeText": "Je regarde des anime et je note ce que j’ai déjà vu. C’est de là qu’est né mon projet AnimeTracker.",
  "hobbies.animeTitle": "Anime",
  "hobbies.celloText": "Je joue du violoncelle. Travailler un instrument m’a appris la patience et l’attention aux détails.",
  "hobbies.celloTitle": "Violoncelle",
  "hobbies.galleryLabel": "Photos",
  "hobbies.gamesText": "Je joue aux jeux vidéo pour me détendre, et j’aime observer comment leurs mondes et leurs intérieurs sont conçus.",
  "hobbies.gamesTitle": "Jeux vidéo",
  "hobbies.gymText": "L’entraînement régulier m’aide à rester concentrée et me donne de l’énergie pour les longues journées d’études.",
  "hobbies.gymTitle": "Salle de sport",
  "hobbies.hobbiesTitle": "Loisirs",
  "hobbies.interestsTitle": "Centres d’intérêt",
  "hobbies.kpopText": "Le k-pop est ce que j’écoute le plus quand j’étudie ou que je modélise.",
  "hobbies.kpopTitle": "K-pop",
  "hobbies.languagesText": "J’apprends le kazakh et le français. Traduire ce site a fait partie de l’entraînement.",
  "hobbies.languagesTitle": "Apprendre des langues",
  "hobbies.lead": "Ce que je fais quand je n’étudie pas.",
  "hobbies.mangaText": "Je lis des mangas japonais et des manhwas coréens, surtout pour le dessin et les longues histoires.",
  "hobbies.mangaTitle": "Manga et manhwa",
  "hobbies.modellingLink": "Voir mes travaux 3D",
  "hobbies.modellingText": "Je modélise et je rends des intérieurs dans 3ds Max. Mes scènes sont sur la page Portfolio 3D.",
  "hobbies.modellingTitle": "Modélisation 3D",
  "hobbies.photosTitle": "Photos",
  "hobbies.spotifyLink": "Ma playlist sur Spotify (s’ouvre dans un nouvel onglet)",
  "hobbies.teamText": "À l’université, je travaille souvent en équipes de quatre ou cinq personnes, où je m’occupe de l’analyse et des exigences.",
  "hobbies.teamTitle": "Projets d’équipe",
  "hobbies.title": "Loisirs et centres d’intérêt",
  "home.about1": "À l’université, j’apprends comment les systèmes d’information aident une entreprise, de l’analyse et des exigences jusqu’aux bases de données et au développement web. Dans les projets d’équipe, je prends souvent la partie analyse : je définis ce que le système doit faire et je le décris sous forme d’exigences et de fonctions claires.",
  "home.about2": "En dehors des études, je vais à la salle de sport, je joue du violoncelle et je modélise des intérieurs en 3D. Je parle anglais et russe et j’apprends le kazakh et le français, c’est pourquoi ce site existe dans ces quatre langues.",
  "home.aboutTitle": "À propos de moi",
  "home.contactMe": "Me contacter",
  "home.intro": "Je suis en troisième année de systèmes d’information à l’Université technique kazakh-britannique d’Almaty. J’aime transformer des idées en exigences claires et en sites simples et utiles, et pendant mon temps libre je crée des scènes 3D. Vous trouverez ici mes études, mes projets, mes travaux 3D et mes loisirs.",
  "home.nameFirst": "Diana",
  "home.nameLast": "Dzhadrinova",
  "home.open": "Ouvrir",
  "home.photoAlt": "Diana Dzhadrinova, photo portrait",
  "home.rowContact": "E-mail, GitHub, LinkedIn et mon CV.",
  "home.rowHobbies": "Sport, violoncelle, modélisation 3D et ce que je lis, regarde et joue.",
  "home.rowProjects": "Projets universitaires et personnels, avec mon rôle dans chacun.",
  "home.rowStudy": "Formation à la KBTU, matières validées et projets d’avenir.",
  "home.rowWorks3d": "Scènes d’intérieur et l’animation de la Bibliothèque magique.",
  "home.sectionsTitle": "Rubriques",
  "lang.changeLabel": "Changer de langue",
  "lang.en.name": "Anglais",
  "lang.en.native": "English",
  "lang.en.short": "EN",
  "lang.fr.name": "Français",
  "lang.fr.native": "Français",
  "lang.fr.short": "FR",
  "lang.kk.name": "Kazakh",
  "lang.kk.native": "Қазақша",
  "lang.kk.short": "KZ",
  "lang.ru.name": "Russe",
  "lang.ru.native": "Русский",
  "lang.ru.short": "RU",
  "lang.switchLabel": "Langue du site",
  "menu.close": "Fermer",
  "menu.label": "Menu du site",
  "menu.language": "Langue",
  "menu.music": "Musique",
  "menu.open": "Menu",
  "meta.contact.description": "Contacter Diana Dzhadrinova : e-mail, GitHub, LinkedIn et téléchargement du CV.",
  "meta.contact.title": "Contact | Diana Dzhadrinova",
  "meta.hobbies.description": "Loisirs et centres d’intérêt de Diana Dzhadrinova : salle de sport, violoncelle, modélisation 3D, manga et manhwa, anime, k-pop et jeux vidéo.",
  "meta.hobbies.title": "Loisirs et centres d’intérêt | Diana Dzhadrinova",
  "meta.home.description": "Diana Dzhadrinova, étudiante en systèmes d’information à la KBTU d’Almaty : à propos, études, projets, travaux 3D et loisirs.",
  "meta.home.title": "Diana Dzhadrinova | À propos",
  "meta.notFound.description": "Cette page n’existe pas.",
  "meta.notFound.title": "Page introuvable | Diana Dzhadrinova",
  "meta.privacy.description": "Déclaration de confidentialité : ce site garde seulement vos réglages de langue et de musique dans votre navigateur et n’utilise aucun suivi.",
  "meta.privacy.title": "Confidentialité | Diana Dzhadrinova",
  "meta.projects.description": "Projets de Diana Dzhadrinova : projets personnels et en équipe en systèmes d’information, technologies et son rôle dans chacun.",
  "meta.projects.title": "Portfolio SI | Diana Dzhadrinova",
  "meta.study.description": "Formation de Diana Dzhadrinova : systèmes d’information à l’Université technique kazakh-britannique, matières validées et projets d’avenir.",
  "meta.study.title": "Études | Diana Dzhadrinova",
  "meta.works3d.description": "Scènes 3D de Diana Dzhadrinova : salon, salle de bain, Bibliothèque magique, maison japonaise avec jardin et l’animation de la Bibliothèque magique.",
  "meta.works3d.title": "Portfolio 3D | Diana Dzhadrinova",
  "nav.contact": "Contact",
  "nav.hobbies": "Loisirs",
  "nav.home": "À propos",
  "nav.label": "Menu principal",
  "nav.projects": "Portfolio SI",
  "nav.study": "Études",
  "nav.works3d": "Portfolio 3D",
  "notFound.home": "Aller à l’accueil",
  "notFound.text": "Cette adresse n’existe pas sur le site. La page a peut-être été déplacée, ou le lien contient une faute.",
  "notFound.title": "Page introuvable",
  "player.label": "Musique de fond",
  "player.mute": "Muet",
  "player.pause": "Mettre la musique en pause",
  "player.play": "Lancer la musique",
  "player.volume": "Volume",
  "privacy.contactText": "Si vous avez une question sur la confidentialité de ce site, écrivez-moi par e-mail.",
  "privacy.contactTitle": "Questions",
  "privacy.hostingText": "Le site est hébergé par InfinityFree. Comme tout serveur web, il peut garder des journaux techniques et déposer un court cookie de sécurité pour vérifier qu’un visiteur n’est pas un robot. Je n’utilise pas ces données.",
  "privacy.hostingTitle": "Hébergement",
  "privacy.langText": "Enregistrée dans le stockage local de votre navigateur sous le nom « lang », pour que l’écran d’accueil ne s’affiche plus et que les pages s’ouvrent dans votre langue.",
  "privacy.langTitle": "Votre langue",
  "privacy.lead": "Ce site ne collecte aucune information sur vous. Il retient seulement deux réglages, et il les garde dans votre propre navigateur.",
  "privacy.musicText": "Enregistrés dans le stockage local sous le nom « music » : lecture en cours ou non, volume et mode muet. La position de lecture est gardée dans le stockage de session seulement jusqu’à la fermeture de l’onglet.",
  "privacy.musicTitle": "Vos réglages de musique",
  "privacy.noThirdText": "Les polices, la musique et les images sont hébergées sur ce site. Il n’y a ni lecteur intégré ni widget. GitHub, LinkedIn et Spotify ne s’ouvrent que si vous cliquez sur leurs liens, et leurs propres règles de confidentialité s’appliquent alors.",
  "privacy.noThirdTitle": "Rien venant d’autres services",
  "privacy.noTrackingText": "Pas d’analyse d’audience, pas de publicité, pas de pixels de suivi et aucun cookie déposé par ce site.",
  "privacy.noTrackingTitle": "Aucun suivi",
  "privacy.notTitle": "Ce que le site ne fait pas",
  "privacy.storedNote": "Ces données ne quittent jamais votre appareil et je ne peux pas les voir. Pour les supprimer, effacez les données de ce site dans les réglages de votre navigateur.",
  "privacy.storedTitle": "Ce que le site enregistre",
  "privacy.title": "Confidentialité",
  "privacy.updated": "Dernière mise à jour : décembre 2026.",
  "projects.ach1Text": "J’ai planifié, conçu et réalisé seule ce site personnel en anglais, kazakh, russe et français, puis je l’ai publié sur un hébergement gratuit.",
  "projects.ach1Title": "Un site en quatre langues",
  "projects.ach2Text": "J’ai présenté à l’université mes parties de projets d’équipe : les objectifs métier et les fonctions du système BeautyStore, et les exigences du système de réservation de salle de sport.",
  "projects.ach2Title": "Présentations de projets d’équipe",
  "projects.achievementsTitle": "Réalisations",
  "projects.lead": "Projets personnels et en équipe. Pour le travail en équipe, j’indique la partie que j’ai réalisée moi-même.",
  "projects.link": "Lien",
  "projects.listTitle": "Projets",
  "projects.repo": "Code sur GitHub",
  "projects.repoLabel": "{title} : code sur GitHub (s’ouvre dans un nouvel onglet)",
  "projects.role": "Mon rôle",
  "projects.stack": "Technologies",
  "projects.title": "Portfolio SI",
  "status.langError": "Impossible de charger cette langue. Veuillez réessayer.",
  "study.educationText": "Les systèmes d’information relient l’entreprise et l’informatique. Nous étudions comment les entreprises utilisent les données, comment analyser et décrire un système avant de le construire, et comment le construire : bases de données, programmation et développement web.",
  "study.educationTitle": "Formation",
  "study.lead": "Ce que j’étudie, ce que j’ai déjà validé et ce que je veux faire ensuite.",
  "study.planCareerText": "Travailler comme analyste métier ou analyste système, ou en développement front-end, dans une équipe qui crée des produits utilisés chaque jour.",
  "study.planCareerTitle": "Carrière",
  "study.planSkillsText": "Progresser en exigences, UML et bases de données, et ajouter des scènes animées à mon portfolio 3D.",
  "study.planSkillsTitle": "Compétences",
  "study.planStudyText": "Terminer ma licence en systèmes d’information et continuer à progresser en kazakh et en français.",
  "study.planStudyTitle": "Études",
  "study.plansTitle": "Projets d’avenir",
  "study.programme": "Systèmes d’information, licence",
  "study.programmeLabel": "Programme",
  "study.start": "YYYY",
  "study.startLabel": "Début des études",
  "study.subjectsIntro": "Les matières que j’ai déjà validées. Les notes ne sont pas publiées sur ce site.",
  "study.subjectsTitle": "Matières validées",
  "study.title": "Études",
  "study.university": "Université technique kazakh-britannique (KBTU), Almaty",
  "study.universityLabel": "Université",
  "study.year": "3e année",
  "study.yearLabel": "Année d’études",
  "welcome.all": "Hello · Сәлем · Привет · Bonjour",
  "welcome.hello.en": "Hello",
  "welcome.hello.fr": "Bonjour",
  "welcome.hello.kk": "Сәлем",
  "welcome.hello.ru": "Привет",
  "welcome.title": "Choisissez une langue",
  "works3d.allWorks": "Tous les travaux",
  "works3d.animationText": "Une courte animation de ma scène Bibliothèque magique. La vidéo ne démarre pas toute seule et commence sans le son : appuyez sur Lecture pour la regarder.",
  "works3d.animationTitle": "Bibliothèque magique : animation",
  "works3d.galleryLabel": "Travaux 3D",
  "works3d.galleryTitle": "Galerie",
  "works3d.lead": "Des scènes d’intérieur que j’ai modélisées, éclairées et rendues moi-même. Parcourez-les avec les boutons, les flèches du clavier ou en balayant l’écran.",
  "works3d.title": "Portfolio 3D",
  "works3d.videoFallback": "Votre navigateur ne peut pas lire cette vidéo.",
  "works3d.videoLabel": "Bibliothèque magique, animation 3D"
}
```

## content/works3d.json

```json
{
  "_comment": "Gallery on 3d.html. Images: WebP, 200 KB or less, EXIF removed. thumb: small version (about 480 px wide). software: null hides the row. TODO: check alt texts and software for each work.",
  "items": [
    {
      "id": "3d-01",
      "src": "assets/img/3d-living-room.webp",
      "thumb": "assets/img/3d-living-room-thumb.webp",
      "width": 1600,
      "height": 1200,
      "title": {
        "kk": "Қонақ бөлмесі",
        "ru": "Гостиная",
        "en": "Living room",
        "fr": "Salon"
      },
      "subtitle": {
        "kk": "3D сахна",
        "ru": "3D-сцена",
        "en": "3D scene",
        "fr": "Scène 3D"
      },
      "description": {
        "kk": "Интерьер сахнасы: модельдеу, материалдар, жарық және соңғы рендер.",
        "ru": "Интерьерная сцена: моделирование, материалы, свет и финальный рендер.",
        "en": "Interior scene: modelling, materials, lighting and final render.",
        "fr": "Scène d’intérieur : modélisation, matériaux, éclairage et rendu final."
      },
      "software": "Blender",
      "alt": {
        "kk": "Қонақ бөлмесі интерьерінің 3D рендері",
        "ru": "3D-рендер интерьера гостиной",
        "en": "3D render of a living room interior",
        "fr": "Rendu 3D de l’intérieur d’un salon"
      }
    },
    {
      "id": "3d-02",
      "src": "assets/img/3d-bathroom.webp",
      "thumb": "assets/img/3d-bathroom-thumb.webp",
      "width": 1600,
      "height": 1200,
      "title": {
        "kk": "Жуынатын бөлме",
        "ru": "Ванная комната",
        "en": "Bathroom",
        "fr": "Salle de bain"
      },
      "subtitle": {
        "kk": "3D сахна",
        "ru": "3D-сцена",
        "en": "3D scene",
        "fr": "Scène 3D"
      },
      "description": {
        "kk": "Интерьер сахнасы: модельдеу, материалдар, жарық және соңғы рендер.",
        "ru": "Интерьерная сцена: моделирование, материалы, свет и финальный рендер.",
        "en": "Interior scene: modelling, materials, lighting and final render.",
        "fr": "Scène d’intérieur : modélisation, matériaux, éclairage et rendu final."
      },
      "software": null,
      "alt": {
        "kk": "Жуынатын бөлме интерьерінің 3D рендері",
        "ru": "3D-рендер интерьера ванной комнаты",
        "en": "3D render of a bathroom interior",
        "fr": "Rendu 3D de l’intérieur d’une salle de bain"
      }
    },
    {
      "id": "3d-03",
      "src": "assets/img/3d-magic-library.webp",
      "thumb": "assets/img/3d-magic-library-thumb.webp",
      "width": 1600,
      "height": 1200,
      "title": {
        "kk": "Сиқырлы кітапхана",
        "ru": "Магическая библиотека",
        "en": "Magic library",
        "fr": "Bibliothèque magique"
      },
      "subtitle": {
        "kk": "3D сахна және анимация",
        "ru": "3D-сцена и анимация",
        "en": "3D scene and animation",
        "fr": "Scène 3D et animation"
      },
      "description": {
        "kk": "Қиял-ғажайып кітапхана сахнасы. Осы сахнаның анимациясы беттің төменгі жағында.",
        "ru": "Сказочная библиотека. Анимация этой сцены находится ниже на странице.",
        "en": "A fantasy library scene. The animation of this scene is further down the page.",
        "fr": "Une bibliothèque imaginaire. L’animation de cette scène se trouve plus bas sur la page."
      },
      "software": null,
      "alt": {
        "kk": "Биік кітап сөрелері бар сиқырлы кітапхананың 3D рендері",
        "ru": "3D-рендер магической библиотеки с высокими книжными полками",
        "en": "3D render of a magic library with tall bookshelves",
        "fr": "Rendu 3D d’une bibliothèque magique aux hautes étagères"
      }
    },
    {
      "id": "3d-04",
      "src": "assets/img/3d-japanese-house-1.webp",
      "thumb": "assets/img/3d-japanese-house-1-thumb.webp",
      "width": 1600,
      "height": 1200,
      "title": {
        "kk": "Бақшасы бар жапон үйі",
        "ru": "Японский дом с садом",
        "en": "Japanese house with garden",
        "fr": "Maison japonaise avec jardin"
      },
      "subtitle": {
        "kk": "3D сахна",
        "ru": "3D-сцена",
        "en": "3D scene",
        "fr": "Scène 3D"
      },
      "description": {
        "kk": "Интерьер сахнасы: модельдеу, материалдар, жарық және соңғы рендер.",
        "ru": "Интерьерная сцена: моделирование, материалы, свет и финальный рендер.",
        "en": "Interior scene: modelling, materials, lighting and final render.",
        "fr": "Scène d’intérieur : modélisation, matériaux, éclairage et rendu final."
      },
      "software": null,
      "alt": {
        "kk": "Бақшасы бар жапон үйінің 3D рендері, бірінші көрініс",
        "ru": "3D-рендер японского дома с садом, первый ракурс",
        "en": "3D render of a Japanese house with a garden, first view",
        "fr": "Rendu 3D d’une maison japonaise avec jardin, première vue"
      }
    },
    {
      "id": "3d-05",
      "src": "assets/img/3d-japanese-house-2.webp",
      "thumb": "assets/img/3d-japanese-house-2-thumb.webp",
      "width": 1600,
      "height": 1200,
      "title": {
        "kk": "Бақшасы бар жапон үйі",
        "ru": "Японский дом с садом",
        "en": "Japanese house with garden",
        "fr": "Maison japonaise avec jardin"
      },
      "subtitle": {
        "kk": "3D сахна",
        "ru": "3D-сцена",
        "en": "3D scene",
        "fr": "Scène 3D"
      },
      "description": {
        "kk": "Интерьер сахнасы: модельдеу, материалдар, жарық және соңғы рендер.",
        "ru": "Интерьерная сцена: моделирование, материалы, свет и финальный рендер.",
        "en": "Interior scene: modelling, materials, lighting and final render.",
        "fr": "Scène d’intérieur : modélisation, matériaux, éclairage et rendu final."
      },
      "software": null,
      "alt": {
        "kk": "Бақшасы бар жапон үйінің 3D рендері, екінші көрініс",
        "ru": "3D-рендер японского дома с садом, второй ракурс",
        "en": "3D render of a Japanese house with a garden, second view",
        "fr": "Rendu 3D d’une maison japonaise avec jardin, seconde vue"
      }
    }
  ]
}
```

## content/photos.json

```json
{
  "_comment": "Gallery on hobbies.html. Photos by Mariya Mamedova are used with her permission. The family photo (IMG-05) is left out on purpose (privacy assessment). credit.type: \"photo\" shows \"Photo: name\", \"family\" shows \"Family photo\". Remove EXIF/GPS before uploading.",
  "items": [
    {
      "id": "img-02",
      "src": "assets/img/cello.webp",
      "thumb": "assets/img/cello-thumb.webp",
      "width": 1200,
      "height": 1600,
      "title": {
        "kk": "Виолончельде ойнап отырмын",
        "ru": "Играю на виолончели",
        "en": "Playing the cello",
        "fr": "En train de jouer du violoncelle"
      },
      "credit": {
        "type": "photo",
        "name": {
          "kk": "Мария Мамедова",
          "ru": "Мария Мамедова",
          "en": "Mariya Mamedova",
          "fr": "Mariya Mamedova"
        }
      },
      "alt": {
        "kk": "Диана виолончельде ойнап отыр",
        "ru": "Диана играет на виолончели",
        "en": "Diana playing the cello",
        "fr": "Diana joue du violoncelle"
      }
    },
    {
      "id": "img-03",
      "src": "assets/img/me1.webp",
      "thumb": "assets/img/me1-thumb.webp",
      "width": 1200,
      "height": 1600,
      "title": {
        "kk": "ҚБТУ ғимаратының алдында",
        "ru": "У здания КБТУ",
        "en": "At KBTU",
        "fr": "Devant la KBTU"
      },
      "credit": {
        "type": "photo",
        "name": {
          "kk": "Мария Мамедова",
          "ru": "Мария Мамедова",
          "en": "Mariya Mamedova",
          "fr": "Mariya Mamedova"
        }
      },
      "alt": {
        "kk": "Диана ҚБТУ ғимаратының алдында",
        "ru": "Диана у здания КБТУ",
        "en": "Diana in front of the KBTU building",
        "fr": "Diana devant le bâtiment de la KBTU"
      }
    },
    {
      "id": "img-04",
      "src": "assets/img/me2.webp",
      "thumb": "assets/img/me2-thumb.webp",
      "width": 1200,
      "height": 1600,
      "title": {
        "kk": "Күзгі кеш",
        "ru": "Осенний вечер",
        "en": "Autumn evening",
        "fr": "Soir d’automne"
      },
      "credit": {
        "type": "photo",
        "name": {
          "kk": "Мария Мамедова",
          "ru": "Мария Мамедова",
          "en": "Mariya Mamedova",
          "fr": "Mariya Mamedova"
        }
      },
      "alt": {
        "kk": "Диана күзгі кеште далада",
        "ru": "Диана на улице осенним вечером",
        "en": "Diana outdoors on an autumn evening",
        "fr": "Diana dehors un soir d’automne"
      }
    }
  ]
}
```

## content/projects.json

```json
{
  "_comment": "Projects on projects.html. The repository link is shown ONLY when \"public\" is true and \"repoUrl\" is an https address. Set public to true only after checking the repository is public and has no secrets. TODO: check stack and descriptions.",
  "items": [
    {
      "id": "anime-tracker",
      "title": {
        "kk": "AnimeTracker",
        "ru": "AnimeTracker",
        "en": "AnimeTracker",
        "fr": "AnimeTracker"
      },
      "type": {
        "kk": "Жеке жоба",
        "ru": "Личный проект",
        "en": "Personal project",
        "fr": "Projet personnel"
      },
      "description": {
        "kk": "Көрген және көргім келетін аниме тізімін жүргізуге арналған сайт.",
        "ru": "Сайт для списка аниме, которые я посмотрела и хочу посмотреть.",
        "en": "A website for keeping a list of anime I have watched and want to watch.",
        "fr": "Un site pour tenir la liste des anime que j’ai vus et que je veux voir."
      },
      "role": {
        "kk": "Барлығы: идея, дизайн және код",
        "ru": "Всё: идея, дизайн и код",
        "en": "Everything: idea, design and code",
        "fr": "Tout : idée, design et code"
      },
      "stack": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "repoUrl": "https://github.com/nyashkaaaa/AnimeTracker",
      "public": false
    },
    {
      "id": "personal-website",
      "title": {
        "kk": "Жеке сайт",
        "ru": "Личный сайт",
        "en": "Personal website",
        "fr": "Site personnel"
      },
      "type": {
        "kk": "Жеке жоба, TSIS #01",
        "ru": "Личный проект, TSIS #01",
        "en": "Personal project, TSIS #01",
        "fr": "Projet personnel, TSIS #01"
      },
      "description": {
        "kk": "Осы сайт: төрт тілдегі алты бет, фото және 3D галерея, музыка ойнатқышы, фреймворксыз және бақылаусыз.",
        "ru": "Этот сайт: шесть страниц на четырёх языках, фото- и 3D-галерея и музыкальный плеер, без фреймворков и отслеживания.",
        "en": "This site: six pages in four languages, a photo and 3D gallery and a music player, without frameworks or tracking.",
        "fr": "Ce site : six pages en quatre langues, une galerie photo et 3D et un lecteur de musique, sans framework ni suivi."
      },
      "role": {
        "kk": "Талаптар, дизайн, код және жариялау",
        "ru": "Требования, дизайн, код и публикация",
        "en": "Requirements, design, code and deployment",
        "fr": "Exigences, design, code et mise en ligne"
      },
      "stack": [
        "HTML5",
        "CSS",
        "JavaScript",
        "JSON",
        "Apache"
      ],
      "repoUrl": null,
      "public": false
    },
    {
      "id": "recipe-book",
      "title": {
        "kk": "Рецепттер кітабы",
        "ru": "Книга рецептов",
        "en": "Recipe book",
        "fr": "Livre de recettes"
      },
      "type": {
        "kk": "Оқу жобасы",
        "ru": "Учебный проект",
        "en": "Learning project",
        "fr": "Projet d’apprentissage"
      },
      "description": {
        "kk": "Рецепттерді сақтауға арналған Angular қосымшасы. Оны компоненттерді, сигналдарды және TypeScript-ті үйрену үшін жасап жатырмын.",
        "ru": "Приложение на Angular для хранения рецептов, которое я делаю, чтобы изучить компоненты, сигналы и TypeScript.",
        "en": "An Angular application for saving recipes, which I build to learn components, signals and TypeScript.",
        "fr": "Une application Angular pour enregistrer des recettes, que je construis pour apprendre les composants, les signals et TypeScript."
      },
      "role": {
        "kk": "Барлығы: дизайн және код",
        "ru": "Всё: дизайн и код",
        "en": "Everything: design and code",
        "fr": "Tout : design et code"
      },
      "stack": [
        "Angular",
        "TypeScript"
      ],
      "repoUrl": null,
      "public": false
    },
    {
      "id": "gym-booking",
      "title": {
        "kk": "Спортзал сабақтарына жазылу жүйесі",
        "ru": "Система записи на занятия в спортзале",
        "en": "Gym class booking system",
        "fr": "Système de réservation de cours de sport"
      },
      "type": {
        "kk": "Командалық семестрлік жоба",
        "ru": "Командный семестровый проект",
        "en": "Team semester project",
        "fr": "Projet d’équipe semestriel"
      },
      "description": {
        "kk": "Спортзал мүшелері сабақ кестесін көріп, орын брондай алатын жүйе.",
        "ru": "Система, в которой посетители спортзала видят расписание занятий и записываются на них.",
        "en": "A system where gym members can see the class schedule and book a place.",
        "fr": "Un système où les membres d’une salle de sport voient le planning des cours et réservent une place."
      },
      "role": {
        "kk": "Жүйелік талдау және талаптар",
        "ru": "Системный анализ и требования",
        "en": "System analysis and requirements",
        "fr": "Analyse système et exigences"
      },
      "stack": [
        "UML",
        "Requirements specification"
      ],
      "repoUrl": null,
      "public": false
    },
    {
      "id": "beautystore",
      "title": {
        "kk": "BeautyStore",
        "ru": "BeautyStore",
        "en": "BeautyStore",
        "fr": "BeautyStore"
      },
      "type": {
        "kk": "Командалық жоба (5 адам), Customer Information and E-commerce Systems",
        "ru": "Командный проект (5 человек), Customer Information and E-commerce Systems",
        "en": "Team project (5 people), Customer Information and E-commerce Systems",
        "fr": "Projet d’équipe (5 personnes), Customer Information and E-commerce Systems"
      },
      "description": {
        "kk": "Мыңдаған клиенті бар онлайн косметика дүкені сатып алулар мен тауар қаралымы туралы деректерін пайдаланбаған. Біз мәселені талдап, жекелендіру мен KPI бар электрондық коммерция шешімін ұсындық.",
        "ru": "Интернет-магазин косметики с тысячами клиентов не использовал данные о покупках и просмотрах товаров. Мы проанализировали проблему и предложили e-commerce-решение с персонализацией и KPI.",
        "en": "An online cosmetics store with thousands of customers did not use its data on purchases and product views. We analysed the problem and proposed an e-commerce solution with personalisation and KPIs.",
        "fr": "Une boutique de cosmétiques en ligne avec des milliers de clients n’utilisait pas ses données d’achats et de consultations. Nous avons analysé le problème et proposé une solution e-commerce avec personnalisation et KPI."
      },
      "role": {
        "kk": "Бизнес-мақсаттар және жүйе функционалы",
        "ru": "Бизнес-цели и функциональность системы",
        "en": "Business objectives and system functionality",
        "fr": "Objectifs métier et fonctionnalités du système"
      },
      "stack": [
        "Business analysis",
        "E-commerce",
        "KPI"
      ],
      "repoUrl": null,
      "public": false
    }
  ]
}
```

## content/subjects.json

```json
{
  "_comment": "EXAMPLE LIST, NOT REAL DATA: replace with the subjects you have actually completed (from your transcript). No grades, ever.",
  "items": [
    {
      "id": "s01",
      "name": {
        "kk": "Бағдарламалауға кіріспе",
        "ru": "Введение в программирование",
        "en": "Introduction to Programming",
        "fr": "Introduction à la programmation"
      }
    },
    {
      "id": "s02",
      "name": {
        "kk": "Объектіге бағытталған бағдарламалау",
        "ru": "Объектно-ориентированное программирование",
        "en": "Object-Oriented Programming",
        "fr": "Programmation orientée objet"
      }
    },
    {
      "id": "s03",
      "name": {
        "kk": "Дискретті математика",
        "ru": "Дискретная математика",
        "en": "Discrete Mathematics",
        "fr": "Mathématiques discrètes"
      }
    },
    {
      "id": "s04",
      "name": {
        "kk": "Математикалық талдау",
        "ru": "Математический анализ",
        "en": "Calculus",
        "fr": "Analyse mathématique"
      }
    },
    {
      "id": "s05",
      "name": {
        "kk": "Дерекқор жүйелері",
        "ru": "Системы баз данных",
        "en": "Database Systems",
        "fr": "Systèmes de bases de données"
      }
    },
    {
      "id": "s06",
      "name": {
        "kk": "Веб-әзірлеу",
        "ru": "Веб-разработка",
        "en": "Web Development",
        "fr": "Développement web"
      }
    },
    {
      "id": "s07",
      "name": {
        "kk": "Ақпараттық жүйелер негіздері",
        "ru": "Основы информационных систем",
        "en": "Fundamentals of Information Systems",
        "fr": "Fondements des systèmes d’information"
      }
    },
    {
      "id": "s08",
      "name": {
        "kk": "Статистика",
        "ru": "Статистика",
        "en": "Statistics",
        "fr": "Statistiques"
      }
    }
  ]
}
```

## tools/check-i18n-keys.js

```javascript
#!/usr/bin/env node
// NFR-07 test: compares the keys of all i18n/*.json files and checks that every key used in the
// HTML and JS exists. Also checks that every text in content/*.json has all languages.
// No dependencies. Run from the repository root:  node tools/check-i18n-keys.js
// Exit code 0 = no errors, 1 = errors found. Warnings do not fail the check.

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const I18N_DIR = path.join(ROOT, 'i18n');
const CONTENT_DIR = path.join(ROOT, 'content');
const JS_DIR = path.join(ROOT, 'js');
const REFERENCE = 'en';

const errors = [];
const warnings = [];

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    errors.push(`${path.relative(ROOT, file)}: invalid JSON (${error.message})`);
    return null;
  }
}

function listFiles(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(ext))
    .map((name) => path.join(dir, name));
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

// ---------- 1. Same keys in every dictionary ----------
const dictionaries = {};
for (const file of listFiles(I18N_DIR, '.json')) {
  const code = path.basename(file, '.json');
  const data = readJson(file);
  if (data) dictionaries[code] = data;
}

const codes = Object.keys(dictionaries).sort();
if (!dictionaries[REFERENCE]) {
  console.error(`Missing reference dictionary i18n/${REFERENCE}.json`);
  process.exit(1);
}

const referenceKeys = new Set(Object.keys(dictionaries[REFERENCE]));

for (const code of codes) {
  const dict = dictionaries[code];
  const keys = new Set(Object.keys(dict));
  for (const key of referenceKeys) {
    if (!keys.has(key)) errors.push(`i18n/${code}.json: missing key "${key}"`);
  }
  for (const key of keys) {
    if (!referenceKeys.has(key)) errors.push(`i18n/${code}.json: extra key "${key}" (not in ${REFERENCE}.json)`);
    const value = dict[key];
    if (typeof value !== 'string') errors.push(`i18n/${code}.json: "${key}" is not a string`);
    else if (!value.trim()) errors.push(`i18n/${code}.json: "${key}" is empty`);
    else if (/[—]/.test(value)) warnings.push(`i18n/${code}.json: "${key}" contains an em dash`);
  }
}

// ---------- 2. Keys used in HTML and JS exist ----------
const namespaces = new Set([...referenceKeys].map((key) => key.split('.')[0]));
const used = new Map(); // key -> first place it is used

function use(key, where) {
  if (!used.has(key)) used.set(key, where);
}

const KEY_PATTERN = /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+$/;
const FILE_PATTERN = /\.(html|js|json|css|webp|png|jpg|mp4|mp3|pdf|woff2|md)$/;
const htmlFiles = listFiles(ROOT, '.html');
const pages = new Set();

for (const file of htmlFiles) {
  const name = path.basename(file);
  const html = fs.readFileSync(file, 'utf8');

  const page = html.match(/<body[^>]*\sdata-page="([^"]+)"/);
  if (page) pages.add(page[1]);
  else warnings.push(`${name}: <body> has no data-page attribute`);

  if (/\sstyle="/i.test(html)) errors.push(`${name}: inline style attribute found`);

  for (const match of html.matchAll(/data-i18n="([^"]+)"/g)) use(match[1], name);
  for (const match of html.matchAll(/data-(?:label|thumbs)-key="([^"]+)"/g)) use(match[1], name);
  for (const match of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    match[1].split(';').forEach((pair) => {
      const key = pair.split(':')[1];
      if (key) use(key.trim(), name);
    });
  }

  // Fallback English text in the HTML should match en.json (shown when JS or JSON fails).
  for (const match of html.matchAll(/<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>([^<]*)<\/\1>/g)) {
    const key = match[2];
    const text = decodeEntities(match[3]).replace(/\s+/g, ' ').trim();
    const expected = dictionaries[REFERENCE][key];
    if (text && typeof expected === 'string' && text !== expected) {
      warnings.push(`${name}: fallback text for "${key}" differs from ${REFERENCE}.json`);
    }
  }
}

for (const file of listFiles(JS_DIR, '.js')) {
  const name = `js/${path.basename(file)}`;
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/(['"`])([^'"`\s$]+?)\1/g)) {
    let value = match[2];
    // 'aria-label:player.label' style pairs
    if (value.includes(':')) value = value.split(':').pop();
    if (KEY_PATTERN.test(value) && !FILE_PATTERN.test(value) && namespaces.has(value.split('.')[0])) use(value, name);
  }
}

// Keys built at run time
for (const page of pages) {
  use(`meta.${page}.title`, 'i18n.js (page title)');
  use(`meta.${page}.description`, 'i18n.js (page description)');
}
for (const code of codes) {
  ['short', 'name', 'native'].forEach((part) => use(`lang.${code}.${part}`, 'layout.js (language buttons)'));
  use(`welcome.hello.${code}`, 'welcome.js (greeting)');
}

for (const [key, where] of used) {
  if (!referenceKeys.has(key)) errors.push(`${where}: uses key "${key}" that is not in ${REFERENCE}.json`);
}
for (const key of referenceKeys) {
  if (!used.has(key)) warnings.push(`i18n/${REFERENCE}.json: key "${key}" is not used anywhere`);
}

// ---------- 3. Content files have every language ----------
function isLocalized(value) {
  return value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).some((k) => codes.includes(k));
}

function checkContent(value, where) {
  if (Array.isArray(value)) {
    value.forEach((item, i) => checkContent(item, `${where}[${i}]`));
  } else if (isLocalized(value)) {
    for (const code of codes) {
      if (typeof value[code] !== 'string' || !value[code].trim()) errors.push(`${where}: missing "${code}" text`);
    }
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (key !== '_comment') checkContent(child, `${where}.${key}`);
    }
  }
}

for (const file of listFiles(CONTENT_DIR, '.json')) {
  const data = readJson(file);
  const name = `content/${path.basename(file)}`;
  if (!data) continue;
  if (!Array.isArray(data.items)) errors.push(`${name}: needs an "items" array`);
  checkContent(data, name);
}

// ---------- Report ----------
console.log(`Languages: ${codes.join(', ')} | keys in ${REFERENCE}.json: ${referenceKeys.size} | keys used: ${used.size}`);
warnings.forEach((line) => console.log(`warning  ${line}`));
errors.forEach((line) => console.log(`ERROR    ${line}`));

if (errors.length) {
  console.log(`\n${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}
console.log(`\nOK: all ${codes.length} dictionaries have the same keys. ${warnings.length} warning(s).`);
```

## README.md

````markdown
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
````

## AGENTS.md

````markdown
# Instructions for AI assistants

This repository is Diana Dzhadrinova's personal website (TSIS #01, Software Engineering, KBTU).
The requirements (FR-01 to FR-14, NFR-01 to NFR-10), acceptance criteria (AC-01 to AC-20) and the design
(sitemap, wireframes, architecture, UML, decisions D1 to D5) are in the TSIS report. Follow them.
If a request conflicts with them, say so instead of changing the behaviour silently.

## Scope

- In scope: the eight static pages, the language system, the music player, the galleries, the project list,
  content and translations, `.htaccess`, the key-check tool and documentation.
- Out of scope unless the owner asks: login, accounts, database, admin panel, comments, analytics,
  e-commerce, any server code. The contact form (FR-13) is optional and not built.

## File structure

```
*.html              one file per page; <body data-page="..."> names the page
css/tokens.css      all colours, fonts, sizes as CSS variables (change the look here)
css/layout.css      base, header, mobile menu, footer, single 768px breakpoint
css/components.css  buttons, language switcher, player, home rows, gallery, video, lists, welcome
js/main.js          entry point; loads page modules on demand
js/layout.js        header, footer, menu, PAGES list, SITE contact data
js/i18n.js          I18nService: resolveInitial, setLanguage, t, apply
js/settings.js      SettingsStore: localStorage "lang", "music"; sessionStorage "music-pos"
js/player.js        MusicPlayer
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
- No new dependencies, libraries, CDNs, external fonts, icon sets or embedded third-party players.
- Design rules: `border-radius: 0` everywhere; no gradients, shadows, blur, glassmorphism, emoji, icon fonts,
  checkmark bullets, card grids of three, coloured side stripes, animated arrows, Inter/Geist/Grotesk fonts.
  Only short fades, and they must respect `prefers-reduced-motion`.
- No em dashes in site text. Text colour is `--dark-brown` or `--ink`; never put `--brown` text on cream (3.99:1).
- Every control is at least 44 × 44 px, focus is always visible, everything works with the keyboard.
- Use relative paths in pages, except `404.html`, which uses absolute paths.

## Privacy rules

- The site stores only `lang` and `music` in localStorage and `music-pos` in sessionStorage. Nothing else.
- No cookies, analytics, tracking pixels, fingerprinting or requests to other domains.
- Audio and video must not download before the visitor presses Play (`preload="none"`, audio created on Play).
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
````
