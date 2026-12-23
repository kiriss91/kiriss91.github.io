/**
 * KIRISS — site settings
 * ---------------------------------------------------------------------------
 * Edit this file to update your contact details, availability and showreel.
 * Everything else on the site reads from here.
 */
window.KIRISS_CONFIG = {
  /**
   * Contact email.
   * IMPORTANT: "hello@kiriss.com" is a placeholder until you replace it.
   * Once you enter a different address, the placeholder note on the site
   * disappears automatically. If you actually own hello@kiriss.com, set
   * emailIsPlaceholder to false.
   */
  email: "hello@kiriss.com",
  emailIsPlaceholder: true,

  /** Availability shown in the contact sections. Set available to false when booked. */
  availability: {
    available: true,
    label: "Available for projects",
  },

  /**
   * Showreel.
   * Leave id empty ("") to keep the built-in placeholder.
   * Paste either the video ID or the full Vimeo / YouTube URL.
   *
   * Vimeo:   https://vimeo.com/76979871
   * YouTube: https://www.youtube.com/watch?v=dQw4w9WgXcQ
   *
   * poster is optional. Add a 16:9 image (for example 1920 × 1080) to
   * assets/img/ and point to it, e.g. "assets/img/showreel-poster.jpg".
   */
  showreel: {
    provider: "vimeo", // "vimeo" or "youtube"
    id: "",
    poster: "",
    title: "KIRISS — Showreel",
    duration: "0:30",
  },
};
