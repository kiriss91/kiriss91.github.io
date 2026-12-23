/**
 * KIRISS — work categories and projects
 * ---------------------------------------------------------------------------
 * The home page, the work index and every project page read from this file.
 *
 * TO ADD A PROJECT
 * 1. Copy one of the placeholder objects below and paste it at the top of the
 *    list (the first four featured projects appear on the home page).
 * 2. Give it a unique, lowercase slug (words separated by hyphens).
 * 3. Replace the title, category, summary, description and services.
 * 4. Add the video (provider + id, or full URL) and optionally a thumbnail.
 * 5. Set placeholder to false.
 *
 * Example:
 * {
 *   slug: "acme-app-launch",
 *   title: "Acme — App launch film",
 *   category: "product",
 *   client: "Acme",
 *   year: "2026",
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
 * Category ids: "product" | "explainer" | "education" | "training"
 * Video providers: "vimeo" | "youtube" (or "" for no video)
 * thumbnail: 16:10 ratio works best (e.g. 1600 × 1000 px)
 * video.poster: 16:9 ratio (e.g. 1920 × 1080 px)
 */

window.KIRISS_CATEGORIES = [
  {
    id: "product",
    label: "Product videos & UI animation",
    shortLabel: "Product & UI",
    description: "SaaS, software demonstrations, app launches and feature videos.",
  },
  {
    id: "explainer",
    label: "Explainer videos",
    shortLabel: "Explainers",
    description: "Medical, healthcare, finance and technical subjects.",
  },
  {
    id: "education",
    label: "Educational content",
    shortLabel: "Education",
    description: "Blockchain, financial education, courses and animated lessons.",
  },
  {
    id: "training",
    label: "Training & presentations",
    shortLabel: "Training",
    description: "Corporate training, IT tutorials, instructional videos and presentations.",
  },
];

window.KIRISS_PROJECTS = [
  {
    slug: "product-videos-ui-animation",
    title: "Project placeholder 01",
    category: "product",
    client: "",
    year: "",
    summary: "SaaS demos, software walkthroughs, app launches and feature videos.",
    description: [
      "Project placeholder. Replace this text with the real story behind the work — the brief, the audience and what the video needed to explain.",
      "Add the finished video, a few stills and the project credits here. Until then, this page shows how an individual project will be presented.",
    ],
    services: ["UI animation", "Product video", "App launch"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "explainer-videos",
    title: "Project placeholder 02",
    category: "explainer",
    client: "",
    year: "",
    summary: "Medical, healthcare, finance and technical subjects made clear and easy to follow.",
    description: [
      "Project placeholder. Use this space to explain a real explainer project — the subject, the challenge and how the animation made it easier to understand.",
      "Replace the video, thumbnail and details in assets/js/projects.js when the final material is ready.",
    ],
    services: ["Explainer video", "Script & storyboard", "Animation"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "educational-content",
    title: "Project placeholder 03",
    category: "education",
    client: "",
    year: "",
    summary: "Blockchain, financial education, courses and animated lessons.",
    description: [
      "Project placeholder. Describe the course or lesson series here: who it was for, what it taught and how motion helped people learn.",
      "When you have the real project, add its video, thumbnail and a short description in assets/js/projects.js.",
    ],
    services: ["Educational animation", "Course content", "Animated lessons"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: true,
    placeholder: true,
  },
  {
    slug: "training-and-presentations",
    title: "Project placeholder 04",
    category: "training",
    client: "",
    year: "",
    summary: "Corporate training, IT tutorials, instructional videos and presentations.",
    description: [
      "Project placeholder. Use this page for a real training or presentation project — the topic, the audience and the result.",
      "Until the final material is ready, this page demonstrates the layout for the video, project notes and credits.",
    ],
    services: ["Training video", "Presentation design", "IT tutorial"],
    video: { provider: "vimeo", id: "", poster: "" },
    thumbnail: "",
    thumbnailAlt: "",
    featured: true,
    placeholder: true,
  },
];
