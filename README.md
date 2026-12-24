# KIRISS — Motion Design Portfolio

The portfolio website for **Istvan Kiss / KIRISS**, built as a fast, fully static site for GitHub Pages.

- Pure HTML, CSS and vanilla JavaScript — no frameworks, no build step, no npm.
- Three work areas: **UI, SaaS & launch videos**, **Explainers & training videos**, and **Lottie & web animation** with live previews and copy-ready embed code.
- Self-hosted fonts, artwork and the Lottie player — no third-party trackers or CDNs.
- Videos stay on Vimeo or YouTube by default; short clips can also be self-hosted.
- Ready for `https://kiriss91.github.io`.

---

## 1. Before you publish (5-minute checklist)

1. **Replace the placeholder email.** Open `assets/js/config.js` and change `email: "hello@kiriss.com"` to your real address. The placeholder note on the site disappears automatically once the address is different.
2. **Add your showreel.** In the same file, add your Vimeo or YouTube ID/URL to `showreel.id` (see section 4). Leave it empty to keep the built-in placeholder.
3. **Replace the six placeholder projects and the placeholder Lottie loop.** Add real projects in `assets/js/projects.js` and delete the placeholder entries (see section 5).
4. **Test locally** (optional but recommended) by running a small local server — see section 3.
5. **Publish to GitHub Pages** — see section 2.

The six placeholder projects, the placeholder Lottie loop and the showreel placeholder are intentionally labelled **Placeholder** until you add real material. No fake clients, projects or testimonials are included.

---

## 2. Publish to GitHub Pages

Your site repository must be named **`kiriss91.github.io`** under the GitHub account **`kiriss91`**. That exact name makes the site available at `https://kiriss91.github.io` (no extra path).

### Step 1 — Create the repository

1. Sign in to GitHub as **kiriss91**.
2. Go to **New repository**.
3. Repository name: `kiriss91.github.io`
4. Visibility: **Public**
5. Do **not** tick "Add a README file", ".gitignore" or "Choose a license".
6. Click **Create repository**.

### Step 2 — Upload the site

#### Option A — With Git (recommended, includes every file)

Open a terminal in this folder and run:

```bash
git init
git add .
git commit -m "Launch KIRISS portfolio"
git branch -M main
git remote add origin https://github.com/kiriss91/kiriss91.github.io.git
git push -u origin main
```

If Git asks you to authenticate, sign in with GitHub or use a personal access token / GitHub Desktop.

#### Option B — Through the GitHub website

1. On the empty repository page, click **uploading an existing file**.
2. Drag in `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, the `assets` folder and the `work` folder.
3. Click **Commit changes**.
4. The empty file `.nojekyll` is optional. If your upload tool skips it, you can add it later via **Add file → Create new file**, name it `.nojekyll`, and commit. (It tells GitHub Pages to serve the files exactly as they are.)

### Step 3 — Turn on GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **`main`** and folder **`/ (root)`**.
4. Click **Save**.

GitHub will build and publish the site in about 1–3 minutes. The live address is:

**https://kiriss91.github.io**

Every time you push a commit to `main` (or upload files through the website), the site updates automatically.

### Step 4 — After publishing

- Open `https://kiriss91.github.io` and check the home page, the What I make links, the Work page sections, a project page, the Lottie live preview and the contact link.
- Send yourself a test email using the email link.
- If you change your email address later, update it only in `assets/js/config.js`.
- Optional: submit `https://kiriss91.github.io/sitemap.xml` in Google Search Console after replacing the placeholders with real work.

> **Using a different repository name or a custom domain?** The canonical, Open Graph and structured-data URLs use `https://kiriss91.github.io` in `index.html`, `work/index.html`, `work/project.html` (fallback values before the script runs), `robots.txt` and `sitemap.xml`. If your final address changes, search for `kiriss91.github.io` in those files and replace it. Project pages set their own canonical and `og:url` from the current address automatically once opened.

---

## 3. Preview locally

You do not need any tools to edit the site. To preview it exactly as it will behave online, run one of these commands in this folder:

```bash
# Python 3
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

You can also double-click `index.html` to preview the content and links, but a local server is strongly recommended: Chrome and Edge block self-hosted fonts on `file://` addresses (so the typography falls back to system fonts), and the Lottie live preview fetches its JSON file, which browsers also block on `file://`.

To stop the server, press `Ctrl + C` in the terminal.

---

## 4. Update the showreel

Open `assets/js/config.js` and fill in the `showreel` block:

```js
showreel: {
  provider: "vimeo",              // "vimeo", "youtube" or "file"
  id: "76979871",                 // video ID or full URL (for "file": "assets/videos/showreel.mp4")
  poster: "assets/img/showreel-poster.jpg", // optional 16:9 image
  title: "KIRISS — Showreel",
  duration: "0:30",
},
```

You can paste **either** the ID **or** the full link. All of these work:

| Platform | What you can paste |
| --- | --- |
| Vimeo | `76979871` or `https://vimeo.com/76979871` |
| YouTube | `dQw4w9WgXcQ` or `https://www.youtube.com/watch?v=dQw4w9WgXcQ` or `https://youtu.be/dQw4w9WgXcQ` |
| Self-hosted file | `provider: "file"`, `id: "assets/videos/showreel.mp4"` (short clips only — see section 5) |

**What happens next**

- If `id` is empty, the built-in "Showreel — Placeholder" graphic stays on the page.
- If `id` is filled, the placeholder is replaced by a click-to-play preview. The Vimeo/YouTube player is only loaded after a visitor clicks play, which keeps the page fast. YouTube embeds use the privacy-friendly `youtube-nocookie.com` domain; Vimeo embeds use `dnt=1`.
- `duration` is the small label shown on the page (e.g. `"0:30"`).
- `poster` is optional. Without it, the preview uses the clean built-in artwork with a play button. If you add a poster, place a 16:9 image (for example 1920 × 1080 px) in `assets/img/` and set the path, e.g. `"assets/img/showreel-poster.jpg"`.
- **Vimeo privacy tip:** if your video's privacy setting limits embedding to specific domains, add `kiriss91.github.io` to the allowed domains, or use a public/unlisted video with embedding enabled. YouTube videos should be Public or Unlisted with embedding allowed.

The exact same video format is used for projects (see below).

---

## 5. Add, edit or remove projects

All projects live in **`assets/js/projects.js`**. The home page ("Selected work"), the three Work page sections and every individual project page are generated automatically from this one list.

The Work page is split into three areas, one per category:

| Anchor | Category id | Work page area | Built for |
| --- | --- | --- | --- |
| `#ui-saas` | `product` | UI, SaaS & launch videos | Studios, SaaS and product teams — product tours, feature explainers, launch films, app UI animation |
| `#explainers` | `explainer` | Explainers & training that stick | HR, L&D, medical, IT, blockchain, courses, presentations and customer-education teams |
| `#lottie` | `lottie` | Lottie & web animation | Web and product teams — loops, micro-interactions, loading states, icons and illustrations |

The section headings, audience lines, descriptions and tag chips come from the `window.KIRISS_CATEGORIES` block at the top of `projects.js`. Each project just picks one of the three ids via its `category` field.

### Adding a project

Copy this example into the **top** of `window.KIRISS_PROJECTS = [ ... ]` and edit it:

```js
{
  slug: "acme-app-launch",
  title: "Acme — App launch film",
  category: "product",
  client: "Acme",
  year: "2026",
  role: "Design, animation & edit",
  summary: "A 45-second launch film introducing Acme's new mobile app.",
  description: [
    "Acme needed a clear way to introduce their new app before launch. The film walks through the core workflow in under a minute.",
    "The piece was animated from the product's Figma designs, with custom UI states and transitions built from scratch."
  ],
  services: ["UI animation", "App launch video", "Sound design"],
  video: {
    provider: "vimeo",
    id: "76979871",
    poster: "assets/img/work/acme-poster.jpg"
  },
  thumbnail: "assets/img/work/acme-thumb.jpg",
  thumbnailAlt: "Still frame from the Acme app launch film",
  featured: true,
  placeholder: false
}
```

A Lottie-only project looks like this:

```js
{
  slug: "acme-loading-loop",
  title: "Acme — Loading loop",
  category: "lottie",
  client: "Acme",
  year: "2026",
  role: "Animation & Lottie export",
  summary: "A lightweight loading animation for Acme's web app.",
  description: ["Case study paragraph."],
  services: ["Lottie animation", "JSON export", "Web embed"],
  lottie: {
    file: "assets/lottie/acme-loading-loop.json",
    label: "Acme loading loop",
    loop: true
  },
  video: null,
  featured: false,
  placeholder: false
}
```

### Field reference

| Field | What it does |
| --- | --- |
| `slug` | Unique, lowercase URL name using hyphens. The project page will be `work/project.html?slug=your-slug`. Do not change it after sharing the link. |
| `title` | Project name shown on cards, the Lottie block, the project page and the browser tab. |
| `category` | One of `"product"`, `"explainer"`, `"lottie"`. Controls which Work page section the project appears in, its label and its placeholder artwork. |
| `client` | Client or company name. Shown in the project details. |
| `year` | Year or short date label, e.g. `"2026"`. |
| `role` | Your role on the project, e.g. `"Storyboard, animation & edit"`. Shown in the project details and in the role pill on each video thumbnail (compact "Role" label at rest; reveals the role on hover or keyboard focus; shown straight away on touch screens). Leave it empty to hide the pill. |
| `summary` | One or two sentences. Appears on the project card, in the Lottie block and under the project title. |
| `description` | An array of paragraphs for the "About this project" section. |
| `services` | Array of short service labels, joined with commas in the details list. |
| `video` | `{ provider, id, poster }` for Vimeo/YouTube, or `{ provider: "file", src, poster }` for a self-hosted video. Set to `null` for Lottie-only items. |
| `video.provider` | `"vimeo"`, `"youtube"` or `"file"`. Leave `id` (or `src`) empty if there is no video yet — the project then shows the built-in placeholder artwork with a "Video to be added" note. |
| `video.id` | Vimeo/YouTube video ID or full URL. |
| `video.src` | For `"file"` only: path to a self-hosted video in `assets/videos/`, e.g. `"assets/videos/acme-launch.mp4"`. |
| `video.poster` | Optional 16:9 poster image for the video preview. |
| `lottie` | For Lottie projects: `{ file, label, loop }`. `file` points to the JSON in `assets/lottie/`; `label` is the accessible description; set `loop: false` for non-looping animations. Leave out entirely for video projects. |
| `thumbnail` | Optional 16:10 preview image for cards (e.g. 1600 × 1000 px). If empty, the built-in category artwork is shown. |
| `thumbnailAlt` | Short description of the thumbnail for accessibility. |
| `featured` | `true` puts the project in the home page "Selected work" grid (up to the first four featured projects). `false` shows it only on the Work page. If no project is featured, the first four projects are shown on the home page. |
| `placeholder` | `true` adds the "Placeholder" labels. Set to `false` for real projects. |

### Adding videos — recommended workflow

The site is fully static and hosted free on GitHub Pages. That means there is no server to receive uploads — videos and images are either linked from a video host or committed to the repository as files.

**Recommended for a solo motion designer: Vimeo or YouTube (Unlisted) + one entry in `projects.js`.**

1. Upload the final video to Vimeo or YouTube. Set it to **Unlisted** so it is not listed publicly, and make sure embedding is allowed (on Vimeo, add `kiriss91.github.io` to the allowed domains if you restrict by domain).
2. On a desktop browser, open your GitHub repository and go to `assets/js/projects.js`.
3. Click the **pencil (Edit this file)** icon, paste the video ID or full URL into the project's `video.id`, set `provider` to `"vimeo"` or `"youtube"`, and set `placeholder` to `false`.
4. Under **Commit changes**, keep **Commit directly to the `main` branch** selected and click **Commit changes**. GitHub Pages rebuilds the site in about 1–3 minutes.
5. Optional poster and thumbnail: create `assets/img/work/` and upload 16:10 thumbnails and 16:9 posters there. On GitHub you can use **Add file → Upload files**, or press `.` on the repository page to open the browser-based editor and drag files into folders. Reference them as `assets/img/work/your-file.jpg` in `projects.js`.

You never need a terminal for this — the GitHub website editor is enough. Keep Vimeo/YouTube embeds as the default for full-length videos because Vimeo/YouTube stream adaptively on any connection, while files in the repo are downloaded directly from GitHub Pages.

**Self-hosted video (short, small clips only).** If you want a video to play natively without Vimeo/YouTube, upload the `.mp4` (H.264) or `.webm` to `assets/videos/` and use:

```js
video: { provider: "file", src: "assets/videos/acme-launch.mp4", poster: "assets/img/work/acme-poster.jpg" }
```

Keep these clips short and small (roughly 10–20 MB, well under 100 MB) — GitHub warns above 50 MB and blocks files over 100 MB, recommends repositories stay under 1 GB, and GitHub Pages is not a content delivery network. For anything longer than a short loop or social cut, use Vimeo or YouTube.

**Adding a Lottie animation.**

1. Export the animation as a Lottie JSON (Bodymovin / LottieFiles export, SVG renderer is used on this site).
2. Upload it to `assets/lottie/` (for example `assets/lottie/acme-loader.json`).
3. Add or edit a project with `category: "lottie"` and `lottie: { file: "assets/lottie/acme-loader.json", label: "What the animation shows", loop: true }`.
4. The Work page's Lottie area and the project page update automatically. Both show a live preview, a **Download JSON** link and a copy-ready HTML embed snippet. The snippet uses absolute URLs to your site's own player (`assets/js/vendor/lottie_svg.min.js`) and Lottie JSON, so it can be pasted into any page. Copy buttons use the clipboard with a fallback for older browsers.

The Lottie player is `lottie-web` 5.12.2 (SVG build, MIT licence) self-hosted at `assets/js/vendor/lottie_svg.min.js`; the licence text is in `assets/js/vendor/lottie-web-LICENSE.txt`. It is only loaded on the Work page and project pages, lazy-mounted when a preview approaches the screen, and it stays still at its first frame for visitors who prefer reduced motion. If a JSON file is missing or the player cannot load, the preview shows a short "Preview unavailable" message instead of breaking the page.

### Optional: editing through a CMS instead of code

Editing `projects.js` in the GitHub web editor is quick and needs no installation. If you later want a form-based editor (for example so a non-technical collaborator can add projects without seeing code), a **Git-based CMS** is the realistic option for a static GitHub Pages site:

- **Pages CMS** (`pagescms.org`) — free for public repos, signs in with GitHub, edits files in place through forms.
- **Sveltia CMS** (`sveltiacms.app`) — modern Git-based CMS, GitHub backend.
- **Decap CMS** (formerly Netlify CMS) — older but widely used; needs a small OAuth helper for GitHub login.

Any of these still commits to your GitHub repository, requires a little one-time configuration to expose your `projects.js` fields as forms, and needs you to stay signed in with GitHub. They are optional — nothing in this site depends on them.

A **custom admin panel with upload buttons** is not recommended here: GitHub Pages has no backend to accept uploads or authenticate users, so it would need a separate server, login system, file storage and ongoing security maintenance. Vimeo/YouTube plus the GitHub editor (or an optional Git-based CMS) avoids all of that.

### Who can edit the site?

- Only the GitHub account **`kiriss91`** (the repository owner) and any collaborators you explicitly invite under **Settings → Collaborators** can edit files, push commits or change the site.
- There is **no public admin page, upload form or login** on the website. GitHub Pages only serves static files, so visitors cannot change anything.
- Recommended: turn on **two-factor authentication** on both GitHub and Vimeo/YouTube, review collaborators periodically, and be careful with public-repo content — anything committed to a public repo (including deleted files in history) can be seen. Do not commit passwords, API keys or confidential client material; use Unlisted video links for work that should not be public.

### Adding images

1. Create a folder: `assets/img/work/`.
2. Put your images there, e.g. `acme-thumb.jpg` and `acme-poster.jpg`.
3. Reference them from the site root, without a leading slash:
   - `thumbnail: "assets/img/work/acme-thumb.jpg"`
   - `poster: "assets/img/work/acme-poster.jpg"`

Keep thumbnails around **1600 × 1000 px (16:10)** and posters around **1920 × 1080 px (16:9)**. JPG or WebP works well; keep each file under about 300–400 KB for fast loading. If an image path is wrong, the site falls back to the built-in category artwork instead of showing a broken image.

### Removing the placeholder projects

Once real work is ready, delete the six objects whose `slug` values are:

- `saas-product-explainer`
- `app-launch-film`
- `medical-device-explainer`
- `blockchain-it-explainer`
- `course-presentation-video`
- `lottie-web-animation`

Then add your real projects in their place. The placeholder Lottie loop `assets/lottie/placeholder-loop.json` can be deleted once the Lottie area has a real animation.

### Categories and section copy

Categories are defined at the top of `assets/js/projects.js`. Each one has:

- `id` — `"product"`, `"explainer"` or `"lottie"` (keep these ids unchanged so existing projects keep working).
- `anchor` — the URL anchor used by the Work page jump nav and home page service cards (`ui-saas`, `explainers`, `lottie`).
- `label` / `shortLabel` — full name and short name.
- `audience` — the "who it's for" line in the Work page section header.
- `title` / `titleEm` — the section heading; `titleEm` is set in serif italic.
- `description` — the short section paragraph.
- `tags` — the tag chips under the description.

You can rename the labels and rewrite the descriptions freely. The three Work page sections, their order, the jump nav counts and the home page "What I make" links follow this list.

### How project pages work

- Every project gets a page at `work/project.html?slug=your-slug`.
- The page title, meta description, project details, stage (video facade, Lottie preview, thumbnail or placeholder artwork), embed code for Lottie projects and "Next project" link are generated from the data file. The index (e.g. `01 / 06`) and next-project order follow the order of the list.
- With one project in the list, the "Next project" block is hidden automatically.
- A missing or unknown slug shows a friendly "Project not found" message with a link back to the Work page.

---

## 6. Other settings in `assets/js/config.js`

```js
availability: {
  available: true,                  // false = grey dot, "Currently unavailable"
  label: "Available for projects",  // label used by any [data-availability] indicator
},
```

- When `available` is set to `false`, the availability labels in the contact sections change automatically to "Currently unavailable" (dot turns grey).
- The top bar (logo, navigation and the **Start a project** button) stays visible while scrolling; its bottom hairline appears once you scroll.
- `email` is used everywhere: home contact section, Work page closing block, project pages. The placeholder note disappears as soon as the email is no longer `hello@kiriss.com` (or when you set `emailIsPlaceholder: false`).
- The copyright year in the footer updates automatically.

---

## 7. Customising the look

Almost everything visual is controlled by the custom properties at the top of **`assets/css/styles.css`**:

```css
:root {
  --bg: #f5f3ee;       /* warm off-white background */
  --ink: #171613;      /* main dark text */
  --muted: #6c675f;    /* secondary grey text */
  --status: #4f7f60;   /* availability dot and "Copied" button */
  --accent: #2451f5;   /* electric cobalt - hover colour of ISTVAN ROBERT in the wordmark */
  --container: 1320px; /* maximum content width */
  --radius: 6px;       /* image and code-block corners */
  ...
}
```

- **Wordmark:** Default is a single-colour ink `K<span class="wordmark__ir">IR</span>ISS` (header and footer, every page). On desktop hover (or keyboard focus) the existing letters stay in order and `STVAN` / `OBERT` slide in around them: **K ISTVAN ROBERT ISS**. `ISTVAN ROBERT` turns electric cobalt (`--accent`), while the `KISS` letters (`K`, the second `I`, `S`, `S`) fade to 48% opacity. At rest everything is ink. The animation is built by `initWordmark()` in `assets/js/main.js`; the plain `KIRISS` text in the HTML is the no-JS fallback. Change the hover colour in one place (`--accent`).
- **Home copy:** edit `index.html`. Sections are clearly commented: Hero, Showreel, Selected work, What I make, About, Contact. The What I make cards link to the three Work page areas.
- **Work page intro:** edit `work/index.html`. The section headings, audience lines, descriptions, tags and jump nav come from `window.KIRISS_CATEGORIES` in `projects.js`.
- **Role pill:** styled by `.role-tag` in `assets/css/styles.css`. On touch screens (`hover: none` or `pointer: coarse`) the role text is shown immediately; on desktop it reveals on hover or keyboard focus.
- **Lottie preview and code blocks:** styled by `.lottie-*`, `.code-block*`, `.copy-btn*` and `.project-stage__lottie` / `.project-embed`. Code blocks stay on a warm light surface to match the rest of the site.
- **Fonts:** `Instrument Sans` and `Instrument Serif` are self-hosted in `assets/fonts/` (SIL Open Font License — licence files are included). Change the `@font-face` rules and the `--sans` / `--serif` / `--mono` variables to use different fonts.
- **Favicon / social image:** `assets/img/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` and `og-image.png` (1200 × 630 px). Replace `og-image.png` if you want a different link preview when the site is shared.
- **404 page:** edit `404.html`. GitHub Pages serves it automatically for unknown addresses on your domain.

Design principles used throughout: warm off-white background, dark typography, one serif italic accent, generous whitespace, no dark or futuristic sections, subtle hover and reveal transitions, and full support for `prefers-reduced-motion`.

---

## 8. File overview

```text
.
├── index.html                  Home: hero, showreel, selected work, what I make, about, contact
├── 404.html                    Custom "page not found" page for GitHub Pages
├── robots.txt                  Search engine instructions + sitemap URL
├── sitemap.xml                 Sitemap for https://kiriss91.github.io
├── .nojekyll                   Tells GitHub Pages to serve files without Jekyll
├── README.md                   This guide
├── work/
│   ├── index.html              Work index: jump nav + three category sections + Lottie showcase
│   └── project.html            Project detail template (reads ?slug=...)
└── assets/
    ├── css/
    │   └── styles.css          All styles, responsive rules and CSS variables
    ├── js/
    │   ├── config.js           Email, availability, showreel  ← edit first
    │   ├── projects.js         Categories and project list    ← add work here
    │   ├── main.js             Rendering, work sections, Lottie, video facades, reveals
    │   └── vendor/
    │       ├── lottie_svg.min.js       Self-hosted lottie-web 5.12.2 (SVG renderer)
    │       └── lottie-web-LICENSE.txt  MIT licence for lottie-web
    ├── lottie/
    │   └── placeholder-loop.json       Placeholder Lottie animation (replace or delete)
    ├── videos/                 (create when needed) self-hosted short MP4/WebM clips
    ├── fonts/
    │   ├── instrument-sans-latin.woff2
    │   ├── instrument-serif-italic-latin.woff2
    │   └── OFL-*.txt           Font licence files
    └── img/
        ├── favicon.svg
        ├── favicon-32.png
        ├── apple-touch-icon.png
        ├── og-image.png        Social sharing preview (1200 × 630)
        └── work/               (create when needed) thumbnails and video posters
```

---

## 9. Technical notes

- **No dependencies or build tools.** Upload and it works.
- **Videos:** click-to-load facades keep the initial page light; Vimeo/YouTube iframes are only inserted when a visitor presses play. Self-hosted `"file"` videos open in a native HTML5 `<video>` player with controls after a click. Video files stay out of the repository unless you deliberately use `"file"` for a short clip.
- **Lottie:** loaded only on `work/index.html` and `work/project.html`. Previews mount lazily as they approach the viewport, pause under `prefers-reduced-motion`, and fall back gracefully if the library or JSON cannot load. Embed snippets point at absolute URLs on your own domain, so the copied code works on any site.
- **Accessibility:** semantic landmarks, one `h1` per page, skip link, visible focus styles, labelled buttons, accessible names on Lottie previews (`role="img"` + `aria-label`), meaningful alt text guidance, `aria-current` navigation and reduced-motion support. Role pills are readable by keyboard and never hidden from touch users.
- **SEO:** unique page titles and descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD for the site, the person and the three service areas, sitemap and robots.txt. Project pages update their title, description and canonical URL with JavaScript when opened.
- **Browser support:** current Chrome, Edge, Firefox and Safari. If JavaScript is disabled, the home page copy, services cards and showreel placeholder still show; the gallery and project pages show a short explanatory note.
- **Troubleshooting**
  - *Page shows a 404 on GitHub Pages:* check that Pages is enabled for the `main` branch and the `/ (root)` folder.
  - *My new project does not appear:* make sure the object is inside `window.KIRISS_PROJECTS`, check for a missing comma or bracket, and hard-refresh (`Ctrl + F5`). Check the project's `category` is `"product"`, `"explainer"` or `"lottie"` and that its `slug` is unique.
  - *Video preview shows the category artwork instead of my poster:* the poster path is probably wrong. Paths are relative to the site root, e.g. `assets/img/work/acme-poster.jpg`.
  - *A video does not play when clicked:* check the video's embed/privacy settings on Vimeo or YouTube. A wrong ID shows an error inside the player. For `"file"` videos, confirm the path is under `assets/videos/` and the file is an MP4 (H.264), WebM or OGV.
  - *Lottie preview says "Preview unavailable":* the JSON path in `lottie.file` is wrong or the file is not a valid Lottie export. Open the browser console for the failed request. If you preview by double-clicking the HTML file, run a local server instead (section 3).
  - *Role does not show on hover:* the project has no `role` field, or you are on a touch device where the role is shown permanently instead of on hover.
  - *Old version still showing after an upload:* wait a minute or two, then hard-refresh. GitHub Pages can cache for a short time.
