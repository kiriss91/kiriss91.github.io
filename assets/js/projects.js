/**
 * KIRISS — work categories and projects
 * ---------------------------------------------------------------------------
 * The home page, the Work page sections and every project page read from here.
 *
 * TO ADD A PROJECT
 * 1. Copy one of the placeholder objects below and paste it at the top of
 *    window.KIRISS_PROJECTS (featured projects appear on the home page).
 * 2. Give it a unique, lowercase slug (words separated by hyphens).
 * 3. Set category to "product", "explainer" or "lottie".
 * 4. Replace the title, role, summary, description and services.
 * 5. Add the video, Lottie file and images (see below).
 * 6. Set placeholder to false.
 *
 * Example — Vimeo / YouTube video:
 * {
 *   slug: "acme-app-launch",
 *   title: "Acme — App launch film",
 *   category: "product",
 *   client: "Acme",
 *   year: "2026",
 *   role: "Design, animation & edit",
 *   summary: "A 45-second launch film introducing Acme's new mobile app.",
 *   description: [
 *     "First paragraph of the case study.",
 *     "Second paragraph with the outcome."
 *   ],
 *   services: ["UI animation", "App launch video", "Sound design"],
 *   video: { provider: "vimeo", id: "76979871", poster: "assets/img/work/acme-poster.jpg" },
 *   thumbnail: "assets/img/work/acme-thumb.jpg",
 *   thumbnailAlt: "Still frame from the Acme app launch film",
 *   featured: true,
 *   placeholder: false
 * }
 *
 * Example — self-hosted video file (upload the MP4/WebM to assets/videos/):
 * video: { provider: "file", src: "assets/videos/acme-launch.mp4", poster: "assets/img/work/acme-poster.jpg" }
 *
 * Example — Lottie animation (upload the JSON to assets/lottie/):
 * {
 *   slug: "acme-loading-loop",
 *   title: "Acme — Loading loop",
 *   category: "lottie",
 *   role: "Animation & Lottie export",
 *   summary: "A lightweight loading animation for Acme's web app.",
 *   description: ["Case study paragraph."],
 *   services: ["Lottie animation", "JSON export", "Web embed"],
 *   lottie: { file: "assets/lottie/acme-loading-loop.json", label: "Acme loading loop", loop: true },
 *   video: null,
 *   featured: false,
 *   placeholder: false
 * }
 *
 * Category ids: "product" | "explainer" | "lottie"
 * Video providers: "vimeo" | "youtube" | "file" (or null for Lottie-only items)
 * thumbnail: 16:10 ratio works best (e.g. 1600 × 1000 px)
 * video.poster: 16:9 ratio (e.g. 1920 × 1080 px)
 */

window.KIRISS_CATEGORIES = [
  {
    id: "product",
    anchor: "ui-saas",
    label: "UI, SaaS & launch videos",
    shortLabel: "UI & SaaS",
    audience: "For studios, SaaS & product teams",
    title: "UI, SaaS & launch",
    titleEm: "videos.",
    description:
      "Product tours, feature explainers and launch films that make software instantly clear — built from your Figma designs, prototype or live product.",
    tags: ["Product tours", "Feature explainers", "Launch films", "App UI animation"],
  },
  {
    id: "explainer",
    anchor: "explainers",
    label: "Explainers & training videos",
    shortLabel: "Explainers & training",
    audience: "For HR, L&D, medical & customer-education teams",
    title: "Explainers & training",
    titleEm: "that stick.",
    description:
      "Calm, plain-language videos for courses, presentations, medical and IT topics, blockchain, onboarding and customer education — quick to make, easy to follow.",
    tags: ["Medical & healthcare", "IT & blockchain", "Courses & presentations", "HR & customer education"],
  },
  {
    id: "lottie",
    anchor: "lottie",
    label: "Lottie & web animation",
    shortLabel: "Lottie & web",
    audience: "For web & product teams",
    title: "Lottie & web",
    titleEm: "animation.",
    description:
      "Lightweight animations for websites, apps and products. Preview each loop live and copy the embed code straight from this page — or ask for something custom.",
    tags: ["Micro-interactions", "Loading & empty states", "Icons & illustrations", "JSON export + embed"],
  },
];

window.KIRISS_PROJECTS = [
  {
    slug: "saas-product-explainer",
    title: "Project placeholder 01",
    category: "product",
    client: "",
    year: "",
    role: "UI animation, design & edit",
    summary: "SaaS product tour and feature explainer — placeholder for a UI-led walkthrough of how a product works.",
    description: [
      "Project placeholder. Use this space for a real SaaS or product explainer — the product, the audience and what the video needed to make clear.",
      "Add the finished video, a few stills and the project credits here. Until then, this page shows how an individual project will be presented.",
    ],
    services: ["SaaS explainer", "UI animation", "Product tour"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "app-launch-film",
    title: "Project placeholder 02",
    category: "product",
    client: "",
    year: "",
    role: "Design, animation & edit",
    summary: "App launch film and feature reveal — placeholder for a short, high-energy launch video.",
    description: [
      "Project placeholder. Describe the launch film here — the release, the key features and the energy the piece needed to bring.",
      "Replace the video, thumbnail and details in assets/js/projects.js when the final material is ready.",
    ],
    services: ["Launch video", "Motion design", "Feature reveal"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "medical-device-explainer",
    title: "Project placeholder 03",
    category: "explainer",
    client: "",
    year: "",
    role: "Storyboard, animation & edit",
    summary: "Medical device explainer — placeholder for a clear, careful walkthrough of how a device or procedure works.",
    description: [
      "Project placeholder. Use this page for a medical device or healthcare explainer — the device, the audience, the review process and how the animation made it easier to understand.",
      "When the real project is ready, replace this text, the video and the role in assets/js/projects.js.",
    ],
    services: ["Medical explainer", "Storyboard", "Animation"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "blockchain-it-explainer",
    title: "Project placeholder 04",
    category: "explainer",
    client: "",
    year: "",
    role: "Script, design & animation",
    summary: "Blockchain or IT explainer — placeholder for a plain-language video that makes a technical topic easy to follow.",
    description: [
      "Project placeholder. Use this page for a blockchain, IT or technical explainer — the concept, the audience and the choices that made a difficult subject click.",
      "Add the finished video, stills and credits here once the real project is ready.",
    ],
    services: ["Technical explainer", "Script & storyboard", "Animation"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: false,
    placeholder: true,
  },
  {
    slug: "course-presentation-video",
    title: "Project placeholder 05",
    category: "explainer",
    client: "",
    year: "",
    role: "Presentation design, animation & edit",
    summary: "Course module or presentation video — placeholder for an animated lesson or a presentation that goes beyond slides.",
    description: [
      "Project placeholder. Describe the course module or presentation here — who it was for, what it needed to teach and how motion kept people watching.",
      "Replace this text, the video and the details in assets/js/projects.js when the final material is ready.",
    ],
    services: ["Course video", "Presentation design", "Animation"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: false,
    placeholder: true,
  },
  {
    slug: "lottie-web-animation",
    title: "Project placeholder 06",
    category: "lottie",
    client: "",
    year: "",
    role: "Animation & Lottie export",
    summary: "Lottie web animation — placeholder loop with a live preview and copy-ready embed code.",
    description: [
      "Project placeholder. Use this page for a real Lottie animation — where it lives on the web, what it communicates and how it was optimised for smooth playback.",
      "Upload the exported JSON to assets/lottie/ and point to it from assets/js/projects.js. The preview and embed code on the Work page update automatically.",
    ],
    services: ["Lottie animation", "JSON export", "Web embed"],
    video: null,
    lottie: {
      file: "assets/lottie/placeholder-loop.json",
      label: "Placeholder Lottie loop — orbiting dots around a play button",
      loop: true,
    },
    thumbnail: "",
    thumbnailAlt: "",
    featured: true,
    placeholder: true,
  },
];
