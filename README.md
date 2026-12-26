# Bizzarity — Studio & Journal

A polished, fully static multi-page website for **Bizzarity**, an independent web studio: a home page with a looping hero video, a filterable journal, and a dynamic article template with table of contents, reading progress and share tools.

No build step, no framework and no runtime dependencies. Everything is plain HTML, CSS and JavaScript, and all assets (fonts, video, covers, poster) are included locally.

---

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Hero with background video + motion toggle, services, selected work (CSS/HTML product mockups), process, client quote, latest journal posts, contact form, footer newsletter. |
| Journal | `blog.html` | Featured post, category filter pills, live search, post grid, empty state, newsletter panel. |
| Article | `article.html?post=<slug>` | Renders any post from the data file: title/meta, cover, auto table of contents, reading progress, author box, tags, next-post link, share/copy-link, related posts. Unknown or missing slugs fall back to the first post. |

URLs look like:

```text
article.html?post=how-much-should-a-website-cost
article.html?post=speed-is-a-brand-feature
```

---

## Run locally

**Option 1 — just open it:** double-click `index.html`. Everything works from the file system (the article page safely ignores `history.replaceState` restrictions on `file://`).

**Option 2 — serve it** (recommended, and closer to production):

```powershell
cd bizzarity
python -m http.server 8123 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8123/index.html>.

To deploy, upload the whole `bizzarity` folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, etc.). No server code is required.

---

## Project structure

```text
bizzarity/
├─ index.html                  Home page
├─ blog.html                   Journal archive
├─ article.html                Article template (reads ?post=<slug>)
├─ README.md
├─ assets/
│  ├─ css/
│  │  ├─ base.css              Tokens, reset, type, buttons, header, mobile menu, footer, reveal, shared breakpoints
│  │  ├─ home.css              Hero, ticker, intro, stats, services
│  │  ├─ work.css              Selected work grid + cards
│  │  ├─ mockups.css           Three CSS-built browser/product mockups
│  │  ├─ sections.css          Process, quote band, journal preview, contact form, shared post bits (home page)
│  │  └─ pages.css             Blog archive + article styles (journal pages)
│  ├─ js/
│  │  ├─ data.js               ALL posts + authors (single source of truth)
│  │  ├─ main.js               Site-wide interactions + window.BizzarityUI helpers
│  │  ├─ blog.js               Journal filtering, search, featured post, grid
│  │  └─ article.js            Article renderer, TOC, progress, share, related posts
│  ├─ fonts/                   Self-hosted woff2: Instrument Serif, Manrope, JetBrains Mono
│  ├─ img/                     Logo/favicon, 7 SVG covers, hero poster, social image
│  └─ video/
│     └─ hero-bg.mp4           Looping abstract hero background (H.264, 1440×810, 24 fps, 6 s, ~1.1 MB, silent)
└─ scripts/
   └─ render_hero.py           Optional generator for the hero video + poster
```

---

## Editing content

### Journal posts and authors — `assets/js/data.js`

Posts live in `window.BIZZARITY_POSTS` (newest first). Each object supports:

| Field | Purpose |
| --- | --- |
| `slug` | URL-safe id used in `article.html?post=<slug>`. Must be unique. |
| `title`, `dek` | Headline and standfirst. `dek` is also used for the meta/OG description. |
| `category`, `categorySlug` | Display label and the value used by filter pills and tag colours. Bundled slugs: `strategy`, `design`, `development`, `seo`, `studio-life`. |
| `date`, `dateISO` | Display date (e.g. `Dec 18, 2026`) and machine-readable date (`2026-12-18`). |
| `readTime` | Display string, e.g. `8 min read`. |
| `author` | Key in `window.BIZZARITY_AUTHORS` (`arjun`, `sofia`, `daniel`, `priya`). |
| `cover`, `coverAlt` | Cover image path and alt text. Bundled covers are 1600×1000 SVGs. |
| `featured` | Optional flag; the journal page currently treats the **first post** as the featured story. |
| `body` | Article HTML. |

How the pieces are picked:

- **Home page preview:** first 4 posts (first as the large feature, next 3 as a side list).
- **Journal featured post:** first post when no filter/search is active; the grid shows the remaining matching posts.
- **Read next:** the following post in array order (wraps around).
- **Related posts:** up to 3 posts, preferring the same category, then filling from the rest.
- **Table of contents:** generated automatically from `<h2>` headings in `body` (at least two needed).

Styling available inside `body`:

```html
<p class="lead">Opening paragraph in larger serif type.</p>
<h2>Section heading (goes into the table of contents)</h2>
<h3>Sub-heading</h3>
<ul><li><strong>Point.</strong> Detail.</li></ul>
<div class="callout">
  <p class="callout-title">Rule of thumb</p>
  <p>Callout copy.</p>
</div>
<pre><code>code block</code></pre>
```

Additional per-post extras live near the top of `assets/js/article.js`:

- `BIOS` — author biography shown in the article's author box (keyed by author key).
- `TAGS` — "Filed under" chips (keyed by post slug).

If you add a **new category**, give it colours in both `assets/css/pages.css` and `assets/css/sections.css` (search for `.cat-tag[data-cat="strategy"]` and copy the pattern), otherwise it will render as plain text.

Images are lazy-loaded below the fold. Covers are referenced with `width="1600" height="1000"`, so 16:10 images work best.

### Home page — `index.html`

Most home copy is plain markup in `index.html`. A few values worth knowing:

- **Animated stats:** elements with `data-count="98"` plus optional `data-decimals` and `data-suffix`; the count-up runs once when scrolled into view. Update the visible fallback text as well.
- **Client project mockups:** pure HTML/CSS in the `#work` section, styled by `work.css` and `mockups.css` (no screenshots required).
- **Journal preview:** the empty `[data-home-journal]` block is filled at runtime from `data.js`.

### Contact form and newsletter forms

Both are **front-end demonstrations** — there is no backend and no data leaves the browser unless the visitor sends the email.

- **Contact form** (`assets/js/main.js`): validates name, email and message inline, then builds a `mailto:` link to `hello@bizzarity.studio` with the brief pre-filled and shows a confirmation message. To use a real endpoint instead, replace the `window.location.href = mailto;` line and the surrounding status text in the contact form section of `main.js` with your `fetch()` call (keep the existing validation).
- **Newsletter forms** (footer on all pages + journal panel): validate the address, simulate success and reset. Replace the success block in the "Newsletter forms" section of `main.js` with your provider's API call.

**Changing the contact email:** search for `hello@bizzarity.studio` and replace it in:

- `assets/js/main.js` (mailto compose + fallback message)
- `index.html` (contact section + footer)
- `blog.html` and `article.html` (footer)

### Hero background video

- Video: `assets/video/hero-bg.mp4` — H.264 MP4, no audio, 1440×810, 24 fps, 6 s, ~1.1 MB, loops seamlessly.
- Poster: `assets/img/hero-poster.jpg` (referenced by `<video poster>` and `<link rel="preload">` in `index.html`).

To replace it, keep the same filenames or update the `poster`, `<source>` and preload paths in `index.html`. A short, silent, muted-friendly 16:9 clip works best; compress to roughly 1–2 MB. The **Pause motion / Play motion** button pauses the video, and visitors with `prefers-reduced-motion: reduce` get a paused video by default.

The included clip was generated locally (no stock footage) by `scripts/render_hero.py`:

```powershell
python scripts/render_hero.py --preview   # a few test frames
python scripts/render_hero.py             # full render (needs numpy, Pillow and ffmpeg on PATH)
```

---

## Before you go live

The site is complete and functional, with realistic starter content. Treat the following as your launch checklist:

1. **Replace placeholder content:** stats (40+ launches, 98 PageSpeed, 9 countries, 4.9/5), client quote, project names/results, team names and bios are illustrative. Swap in verified facts and your own details.
2. **Contact email:** change `hello@bizzarity.studio` (see above).
3. **Social links:** the LinkedIn, Instagram and Dribbble links in the footer of `index.html`, `blog.html` and `article.html` point to the platform home pages as placeholders.
4. **Real form handling:** connect the contact and newsletter forms to your inbox/CRM/email provider (see above), or keep the `mailto:` flow if you prefer email drafts.
5. **Production URLs and sharing:** add your domain where appropriate, add canonical URLs, and make `og:image` / `og:url` absolute URLs so social cards render correctly. Update `blog.html` and `article.html` titles/descriptions if your positioning changes.
6. **Privacy:** if you add analytics or a form backend, add a privacy notice and update the footer links.

---

## Accessibility, performance & quality notes

- Verified with Lighthouse (accessibility, best practices, SEO) on the home, journal and article pages at **100 / 100 / 100**.
- Semantic landmarks, skip link, logical heading order, visible focus styles, labelled form fields with inline error messaging, and an accessible mobile menu (focus moves into the menu, Tab is trapped between the toggle and menu links, Escape closes and returns focus, background content is `inert`, body scroll locks).
- `prefers-reduced-motion` is respected: CSS animations/transitions collapse and the hero video starts paused.
- The hero video is muted, loops, uses `playsinline`, has a poster plus preloaded image, and pauses when the tab is hidden.
- Fonts, video, poster and covers are all local — no third-party requests, no trackers, no cookie banners needed.
- Images below the fold use `loading="lazy"` and explicit dimensions to avoid layout shift.
- Checked at desktop (1440 px and 1024 px), tablet (768 px) and mobile (390 px) widths.

Browsers: current Chrome, Edge, Firefox and Safari. The layout uses modern CSS (container queries for the mockups, `backdrop-filter`, etc.).

---

## Credits

- **Fonts:** Instrument Serif, Manrope and JetBrains Mono are self-hosted in `assets/fonts/` under the SIL Open Font License.
- **Imagery:** all covers, illustrations, the hero video/poster and the product mockups were authored for this project; no stock photos or third-party images are used.
