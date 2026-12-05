"""Automated tests for TSIS #01 (report Task #06): navigation, languages, responsive layout, links,
accessibility (axe-core), gallery, error handling, privacy, performance.

How to run, from the repository root:
    python3 -m http.server 8767 > server.log 2>&1 &
    npm install axe-core@4          (only for the test, not part of the site)
    pip install playwright && python3 -m playwright install chromium
    python3 tools/tests/run_tests.py
It writes results.json and screenshots to ./evidence (both are ignored by git)."""
import asyncio, json, os, re
from playwright.async_api import async_playwright

B = "http://localhost:8767/"
PAGES = ["index.html", "study.html", "projects.html", "3d.html", "hobbies.html", "contact.html", "privacy.html"]
LANGS = ["kk", "ru", "en", "fr"]
EV = "evidence"
os.makedirs(EV, exist_ok=True)
AXE = open("node_modules/axe-core/axe.min.js").read()
results = {}


def rec(tid, ok, detail):
    results[tid] = {"pass": bool(ok), "detail": detail}
    print(("PASS " if ok else "FAIL ") + tid + ": " + str(detail)[:300])


async def new_page(browser, w=1280, h=820, intro_done=True):
    ctx = await browser.new_context(viewport={"width": w, "height": h})
    if intro_done:
        await ctx.add_init_script("try{sessionStorage.setItem('intro-done','1')}catch(e){}")
    page = await ctx.new_page()
    page.errors = []
    page.on("pageerror", lambda e: page.errors.append(str(e)))
    return ctx, page


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()

        # T01 navigation: every header link from every page
        ctx, pg = await new_page(b)
        bad = []
        for page in PAGES:
            await pg.goto(B + page + "?lang=en", wait_until="networkidle")
            links = await pg.eval_on_selector_all(".site-nav__link", "els => els.map(e => [e.textContent.trim(), e.getAttribute('href'), e.getAttribute('aria-current')])")
            if len(links) != 6:
                bad.append((page, "links", len(links)))
            for text, href, cur in links:
                r = await pg.request.get(B.rstrip('/') + href)
                if r.status != 200:
                    bad.append((page, href, r.status))
            current = [l for l in links if l[2] == "page"]
            if page not in ("privacy.html",) and len(current) != 1:
                bad.append((page, "aria-current", current))
        rec("T01", not bad, {"pages": len(PAGES), "links_each": 6, "problems": bad})

        # T02 in-page links: every #anchor in the page exists
        bad = []
        for page in PAGES:
            await pg.goto(B + page + "?lang=en", wait_until="networkidle")
            missing = await pg.evaluate("""() => Array.from(document.querySelectorAll('a[href^="#"]'))
                .map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h))""")
            bad += [(page, m) for m in missing]
        rec("T02", not bad, {"problems": bad})

        # T03 language switching on every page: html lang, title, no text left in English
        en = json.load(open("./i18n/en.json"))
        problems = []
        same_ok = {"Contact", "Programme", "Web", "Questions", "Diana", "Dzhadrinova", "Dyanne", "GPA", "2024", "GitHub", "LinkedIn", "Email", "K-pop", "3D", "MENU", "Anime"}
        for page in PAGES:
            await pg.goto(B + page + "?lang=en", wait_until="networkidle")
            for code in ["kk", "ru", "fr", "en"]:
                await pg.click(f".site-header .lang-switch__btn[data-lang='{code}']")
                await pg.wait_for_timeout(250)
                lang = await pg.evaluate("document.documentElement.lang")
                if lang != code:
                    problems.append((page, code, "html lang", lang))
                if code != "en":
                    left = await pg.evaluate("""(en) => Array.from(document.querySelectorAll('[data-i18n]'))
                        .filter(e => e.offsetParent !== null)
                        .map(e => [e.dataset.i18n, e.textContent.trim()])
                        .filter(([k, t]) => t && en[k] === t)""", en)
                    left = [l for l in left if l[1] not in same_ok and not l[0].startswith(("lang.", "brand.", "contact.github", "contact.linkedin", "footer.github", "footer.linkedin", "welcome."))]
                    if left:
                        problems.append((page, code, "untranslated", left[:5]))
        rec("T03", not problems, {"pages": len(PAGES), "languages": 4, "problems": problems})
        await pg.goto(B + "index.html?lang=kk", wait_until="networkidle")
        await pg.screenshot(path=f"{EV}/T03_home_kk.png")

        # T04 language kept between pages and after reload, section and scroll kept on switch
        await pg.goto(B + "projects.html?lang=en", wait_until="networkidle")
        await pg.evaluate("window.scrollTo(0, 900)")
        await pg.wait_for_timeout(200)
        before = await pg.evaluate("window.scrollY")
        # click without letting the test tool scroll to the button first
        await pg.evaluate("document.querySelector(\".site-header .lang-switch__btn[data-lang='kk']\").click()")
        await pg.wait_for_timeout(300)
        after = await pg.evaluate("window.scrollY")
        url_after = pg.url
        await pg.click(".site-nav__link[href*='study.html']")
        await pg.wait_for_load_state("networkidle")
        lang_next = await pg.evaluate("document.documentElement.lang")
        await pg.goto(B + "contact.html", wait_until="networkidle")  # no ?lang: uses saved choice
        lang_saved = await pg.evaluate("document.documentElement.lang")
        ok = before == after and "projects.html" in url_after and lang_next == "kk" and lang_saved == "kk"
        rec("T04", ok, {"scroll_before": before, "scroll_after": after, "next_page_lang": lang_next, "saved_lang_without_param": lang_saved})
        await ctx.close()

        # T05 intro: greeting cycles, language choice, wheel, skip; not shown again in the same visit
        ctx, pg = await new_page(b, intro_done=False)
        await pg.goto(B, wait_until="networkidle")
        shown = await pg.is_visible("[data-welcome]")
        w1 = await pg.text_content("[data-welcome-word]")
        await pg.wait_for_timeout(2300)
        w2 = await pg.text_content("[data-welcome-word]")
        await pg.screenshot(path=f"{EV}/T05_greeting.png")
        await pg.click("[data-welcome-lang='fr']")
        await pg.wait_for_timeout(500)
        lang = await pg.evaluate("document.documentElement.lang")
        wheel = await pg.is_visible("[data-wheel]")
        await pg.hover("[data-wheel] .wheel__center")  # pointing at the wheel stops it
        await pg.wait_for_timeout(200)
        await pg.hover(".wheel__item--2 a", force=True)
        await pg.wait_for_timeout(300)
        center = await pg.text_content("[data-wheel-name]")
        await pg.screenshot(path=f"{EV}/T05_wheel_fr.png")
        await pg.click(".wheel__item--2 a", force=True)
        await pg.wait_for_load_state("networkidle")
        went = pg.url
        await pg.goto(B + "index.html", wait_until="networkidle")
        again = await pg.is_visible("[data-welcome]")
        ok = shown and w1 != w2 and lang == "fr" and wheel and "projects.html" in went and not again
        rec("T05", ok, {"greeting_changes": [w1, w2], "lang_after_choice": lang, "wheel_shown": wheel, "centre_label": center, "opened": went, "shown_again_same_visit": again})
        await ctx.close()

        # T06 Kazakh letters + UTF-8 declared on every page
        ctx, pg = await new_page(b)
        problems = []
        for page in PAGES + ["404.html"]:
            html = open(f"./{page}", encoding="utf-8").read()
            if '<meta charset="utf-8">' not in html.lower():
                problems.append((page, "no meta charset"))
            if '<html lang="en">' not in html:
                problems.append((page, "no html lang"))
        await pg.goto(B + "hobbies.html?lang=kk", wait_until="networkidle")
        text = await pg.evaluate("document.body.innerText")
        letters = {c: (c in text) for c in "әғқңөұүһі"}
        fonts = await pg.evaluate("Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.unicodeRange.slice(0, 12))")
        await pg.screenshot(path=f"{EV}/T06_kazakh_letters.png")
        rec("T06", not problems and sum(letters.values()) >= 7, {"problems": problems, "kazakh_letters_on_page": letters, "loaded_font_files": len(fonts)})

        # T07 responsive: no horizontal scroll at 360 / 768 / 1280 / 1920 on every page
        problems = []
        for w in [360, 768, 1280, 1920]:
            await pg.set_viewport_size({"width": w, "height": 900})
            for page in PAGES:
                await pg.goto(B + page + "?lang=ru", wait_until="networkidle")
                over = await pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                if over > 0:
                    problems.append((w, page, over))
            if w == 360:
                await pg.goto(B + "index.html?lang=ru", wait_until="networkidle")
                await pg.screenshot(path=f"{EV}/T07_mobile_360.png", full_page=False)
        rec("T07", not problems, {"widths": [360, 768, 1280, 1920], "pages": len(PAGES), "overflow": problems})

        # T08 mobile menu: opens, has 6 links, Esc closes, focus inside
        await pg.set_viewport_size({"width": 390, "height": 844})
        await pg.goto(B + "study.html?lang=en", wait_until="networkidle")
        await pg.click(".menu-toggle")
        open_ = await pg.is_visible("#site-menu")
        n = await pg.eval_on_selector_all("#site-menu .menu__link", "els => els.length")
        focus_in = await pg.evaluate("document.getElementById('site-menu').contains(document.activeElement)")
        await pg.screenshot(path=f"{EV}/T08_mobile_menu.png")
        await pg.keyboard.press("Escape")
        closed = not await pg.is_visible("#site-menu")
        rec("T08", open_ and n == 6 and focus_in and closed, {"opened": open_, "links": n, "focus_inside": focus_in, "esc_closes": closed})
        await pg.set_viewport_size({"width": 1280, "height": 820})

        # T09 links: external links are https and open in a new tab; repo links point to public repos
        problems = []
        ext = set()
        for page in PAGES:
            await pg.goto(B + page + "?lang=en", wait_until="networkidle")
            await pg.wait_for_timeout(300)
            links = await pg.eval_on_selector_all("a[href^='http']", "els => els.map(e => [e.href, e.target, e.rel])")
            for href, target, rel in links:
                if "localhost" in href:
                    continue
                ext.add(href)
                if not href.startswith("https://"):
                    problems.append((page, href, "not https"))
                if target != "_blank" or "noopener" not in rel:
                    problems.append((page, href, "no new tab/noopener"))
        rec("T09", not problems, {"external_links": sorted(ext), "problems": problems})

        # T10 no missing files: server log has no 404 for any page view above
        log = open("server.log").read()
        missing = sorted(set(re.findall(r'"GET (\S+) HTTP/1\.\d" 404', log)))
        missing = [m for m in missing if "favicon" not in m and "doesnotexist" not in m]
        rec("T10", not missing, {"missing_files": missing})

        # T11 accessibility (axe-core, WCAG 2.1 A/AA rules) on every page + alt text
        problems = {}
        for page in PAGES:
            await pg.goto(B + page + "?lang=en", wait_until="networkidle")
            await pg.add_script_tag(content=AXE)
            res = await pg.evaluate("""async () => { const r = await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
                return r.violations.map(v => [v.id, v.impact, v.nodes.length, v.nodes.slice(0,2).map(n => n.target.join(' '))]); }""")
            noalt = await pg.evaluate("Array.from(document.images).filter(i => !i.hasAttribute('alt')).length")
            if res or noalt:
                problems[page] = {"axe": res, "img_without_alt": noalt}
        results["T11_raw"] = problems
        rec("T11", not problems, problems or "0 violations on 7 pages")

        # T12 keyboard: Tab reaches skip link first, focus is visible
        await pg.goto(B + "projects.html?lang=en", wait_until="networkidle")
        await pg.keyboard.press("Tab")
        first = await pg.evaluate("document.activeElement.className")
        outline = await pg.evaluate("getComputedStyle(document.activeElement).outlineStyle")
        await pg.keyboard.press("Enter")
        await pg.wait_for_timeout(200)
        main_focus = await pg.evaluate("document.activeElement.id")
        rec("T12", first == "skip-link" and main_focus == "main", {"first_tab_stop": first, "skip_link_moves_focus_to": main_focus, "outline": outline})

        # T13 gallery: next/prev, wrap-around, arrow keys, swipe, counter
        await pg.goto(B + "3d.html?lang=en", wait_until="networkidle")
        await pg.wait_for_selector(".gallery__counter")
        c0 = await pg.text_content(".gallery__counter")
        for _ in range(6):
            await pg.click(".gallery__nav--next")
        c_wrap = await pg.text_content(".gallery__counter")
        await pg.locator(".gallery").scroll_into_view_if_needed()
        await pg.keyboard.press("ArrowLeft")
        c_key = await pg.text_content(".gallery__counter")
        box = await pg.locator(".gallery__stage").bounding_box()
        y = box["y"] + box["height"] / 2
        await pg.mouse.move(box["x"] + box["width"] * 0.8, y)
        await pg.mouse.down()
        await pg.mouse.move(box["x"] + box["width"] * 0.2, y, steps=5)
        await pg.mouse.up()
        c_swipe = await pg.text_content(".gallery__counter")
        alts = await pg.eval_on_selector_all(".gallery__img, .gallery__thumb img", "els => els.map(e => e.alt)")
        await pg.screenshot(path=f"{EV}/T13_gallery.png")
        ok = c0 == "1 / 6" and c_wrap == "1 / 6" and c_key == "6 / 6" and c_swipe == "1 / 6" and alts[0] != ""
        rec("T13", ok, {"start": c0, "after_6_next": c_wrap, "after_left_arrow": c_key, "after_swipe_left": c_swipe, "main_alt": alts[0]})

        # T14 error handling: language file cannot load -> message, page keeps working
        ctx2, pg2 = await new_page(b)
        await pg2.goto(B + "study.html?lang=en", wait_until="networkidle")
        await pg2.route("**/i18n/fr.json", lambda route: route.abort())
        await pg2.click(".site-header .lang-switch__btn[data-lang='fr']")
        await pg2.wait_for_timeout(400)
        status = await pg2.is_visible("[data-status]")
        msg = await pg2.text_content("[data-status]")
        lang = await pg2.evaluate("document.documentElement.lang")
        await pg2.screenshot(path=f"{EV}/T14_language_error.png")
        await ctx2.close()
        r404 = await pg.request.get(B + "doesnotexist.html")
        rec("T14", status and lang == "en", {"message_shown": status, "message": msg, "language_kept": lang, "note": "404 page itself is served by .htaccess on InfinityFree: check on the deployed site (D3)"})

        # T15 privacy: no cookies and no request to other sites before a click; Spotify only after Play
        ctx3, pg3 = await new_page(b)
        hosts = set()
        pg3.on("request", lambda r: hosts.add(r.url.split('/')[2]))
        for page in PAGES:
            await pg3.goto(B + page + "?lang=en", wait_until="networkidle")
        cookies = await ctx3.cookies()
        before = sorted(hosts)
        await pg3.goto(B + "hobbies.html?lang=en", wait_until="networkidle")
        await pg3.click("#music .ipod__center")
        await pg3.wait_for_timeout(800)
        frame = await pg3.evaluate("(document.querySelector('#music iframe') || {}).src || ''")
        await pg3.locator("#music").screenshot(path=f"{EV}/T15_ipod_after_play.png")
        await ctx3.close()
        rec("T15", before == ["localhost:8767"] and not cookies and "open.spotify.com/embed" in frame,
            {"hosts_before_click": before, "cookies": cookies, "spotify_after_play": frame})

        # T16 copy email (only form-like control; FR-13 contact form not built)
        ctx4 = await b.new_context(viewport={"width": 1280, "height": 820}, permissions=["clipboard-read", "clipboard-write"])
        await ctx4.add_init_script("try{sessionStorage.setItem('intro-done','1')}catch(e){}")
        pg4 = await ctx4.new_page()
        await pg4.goto(B + "contact.html?lang=ru", wait_until="networkidle")
        mail = await pg4.get_attribute("[data-site-link='email']", "href")
        await pg4.click("[data-copy-email]")
        await pg4.wait_for_timeout(300)
        clip = await pg4.evaluate("navigator.clipboard.readText()")
        st = await pg4.text_content("[data-copy-status]")
        await ctx4.close()
        rec("T16", mail == "mailto:d_dzhadrinova@kbtu.kz" and clip == "d_dzhadrinova@kbtu.kz", {"mailto": mail, "clipboard": clip, "status": st})

        # T17 performance: total bytes per page on first load, biggest image
        ctx5, pg5 = await new_page(b)
        sizes = {}
        for page in PAGES:
            total = {"n": 0}
            def on_resp(r, total=total):
                try:
                    total["n"] += int(r.headers.get("content-length", "0"))
                except Exception:
                    pass
            pg5.on("response", on_resp)
            await pg5.goto(B + page + "?lang=en", wait_until="networkidle")
            await pg5.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            await pg5.wait_for_timeout(400)
            pg5.remove_listener("response", on_resp)
            sizes[page] = round(total["n"] / 1024)
        await ctx5.close()
        imgs = {f: round(os.path.getsize(f"./assets/img/{f}") / 1024) for f in os.listdir("./assets/img") if f.endswith(".webp")}
        rec("T17", max(sizes.values()) <= 2048 and max(imgs.values()) <= 200, {"kb_per_page": sizes, "largest_image_kb": max(imgs.values())})

        # T18 no JavaScript errors on any page, 4 languages
        errs = []
        for code in LANGS:
            for page in PAGES:
                await pg.goto(B + page + f"?lang={code}", wait_until="networkidle")
            errs += pg.errors
        rec("T18", not errs, {"page_views": len(PAGES) * 4, "errors": errs})

        # T19 home intro above the fold (AC-06), education facts without grades (AC-07)
        await pg.set_viewport_size({"width": 1280, "height": 800})
        await pg.goto(B + "index.html?lang=en", wait_until="networkidle")
        vis = await pg.evaluate("""() => ['.hero__name', '.hero__intro', '.lace-frame img'].map(s => {
            const r = document.querySelector(s).getBoundingClientRect(); return [s, Math.round(r.top), Math.round(r.bottom)]; })""")
        above = all(bottom <= 800 for _, _, bottom in vis)
        await pg.screenshot(path=f"{EV}/T19_home_desktop.png")
        await pg.goto(B + "study.html?lang=en", wait_until="networkidle")
        txt = await pg.evaluate("document.querySelector('#education').innerText")
        facts_ok = all(w in txt for w in ["KBTU", "Information Systems", "2024", "Secondary school"]) and "GPA" not in txt
        await pg.wait_for_selector("[data-subject-count]:not([hidden])")
        count = await pg.text_content("[data-subject-count]")
        await pg.screenshot(path=f"{EV}/T19_study.png")
        rec("T19", above and facts_ok, {"home_elements_top_bottom": vis, "education_facts_ok": facts_ok, "subjects_badge": count})

        # T20 project entries (AC-08) and privacy link in every footer (AC-19)
        await pg.goto(B + "projects.html?lang=en", wait_until="networkidle")
        await pg.wait_for_selector(".project")
        projects = await pg.evaluate("""() => Array.from(document.querySelectorAll('.project')).map(p => ({
            title: p.querySelector('.acc__title').textContent, tags: p.querySelectorAll('.tags li').length,
            desc: p.querySelector('.acc__body p').textContent.length, link: !!p.querySelector('a.btn') }))""")
        await pg.click(".filters [data-filter='data']")
        shown = await pg.evaluate("Array.from(document.querySelectorAll('.project')).filter(p => !p.hidden).length")
        footer = []
        for page in PAGES:
            await pg.goto(B + page + "?lang=ru", wait_until="networkidle")
            footer.append(await pg.evaluate("!!document.querySelector('.site-footer a[href*=\"privacy.html\"]')"))
        ok = all(p["title"] and p["tags"] and p["desc"] > 20 for p in projects) and all(footer)
        rec("T20", ok, {"projects": len(projects), "with_github_link": sum(p["link"] for p in projects), "data_filter_shows": shown, "privacy_link_on_pages": sum(footer)})

        await ctx.close()
        await b.close()
    json.dump(results, open("results.json", "w"), ensure_ascii=False, indent=2)

asyncio.run(main())
