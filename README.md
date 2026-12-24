# KIRISS — Motion Design Portfolio

The portfolio website for **Istvan Kiss / KIRISS**, built as a fast, fully static site for GitHub Pages.

- Pure HTML, CSS and vanilla JavaScript — no frameworks, no build step, no npm.
- Self-hosted fonts and artwork — only two small font files are loaded.
- Videos stay on Vimeo or YouTube; nothing heavy is hosted in this repository.
- Ready for `https://kiriss91.github.io`.

---

## 1. Before you publish (5-minute checklist)

1. **Replace the placeholder email.** Open `assets/js/config.js` and change `email: "hello@kiriss.com"` to your real address. The placeholder note on the site disappears automatically once the address is different.
2. **Add your showreel.** In the same file, add your Vimeo or YouTube ID/URL to `showreel.id` (see section 4 below). Leave it empty to keep the built-in placeholder.
3. **Replace the four placeholder projects.** Add real projects in `assets/js/projects.js` and delete the placeholder entries (see section 5).
4. **Test locally** (optional but recommended) by running a small local server — see section 3.
5. **Publish to GitHub Pages** — see section 2.

The four placeholder projects and the showreel placeholder are intentionally labelled **Placeholder** until you add real material. No fake clients, projects or testimonials are included.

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

- Open `https://kiriss91.github.io` and check the home page, Work page, filters, a project page and the contact link.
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

You can also double-click `index.html` to preview the content and links, but a local server is strongly recommended: Chrome and Edge block self-hosted fonts on `file://` addresses (so the typography falls back to system fonts), and the 404 page is designed to be served from the site root.

To stop the server, press `Ctrl + C` in the terminal.

---

## 4. Update the showreel

Open `assets/js/config.js` and fill in the `showreel` block:

```js
showreel: {
  provider: "vimeo",              // "vimeo" or "youtube"
  id: "76979871",                 // video ID or full URL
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

**What happens next**

- If `id` is empty, the built-in "Showreel — Placeholder" graphic stays on the page.
- If `id` is filled, the placeholder is replaced by a click-to-play preview. The Vimeo/YouTube player is only loaded after a visitor clicks play, which keeps the page fast. YouTube embeds use the privacy-friendly `youtube-nocookie.com` domain; Vimeo embeds use `dnt=1`.
- `duration` is the small label shown on the page (e.g. `"0:30"`).
- `poster` is optional. Without it, the preview uses the clean built-in artwork with a play button. If you add a poster, place a 16:9 image (for example 1920 × 1080 px) in `assets/img/` and set the path, e.g. `"assets/img/showreel-poster.jpg"`.
- **Vimeo privacy tip:** if your video's privacy setting limits embedding to specific domains, add `kiriss91.github.io` to the allowed domains, or use a public/unlisted video with embedding enabled. YouTube videos should be Public or Unlisted with embedding allowed.

The exact same video format is used for projects (see below).

---

## 5. Add, edit or remove projects

All projects live in **`assets/js/projects.js`**. The home page ("Selected work"), the filterable Work page and every individual project page are generated automatically from this one list.

### Adding a project

Copy this example into the **top** of `window.KIRISS_PROJECTS = [ ... ]` and edit it:

```js
{
  slug: "acme-app-launch",
  title: "Acme — App launch film",
  category: "product",
  client: "Acme",
  year: "2026",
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

### Field reference

| Field | What it does |
| --- | --- |
| `slug` | Unique, lowercase URL name using hyphens. The project page will be `work/project.html?slug=your-slug`. Do not change it after sharing the link. |
| `title` | Project name shown on cards, the project page and the browser tab. |
| `category` | One of `"product"`, `"explainer"`, `"education"`, `"training"`. Controls the category label, filter and placeholder artwork. |
| `client` | Client or company name. Shown in the project details. |
| `year` | Year or short date label, e.g. `"2026"`. |
| `summary` | One or two sentences. Appears on the project card and under the project title. |
| `description` | An array of paragraphs for the "About this project" section. |
| `services` | Array of short service labels, joined with commas in the details list. |
| `video.provider` | `"vimeo"` or `"youtube"`. Leave `id` empty if there is no video yet. |
| `video.id` | Video ID or full Vimeo/YouTube URL. |
| `video.poster` | Optional 16:9 poster image for the video preview. |
| `thumbnail` | Optional 16:10 preview image for cards (e.g. 1600 × 1000 px). If empty, the built-in category artwork is shown. |
| `thumbnailAlt` | Short description of the thumbnail for accessibility. |
| `featured` | `true` puts the project in the home page "Selected work" grid (up to the first four featured projects). `false` shows it only on the Work page. If no project is featured, the first four projects are shown on the home page. |
| `placeholder` | `true` adds the "Placeholder" labels. Set to `false` for real projects. |

### Adding images

1. Create a folder: `assets/img/work/`.
2. Put your images there, e.g. `acme-thumb.jpg` and `acme-poster.jpg`.
3. Reference them from the site root, without a leading slash:
   - `thumbnail: "assets/img/work/acme-thumb.jpg"`
   - `poster: "assets/img/work/acme-poster.jpg"`

Keep thumbnails around **1600 × 1000 px (16:10)** and posters around **1920 × 1080 px (16:9)**. JPG or WebP works well; keep each file under about 300–400 KB for fast loading. If an image path is wrong, the site falls back to the built-in category artwork instead of showing a broken image.

### Removing the placeholder projects

Once real work is ready, delete the four objects whose `slug` values are:

- `product-videos-ui-animation`
- `explainer-videos`
- `educational-content`
- `training-and-presentations`

Then add your real projects in their place.

### Categories

Categories are defined at the top of `assets/js/projects.js`:

| ID | Label on the site |
| --- | --- |
| `product` | Product videos & UI animation |
| `explainer` | Explainer videos |
| `education` | Educational content |
| `training` | Training & presentations |

Each category has a `label` (full name), `shortLabel` (filter button) and `description`. You can rename the labels freely; keep the IDs unchanged so existing projects keep working. To add a fifth category, add an object with a new ID and give its projects that category; the filter bar updates automatically. (The built-in placeholder artwork covers the four existing IDs.)

### How project pages work

- Every project gets a page at `work/project.html?slug=your-slug`.
- The page title, meta description, project details and "Next project" link are generated from the data file. The 4-digit style index (e.g. `01 / 04`) and next-project order follow the order of the list.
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
  --status: #4f7f60;   /* availability dot */
  --accent: #2451f5;   /* electric cobalt - hover colour of ISTVAN ROBERT in the wordmark */
  --container: 1320px; /* maximum content width */
  --radius: 6px;       /* image corners */
  ...
}
```

- **Wordmark:** Default is a single-colour ink `K<span class="wordmark__ir">IR</span>ISS` (header and footer, every page). On desktop hover (or keyboard focus) the existing letters stay in order and `STVAN` / `OBERT` slide in around them: **K ISTVAN ROBERT ISS**. `ISTVAN ROBERT` turns electric cobalt (`--accent`), while the `KISS` letters (`K`, the second `I`, `S`, `S`) fade to 48% opacity. At rest everything is ink. The animation is built by `initWordmark()` in `assets/js/main.js`; the plain `KIRISS` text in the HTML is the no-JS fallback. Change the hover colour in one place (`--accent`).
- **Home copy:** edit `index.html`. Sections are clearly commented: Hero, Showreel, Selected work, About, Contact.
- **Work page intro:** edit `work/index.html`.
- **Fonts:** `Instrument Sans` and `Instrument Serif` are self-hosted in `assets/fonts/` (SIL Open Font License — licence files are included). Change the `@font-face` rules and the `--sans` / `--serif` variables to use different fonts.
- **Favicon / social image:** `assets/img/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` and `og-image.png` (1200 × 630 px). Replace `og-image.png` if you want a different link preview when the site is shared.
- **404 page:** edit `404.html`. GitHub Pages serves it automatically for unknown addresses on your domain.

Design principles used throughout: warm off-white background, dark typography, one serif italic accent, generous whitespace, no decorative gimmicks, subtle hover and reveal transitions, and full support for `prefers-reduced-motion`.

---

## 8. File overview

```text
.
├── index.html                  Home: hero, showreel, selected work, about, contact
├── 404.html                    Custom "page not found" page for GitHub Pages
├── robots.txt                  Search engine instructions + sitemap URL
├── sitemap.xml                 Sitemap for https://kiriss91.github.io
├── .nojekyll                   Tells GitHub Pages to serve files without Jekyll
├── README.md                   This guide
├── work/
│   ├── index.html              Filterable work index
│   └── project.html            Project detail template (reads ?slug=...)
└── assets/
    ├── css/
    │   └── styles.css          All styles, responsive rules and CSS variables
    ├── js/
    │   ├── config.js           Email, availability, showreel  ← edit first
    │   ├── projects.js         Categories and project list    ← add work here
    │   └── main.js             Rendering, filtering, video facades, reveals
    ├── fonts/
    │   ├── instrument-sans-latin.woff2
    │   ├── instrument-serif-italic-latin.woff2
    │   └── OFL-*.txt           Font licence files
    └── img/
        ├── favicon.svg
        ├── favicon-32.png
        ├── apple-touch-icon.png
        └── og-image.png        Social sharing preview (1200 × 630)
```

---

## 9. Technical notes

- **No dependencies or build tools.** Upload and it works.
- **Videos:** click-to-load facades keep the initial page light; Vimeo/YouTube iframes are only inserted when a visitor presses play. Video files are never stored in this repository.
- **Accessibility:** semantic landmarks, one `h1` per page, skip link, visible focus styles, labelled buttons, meaningful alt text guidance, `aria-pressed` filter states, `aria-current` navigation and reduced-motion support.
- **SEO:** unique page titles and descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD for the site and person, sitemap and robots.txt. Project pages update their title, description and canonical URL with JavaScript when opened.
- **Browser support:** current Chrome, Edge, Firefox and Safari. If JavaScript is disabled, the home page copy and showreel placeholder still show; the gallery and project pages show a short explanatory note.
- **Troubleshooting**
  - *Page shows a 404 on GitHub Pages:* check that Pages is enabled for the `main` branch and the `/ (root)` folder.
  - *My new project does not appear:* make sure the object is inside `window.KIRISS_PROJECTS`, check for a missing comma or bracket, and hard-refresh (`Ctrl + F5`). On the Work page, check the active category filter.
  - *Video preview shows the category artwork instead of my poster:* the poster path is probably wrong. Paths are relative to the site root, e.g. `assets/img/work/acme-poster.jpg`.
  - *A video does not play when clicked:* check the video's embed/privacy settings on Vimeo or YouTube. A wrong ID shows an error inside the player.
  - *Old version still showing after an upload:* wait a minute or two, then hard-refresh. GitHub Pages can cache for a short time.
