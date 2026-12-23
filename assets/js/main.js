/**
 * KIRISS — main.js
 * ---------------------------------------------------------------------------
 * Vanilla JavaScript only. Handles:
 *  - contact email, availability and showreel settings from config.js
 *  - featured projects (home) and the filterable work index
 *  - individual project pages at work/project.html?slug=...
 *  - click-to-load Vimeo / YouTube embeds
 *  - subtle scroll reveals
 */
(function () {
  "use strict";

  var config = window.KIRISS_CONFIG || {};
  var categories = Array.isArray(window.KIRISS_CATEGORIES) ? window.KIRISS_CATEGORIES : [];
  var projects = Array.isArray(window.KIRISS_PROJECTS) ? window.KIRISS_PROJECTS : [];
  var base = document.body ? document.body.getAttribute("data-base") || "." : ".";
  var DEFAULT_EMAIL = "hello@kiriss.com";

  var ICONS = {
    upRight:
      '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M3.5 12.5 12.5 3.5M5.25 3.5h7.25v7.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M3 8h10M8.75 3.75 13 8l-4.25 4.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowLeft:
      '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M13 8H3M7.25 3.75 3 8l4.25 4.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7.5 4.8v14.4L19.2 12 7.5 4.8Z"/></svg>',
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function pad2(number) {
    return String(number).padStart(2, "0");
  }

  function assetUrl(path) {
    if (!path) return "";
    var value = String(path).trim();
    if (!value) return "";
    if (/^(?:https?:)?\/\//i.test(value) || value.charAt(0) === "/" || value.indexOf("data:") === 0) {
      return value;
    }
    return base + "/" + value.replace(/^\.?\//, "");
  }

  function projectUrl(slug) {
    return base + "/work/project.html?slug=" + encodeURIComponent(slug);
  }

  function getCategory(id) {
    for (var i = 0; i < categories.length; i += 1) {
      if (categories[i].id === id) return categories[i];
    }
    return { id: id || "other", label: "Selected work", shortLabel: "Work", description: "" };
  }

  function getMailto(email) {
    return "mailto:" + String(email).trim();
  }

  /* ------------------------------------------------------------------------
     Placeholder artwork (inline SVG — no image files required)
     ------------------------------------------------------------------------ */

  function productArt() {
    return (
      '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="#c9c2b6" stroke-width="1" opacity=".55"><line x1="0" y1="250" x2="800" y2="250"/><line x1="400" y1="0" x2="400" y2="500"/></g>' +
      '<g transform="translate(185 100)">' +
      '<rect width="430" height="300" rx="12" fill="#f7f5ef" stroke="#1b1a17" stroke-opacity=".28" stroke-width="1.5"/>' +
      '<line x1="0" y1="44" x2="430" y2="44" stroke="#1b1a17" stroke-opacity=".16" stroke-width="1.5"/>' +
      '<circle cx="22" cy="22" r="4" fill="#1b1a17"/><circle cx="38" cy="22" r="4" fill="#1b1a17" opacity=".3"/><circle cx="54" cy="22" r="4" fill="#1b1a17" opacity=".15"/>' +
      '<rect x="160" y="14" width="140" height="16" rx="8" fill="#ece7de"/>' +
      '<line x1="96" y1="44" x2="96" y2="300" stroke="#1b1a17" stroke-opacity=".16" stroke-width="1.5"/>' +
      '<rect x="22" y="70" width="50" height="7" rx="3.5" fill="#1b1a17"/>' +
      '<rect x="22" y="92" width="38" height="6" rx="3" fill="#1b1a17" opacity=".22"/><rect x="22" y="110" width="46" height="6" rx="3" fill="#1b1a17" opacity=".22"/><rect x="22" y="128" width="30" height="6" rx="3" fill="#1b1a17" opacity=".22"/>' +
      '<circle cx="31" cy="266" r="9" fill="#e7e2d9"/><rect x="48" y="262" width="30" height="6" rx="3" fill="#1b1a17" opacity=".22"/>' +
      '<rect x="118" y="70" width="176" height="112" rx="8" fill="#1b1a17"/>' +
      '<rect x="134" y="88" width="56" height="6" rx="3" fill="#f7f5ef" opacity=".5"/><rect x="134" y="104" width="102" height="13" rx="3" fill="#f7f5ef"/><rect x="134" y="126" width="74" height="13" rx="3" fill="#f7f5ef" opacity=".5"/>' +
      '<circle cx="266" cy="96" r="12" fill="none" stroke="#f7f5ef" stroke-opacity=".45" stroke-width="1.5"/><path d="M262 96h8m-3-3 3 3-3 3" fill="none" stroke="#f7f5ef" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="308" y="70" width="100" height="51" rx="7" fill="#ece7de"/><rect x="322" y="84" width="36" height="6" rx="3" fill="#1b1a17" opacity=".38"/><rect x="322" y="98" width="54" height="9" rx="2" fill="#1b1a17"/>' +
      '<rect x="308" y="131" width="100" height="51" rx="7" fill="#ece7de"/><rect x="322" y="145" width="36" height="6" rx="3" fill="#1b1a17" opacity=".38"/><rect x="322" y="159" width="44" height="9" rx="2" fill="#1b1a17"/>' +
      '<line x1="118" y1="202" x2="408" y2="202" stroke="#1b1a17" stroke-opacity=".12"/>' +
      '<rect x="118" y="222" width="52" height="6" rx="3" fill="#1b1a17" opacity=".42"/><rect x="372" y="222" width="36" height="6" rx="3" fill="#1b1a17" opacity=".22"/>' +
      '<rect x="118" y="244" width="290" height="6" rx="3" fill="#ded8ce"/><rect x="118" y="244" width="184" height="6" rx="3" fill="#1b1a17"/><circle cx="302" cy="247" r="9" fill="#f7f5ef" stroke="#1b1a17" stroke-width="1.5"/>' +
      '<rect x="118" y="272" width="72" height="6" rx="3" fill="#1b1a17" opacity=".2"/><rect x="200" y="272" width="44" height="6" rx="3" fill="#1b1a17" opacity=".12"/>' +
      '<rect x="346" y="265" width="62" height="24" rx="12" fill="#1b1a17"/><path d="M366 277h16m-6-5 6 5-6 5" fill="none" stroke="#f7f5ef" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      "</g>" +
      '<g transform="translate(588 340)"><path d="M0 0 19 51l9-21 22-8L0 0Z" fill="#f7f5ef" stroke="#1b1a17" stroke-width="2" stroke-linejoin="round"/></g>' +
      "</svg>"
    );
  }

  function explainerArt() {
    return (
      '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<circle cx="612" cy="128" r="126" fill="#d2cbc0" opacity=".65"/>' +
      '<path d="M122 142C250 66 400 72 520 128" fill="none" stroke="#1b1a17" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 7" stroke-linecap="round"/>' +
      '<path d="m508 116 14 11-15 4" fill="none" stroke="#1b1a17" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g transform="translate(100 214)">' +
      '<rect width="188" height="148" rx="10" fill="#f6f4ef" stroke="#1b1a17" stroke-opacity=".24" stroke-width="1.5"/>' +
      '<text x="22" y="48" font-family="\'Instrument Sans\', Arial, sans-serif" font-size="34" font-weight="500" letter-spacing="-1.5" fill="#1b1a17">01</text>' +
      '<circle cx="160" cy="28" r="4" fill="#1b1a17" opacity=".3"/>' +
      '<rect x="22" y="86" width="112" height="6" rx="3" fill="#1b1a17" opacity=".2"/><rect x="22" y="104" width="78" height="6" rx="3" fill="#1b1a17" opacity=".11"/>' +
      "</g>" +
      '<g transform="translate(306 180)">' +
      '<rect width="188" height="148" rx="10" fill="#f6f4ef" stroke="#1b1a17" stroke-opacity=".24" stroke-width="1.5"/>' +
      '<text x="22" y="48" font-family="\'Instrument Sans\', Arial, sans-serif" font-size="34" font-weight="500" letter-spacing="-1.5" fill="#1b1a17">02</text>' +
      '<circle cx="160" cy="28" r="4" fill="#1b1a17" opacity=".3"/>' +
      '<rect x="22" y="86" width="124" height="6" rx="3" fill="#1b1a17" opacity=".2"/><rect x="22" y="104" width="66" height="6" rx="3" fill="#1b1a17" opacity=".11"/>' +
      "</g>" +
      '<g transform="translate(512 146)">' +
      '<rect width="188" height="148" rx="10" fill="#1b1a17"/>' +
      '<text x="22" y="48" font-family="\'Instrument Sans\', Arial, sans-serif" font-size="34" font-weight="500" letter-spacing="-1.5" fill="#f6f4ef">03</text>' +
      '<circle cx="160" cy="28" r="4" fill="#f6f4ef" opacity=".5"/>' +
      '<rect x="22" y="86" width="106" height="6" rx="3" fill="#f6f4ef" opacity=".34"/><rect x="22" y="104" width="72" height="6" rx="3" fill="#f6f4ef" opacity=".18"/>' +
      "</g>" +
      "</svg>"
    );
  }

  function educationArt() {
    return (
      '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="#b7beb5" stroke-width="1" opacity=".6"><line x1="0" y1="250" x2="800" y2="250"/><line x1="400" y1="0" x2="400" y2="500"/></g>' +
      '<rect x="241" y="92" width="151" height="151" rx="12" fill="#1b1a17"/>' +
      '<text x="262" y="218" font-family="\'Instrument Sans\', Arial, sans-serif" font-size="46" font-weight="500" letter-spacing="-2" fill="#f4f3ee">01</text>' +
      '<circle cx="360" cy="122" r="12" fill="none" stroke="#f4f3ee" stroke-opacity=".45" stroke-width="1.5"/><path d="M356 116.5 365 122l-9 5.5v-11Z" fill="#f4f3ee"/>' +
      '<rect x="408" y="92" width="151" height="151" rx="12" fill="#f4f3ee" stroke="#1b1a17" stroke-opacity=".14" stroke-width="1.5"/>' +
      '<text x="429" y="218" font-family="\'Instrument Sans\', Arial, sans-serif" font-size="46" font-weight="500" letter-spacing="-2" fill="#1b1a17">02</text>' +
      '<rect x="510" y="116" width="28" height="5" rx="2.5" fill="#1b1a17" opacity=".24"/>' +
      '<rect x="241" y="259" width="151" height="151" rx="12" fill="#f4f3ee" stroke="#1b1a17" stroke-opacity=".14" stroke-width="1.5"/>' +
      '<text x="262" y="385" font-family="\'Instrument Sans\', Arial, sans-serif" font-size="46" font-weight="500" letter-spacing="-2" fill="#1b1a17">03</text>' +
      '<rect x="343" y="283" width="28" height="5" rx="2.5" fill="#1b1a17" opacity=".24"/>' +
      '<rect x="408" y="259" width="151" height="151" rx="12" fill="#f4f3ee" stroke="#1b1a17" stroke-opacity=".14" stroke-width="1.5"/>' +
      '<text x="429" y="385" font-family="\'Instrument Sans\', Arial, sans-serif" font-size="46" font-weight="500" letter-spacing="-2" fill="#1b1a17">04</text>' +
      '<rect x="510" y="283" width="28" height="5" rx="2.5" fill="#1b1a17" opacity=".24"/>' +
      '<line x1="241" y1="454" x2="559" y2="454" stroke="#1b1a17" stroke-opacity=".16" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="241" y1="454" x2="420" y2="454" stroke="#1b1a17" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="420" cy="454" r="5" fill="#1b1a17"/>' +
      "</svg>"
    );
  }

  function trainingArt() {
    return (
      '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="#c9c1b4" stroke-width="1" opacity=".55"><line x1="400" y1="0" x2="400" y2="500"/><line x1="0" y1="250" x2="800" y2="250"/></g>' +
      '<rect x="136" y="72" width="528" height="318" rx="12" fill="#f7f5ef" stroke="#1b1a17" stroke-opacity=".26" stroke-width="1.5"/>' +
      '<rect x="168" y="102" width="52" height="6" rx="3" fill="#1b1a17" opacity=".4"/>' +
      '<rect x="168" y="118" width="190" height="14" rx="3" fill="#1b1a17"/><rect x="168" y="142" width="116" height="6" rx="3" fill="#1b1a17" opacity=".22"/>' +
      '<line x1="168" y1="174" x2="632" y2="174" stroke="#1b1a17" stroke-opacity=".12"/>' +
      '<g stroke="#1b1a17" stroke-opacity=".07"><line x1="168" y1="244" x2="346" y2="244"/><line x1="168" y1="282" x2="346" y2="282"/></g>' +
      '<g fill="#d3ccc0"><rect x="168" y="282" width="28" height="58" rx="4"/><rect x="212" y="244" width="28" height="96" rx="4"/><rect x="256" y="266" width="28" height="74" rx="4"/></g>' +
      '<rect x="300" y="212" width="28" height="128" rx="4" fill="#1b1a17"/>' +
      '<circle cx="490" cy="274" r="54" fill="none" stroke="#ded8ce" stroke-width="16"/>' +
      '<circle cx="490" cy="274" r="54" fill="none" stroke="#1b1a17" stroke-width="16" stroke-dasharray="204 340" transform="rotate(-90 490 274)"/>' +
      '<rect x="475" y="267" width="30" height="6" rx="3" fill="#1b1a17"/><rect x="480" y="281" width="20" height="5" rx="2.5" fill="#1b1a17" opacity=".28"/>' +
      '<g fill="#1b1a17"><rect x="568" y="250" width="14" height="6" rx="3"/><rect x="568" y="266" width="44" height="6" rx="3" opacity=".25"/><rect x="568" y="288" width="14" height="6" rx="3" opacity=".45"/><rect x="568" y="304" width="32" height="6" rx="3" opacity=".16"/></g>' +
      '<line x1="136" y1="438" x2="664" y2="438" stroke="#1b1a17" stroke-opacity=".18" stroke-width="1.5"/>' +
      '<line x1="136" y1="438" x2="402" y2="438" stroke="#1b1a17" stroke-width="2"/>' +
      '<g fill="#e3ddd4" stroke="#1b1a17" stroke-width="1.5"><circle cx="136" cy="438" r="4.5"/><circle cx="268" cy="438" r="4.5"/><circle cx="534" cy="438" r="4.5"/><circle cx="664" cy="438" r="4.5"/></g>' +
      '<circle cx="402" cy="438" r="6.5" fill="#1b1a17"/>' +
      "</svg>"
    );
  }

  function artFor(categoryId) {
    switch (categoryId) {
      case "explainer":
        return explainerArt();
      case "education":
        return educationArt();
      case "training":
        return trainingArt();
      case "product":
      default:
        return productArt();
    }
  }

  /* ------------------------------------------------------------------------
     Settings: email, availability, copyright year
     ------------------------------------------------------------------------ */

  function initSettings() {
    var email = String(config.email || DEFAULT_EMAIL).trim();
    var emailIsPlaceholder = config.emailIsPlaceholder !== false && email === DEFAULT_EMAIL;

    document.querySelectorAll("[data-email-link]").forEach(function (link) {
      link.setAttribute("href", getMailto(email));
      var text = link.querySelector("[data-email-text]");
      if (text) text.textContent = email;
    });

    document.querySelectorAll("[data-email-note]").forEach(function (note) {
      note.hidden = !emailIsPlaceholder;
    });

    var availability = config.availability || {};
    var available = availability.available !== false;
    var fullLabel = available ? availability.label || "Available for projects" : "Currently unavailable";
    var shortLabel = available ? "Available" : "Unavailable";

    document.querySelectorAll("[data-availability]").forEach(function (element) {
      element.classList.toggle("is-unavailable", !available);
      element.setAttribute("aria-label", fullLabel);
      var longEl = element.querySelector(".availability__long");
      var shortEl = element.querySelector(".availability__short");
      if (longEl) longEl.textContent = fullLabel;
      if (shortEl) shortEl.textContent = shortLabel;
    });

    document.querySelectorAll("[data-contact-availability]").forEach(function (element) {
      var row = element.closest(".eyebrow");
      if (row) row.classList.toggle("is-unavailable", !available);
      element.textContent = available ? "Available for freelance & agency work" : "Currently unavailable";
    });

    document.querySelectorAll("[data-year]").forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------------------
     Sticky header: hairline once the page has scrolled
     ------------------------------------------------------------------------ */

  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var ticking = false;

    function update() {
      ticking = false;
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );

    update();
  }

  /* ------------------------------------------------------------------------
     Wordmark: hover slides KIRISS into ISTVAN ROBERT KISS
     ------------------------------------------------------------------------ */

  var wordmarkLinks = [];

  function wordmarkChar(letter, index, classes) {
    return (
      '<span class="wm-char' +
      (classes ? " " + classes : "") +
      '" style="--i:' +
      index +
      '"><span class="wm-char__in">' +
      letter +
      "</span></span>"
    );
  }

  function buildWordmark(link) {
    if (link.classList.contains("is-enhanced")) return;

    var brandText = "KIRISS";
    var brand = "";
    for (var i = 0; i < brandText.length; i++) {
      brand += wordmarkChar(brandText.charAt(i), i, i === 1 || i === 2 ? "wm-char--accent" : "");
    }

    var nameWords = [
      { text: "ISTVAN", accent: [0] },
      { text: "ROBERT", accent: [0] },
      { text: "KISS", dim: true }
    ];
    var name = "";
    var index = 0;

    nameWords.forEach(function (word, wordIndex) {
      if (wordIndex > 0) {
        name += '<span class="wm-gap" aria-hidden="true"></span>';
        index += 2;
      }
      for (var c = 0; c < word.text.length; c++) {
        var classes = [];
        if (word.accent && word.accent.indexOf(c) !== -1) classes.push("wm-char--accent");
        if (word.dim) classes.push("wm-char--dim");
        name += wordmarkChar(word.text.charAt(c), index, classes.join(" "));
        index++;
      }
    });

    link.innerHTML =
      '<span class="wordmark__layer wordmark__layer--brand" aria-hidden="true">' +
      brand +
      "</span>" +
      '<span class="wordmark__layer wordmark__layer--name" aria-hidden="true">' +
      name +
      "</span>";
    link.classList.add("is-enhanced");
  }

  function measureWordmarks() {
    wordmarkLinks.forEach(function (link) {
      var brand = link.querySelector(".wordmark__layer--brand");
      var name = link.querySelector(".wordmark__layer--name");
      var fontSize = parseFloat(window.getComputedStyle(link).fontSize) || 15;
      if (!brand || !name) return;

      var brandWidth = brand.getBoundingClientRect().width / fontSize;
      var openWidth = name.getBoundingClientRect().width / fontSize;
      link.style.setProperty("--wm-brand-w", brandWidth.toFixed(3) + "em");
      link.style.setProperty("--wm-open-w", openWidth.toFixed(3) + "em");
    });
  }

  function initWordmark() {
    wordmarkLinks = Array.prototype.slice.call(document.querySelectorAll(".wordmark"));
    if (!wordmarkLinks.length) return;

    wordmarkLinks.forEach(buildWordmark);
    measureWordmarks();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureWordmarks, function () {});
    }

    var resizeTick = false;
    window.addEventListener(
      "resize",
      function () {
        if (resizeTick) return;
        resizeTick = true;
        window.requestAnimationFrame(function () {
          resizeTick = false;
          measureWordmarks();
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Video embeds (Vimeo / YouTube)
     ------------------------------------------------------------------------ */

  function parseVideo(video) {
    if (!video) return null;
    var provider = String(video.provider || "").toLowerCase().trim();
    var raw = String(video.id || "").trim();
    if (!raw) return null;

    var id = "";
    if (provider === "vimeo") {
      var vimeoMatch = raw.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
      if (vimeoMatch) id = vimeoMatch[1];
      else if (/^\d+$/.test(raw)) id = raw;
    } else if (provider === "youtube") {
      var youtubeMatch = raw.match(
        /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/i
      );
      if (youtubeMatch) id = youtubeMatch[1];
      else if (/^[A-Za-z0-9_-]{11}$/.test(raw)) id = raw;
    } else {
      return null;
    }

    if (!id) return null;

    var embed =
      provider === "youtube"
        ? "https://www.youtube-nocookie.com/embed/" +
          id +
          "?autoplay=1&rel=0&modestbranding=1&playsinline=1"
        : "https://player.vimeo.com/video/" +
          id +
          "?autoplay=1&title=0&byline=0&portrait=0&dnt=1";

    return {
      provider: provider,
      id: id,
      embed: embed,
      label: provider === "youtube" ? "YouTube" : "Vimeo",
    };
  }

  function createIframe(video, title) {
    var iframe = document.createElement("iframe");
    iframe.className = "media-iframe";
    iframe.src = video.embed;
    iframe.title = title;
    iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture; encrypted-media");
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("loading", "eager");
    return iframe;
  }

  function playVideo(container, video, title) {
    container.innerHTML = "";
    container.classList.add("is-playing");
    var iframe = createIframe(video, title);
    container.appendChild(iframe);
    iframe.addEventListener(
      "load",
      function () {
        try {
          iframe.focus({ preventScroll: true });
        } catch (error) {
          /* older browsers: ignore */
        }
      },
      { once: true }
    );
  }

  /**
   * Replaces the contents of `container` with a click-to-play facade.
   * Options: video (parsed), poster, title, topLeft, topRight, bottomLeft,
   * bottomRight, backgroundHtml, bgClass, ariaLabel.
   */
  function mountVideoFacade(container, options) {
    var posterUrl = assetUrl(options.poster);
    var fallbackBg = options.backgroundHtml || "";
    var bgClass = options.bgClass || "";

    var bgMarkup = posterUrl
      ? '<span class="media-facade__bg ' +
        esc(bgClass) +
        '"><img src="' +
        esc(posterUrl) +
        '" alt="" loading="lazy" decoding="async"></span>'
      : '<span class="media-facade__bg ' + esc(bgClass) + '">' + fallbackBg + "</span>";

    container.innerHTML =
      '<button class="media-facade" type="button" aria-label="' +
      esc(options.ariaLabel || "Play video: " + options.title) +
      '">' +
      bgMarkup +
      '<span class="media-facade__top">' +
      (options.topLeft ? '<span class="media-pill">' + esc(options.topLeft) + "</span>" : "<span></span>") +
      (options.topRight ? '<span class="media-pill">' + esc(options.topRight) + "</span>" : "<span></span>") +
      "</span>" +
      '<span class="media-facade__center"><span class="play-button">' +
      ICONS.play +
      "</span></span>" +
      '<span class="media-facade__bottom">' +
      (options.bottomLeft ? '<span class="media-pill">' + esc(options.bottomLeft) + "</span>" : "<span></span>") +
      (options.bottomRight ? '<span class="media-pill">' + esc(options.bottomRight) + "</span>" : "<span></span>") +
      "</span>" +
      "</button>";

    var button = container.querySelector(".media-facade");
    if (!button) return;

    var posterImg = button.querySelector(".media-facade__bg img");
    if (posterImg) {
      posterImg.addEventListener(
        "error",
        function () {
          var bg = button.querySelector(".media-facade__bg");
          if (!bg) return;
          bg.classList.add(bgClass);
          bg.innerHTML = fallbackBg;
        },
        { once: true }
      );
    }

    button.addEventListener("click", function () {
      playVideo(container, options.video, options.title || "Video");
    });
  }

  /* ------------------------------------------------------------------------
     Showreel
     ------------------------------------------------------------------------ */

  function initShowreel() {
    var stage = document.querySelector("[data-showreel]");
    if (!stage) return;

    var showreel = config.showreel || {};
    var duration = showreel.duration || "0:30";
    var meta = document.querySelector("[data-reel-meta]");
    var video = parseVideo(showreel);

    if (!video) {
      if (meta) meta.textContent = duration + " · Placeholder";
      return;
    }

    var artMarkup = stage.querySelector(".reel__art") ? stage.querySelector(".reel__art").outerHTML : "";
    var title = showreel.title || "KIRISS — Showreel";
    if (meta) meta.textContent = duration + " · " + video.label;

    mountVideoFacade(stage, {
      video: video,
      poster: showreel.poster,
      title: title,
      backgroundHtml: artMarkup,
      bgClass: "",
      topLeft: "Kiriss — Showreel",
      topRight: duration,
      bottomLeft: "Play showreel",
      bottomRight: video.label,
      ariaLabel: "Play showreel: " + title,
    });
  }

  /* ------------------------------------------------------------------------
     Project cards, featured work and the work index
     ------------------------------------------------------------------------ */

  function projectCard(project, index, headingTag) {
    var tag = headingTag === "h2" ? "h2" : "h3";
    var category = getCategory(project.category);
    var thumb = assetUrl(project.thumbnail);
    var fallbackArt = artFor(category.id);
    var artMarkup = thumb
      ? fallbackArt +
        '<img class="project-card__img" data-thumb src="' +
        esc(thumb) +
        '" alt="' +
        esc(project.thumbnailAlt || "") +
        '" loading="lazy" decoding="async">'
      : fallbackArt;
    var badge = project.placeholder ? '<span class="badge">Placeholder</span>' : "";

    return (
      '<article class="project-card" data-reveal style="--reveal-delay:' +
      Math.min(index, 5) * 60 +
      'ms">' +
      '<a class="project-card__link" href="' +
      esc(projectUrl(project.slug)) +
      '">' +
      '<div class="project-card__media art--' +
      esc(category.id) +
      '">' +
      '<div class="project-card__art">' +
      artMarkup +
      "</div>" +
      badge +
      '<span class="project-card__arrow" aria-hidden="true">' +
      ICONS.upRight +
      "</span>" +
      "</div>" +
      '<div class="project-card__body">' +
      '<p class="project-card__category">' +
      esc(category.label) +
      "</p>" +
      "<" +
      tag +
      ' class="project-card__title">' +
      esc(project.title || "Untitled project") +
      "</" +
      tag +
      ">" +
      '<p class="project-card__summary">' +
      esc(project.summary || "") +
      "</p>" +
      "</div>" +
      "</a>" +
      "</article>"
    );
  }

  function bindImageFallbacks(scope) {
    scope.querySelectorAll("img[data-thumb]").forEach(function (img) {
      img.addEventListener(
        "error",
        function () {
          img.remove();
        },
        { once: true }
      );
    });
  }

  function initFeaturedWork() {
    var grid = document.querySelector("[data-featured-grid]");
    if (!grid) return;

    var featured = projects.filter(function (project) {
      return project.featured === true;
    });
    var list = (featured.length ? featured : projects).slice(0, 4);

    if (!list.length) {
      grid.innerHTML = '<p class="noscript-note">Selected work is being updated. Check back soon.</p>';
      return;
    }

    grid.innerHTML = list
      .map(function (project, index) {
        return projectCard(project, index);
      })
      .join("");

    bindImageFallbacks(grid);
    observeReveals(grid);
  }

  function initWorkIndex() {
    var grid = document.querySelector("[data-work-grid]");
    if (!grid) return;

    var filtersEl = document.querySelector("[data-filters]");
    var countEl = document.querySelector("[data-work-count]");
    var activeFilter = "all";

    function countFor(categoryId) {
      if (categoryId === "all") return projects.length;
      return projects.filter(function (project) {
        return project.category === categoryId;
      }).length;
    }

    function renderFilters() {
      if (!filtersEl) return;
      var items = [{ id: "all", shortLabel: "All", count: countFor("all") }].concat(
        categories.map(function (category) {
          return {
            id: category.id,
            shortLabel: category.shortLabel || category.label,
            count: countFor(category.id),
          };
        })
      );

      filtersEl.innerHTML = items
        .map(function (item) {
          return (
            '<button class="filter" type="button" data-filter="' +
            esc(item.id) +
            '" aria-pressed="' +
            (item.id === activeFilter ? "true" : "false") +
            '">' +
            esc(item.shortLabel) +
            '<span class="filter__count">' +
            pad2(item.count) +
            "</span></button>"
          );
        })
        .join("");
    }

    function renderGrid() {
      var list =
        activeFilter === "all"
          ? projects
          : projects.filter(function (project) {
              return project.category === activeFilter;
            });

      if (countEl) {
        countEl.textContent = list.length
          ? list.length + (list.length === 1 ? " project" : " projects")
          : "No projects yet";
      }

      if (!list.length) {
        grid.innerHTML = '<p class="noscript-note">New work in this category is coming soon.</p>';
        return;
      }

      grid.innerHTML = list
        .map(function (project, index) {
          return projectCard(project, index, "h2");
        })
        .join("");

      bindImageFallbacks(grid);
      observeReveals(grid);
    }

    renderFilters();
    renderGrid();

    if (filtersEl) {
      filtersEl.addEventListener("click", function (event) {
        var button = event.target.closest("[data-filter]");
        if (!button) return;
        var nextFilter = button.getAttribute("data-filter");
        if (!nextFilter || nextFilter === activeFilter) return;

        activeFilter = nextFilter;
        filtersEl.querySelectorAll(".filter").forEach(function (filterButton) {
          filterButton.setAttribute("aria-pressed", String(filterButton.getAttribute("data-filter") === activeFilter));
        });
        renderGrid();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Project detail page
     ------------------------------------------------------------------------ */

  function setMeta(attribute, key, content) {
    var selector = 'meta[' + attribute + '="' + key + '"]';
    var element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }
    element.setAttribute("content", content);
  }

  function setCanonical(href) {
    var link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function renderMissingProject(root) {
    document.title = "Project not found — KIRISS";
    setMeta("name", "description", "This project could not be found. Browse the selected work of Istvan Kiss, motion designer at KIRISS.");
    setMeta("name", "robots", "noindex");
    root.innerHTML =
      '<div class="project-missing">' +
      '<p class="eyebrow eyebrow--muted" style="margin-bottom:1.25rem">Error 404</p>' +
      '<h1 class="project-missing__title">Project not found.</h1>' +
      '<p class="project-missing__text">This project may have moved, or the link is incomplete. Browse all work to find what you are looking for.</p>' +
      '<a class="link-arrow" href="index.html">Back to all work ' +
      ICONS.arrowRight +
      "</a>" +
      "</div>";
  }

  function initProjectPage() {
    var root = document.querySelector("[data-project-root]");
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var slug = params.get("slug") || "";
    var index = -1;

    for (var i = 0; i < projects.length; i += 1) {
      if (projects[i].slug === slug) {
        index = i;
        break;
      }
    }

    if (!slug || index === -1) {
      renderMissingProject(root);
      return;
    }

    var project = projects[index];
    var category = getCategory(project.category);
    var video = parseVideo(project.video);
    var isPlaceholder = project.placeholder === true;
    var title = project.title || "Untitled project";
    var summary = project.summary || "";

    var pageUrl = new URL(window.location.href);
    pageUrl.hash = "";
    var canonicalUrl = pageUrl.href;
    var pageTitle = title + " — KIRISS";

    document.title = pageTitle;
    setMeta("name", "description", summary || "A motion design project by Istvan Kiss.");
    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:description", summary || "A motion design project by Istvan Kiss.");
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:type", "article");
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:description", summary || "A motion design project by Istvan Kiss.");
    setCanonical(canonicalUrl);

    var rawDescription = Array.isArray(project.description)
      ? project.description
      : project.description
        ? [project.description]
        : [];
    var paragraphs = rawDescription
      .filter(function (paragraph) {
        return String(paragraph || "").trim().length > 0;
      })
      .map(function (paragraph) {
        return "<p>" + esc(paragraph) + "</p>";
      })
      .join("");
    if (!paragraphs) paragraphs = "<p>Project description coming soon.</p>";

    var services = Array.isArray(project.services) ? project.services.join(", ") : project.services || "—";
    var client = isPlaceholder ? "To be added" : project.client || "—";
    var year = isPlaceholder ? "To be added" : project.year || "—";

    var nextMarkup = "";
    if (projects.length > 1) {
      var nextProject = projects[(index + 1) % projects.length];
      var nextCategory = getCategory(nextProject.category);
      nextMarkup =
        '<nav class="project-next" aria-label="Next project">' +
        '<a class="next-link" href="' +
        esc(projectUrl(nextProject.slug)) +
        '">' +
        '<span class="next-link__main">' +
        '<span class="eyebrow eyebrow--muted">Next project</span>' +
        '<span class="next-link__title">' +
        esc(nextProject.title || "Untitled project") +
        "</span>" +
        "</span>" +
        '<span class="next-link__side">' +
        '<span class="next-link__cat">' +
        esc(nextCategory.label) +
        "</span>" +
        '<span class="next-link__arrow" aria-hidden="true">' +
        ICONS.arrowRight +
        "</span>" +
        "</span>" +
        "</a>" +
        "</nav>";
    }

    root.innerHTML =
      '<div class="project-top">' +
      '<a class="back-link" href="index.html">' +
      ICONS.arrowLeft +
      "<span>All work</span></a>" +
      '<p class="eyebrow eyebrow--muted">' +
      pad2(index + 1) +
      " / " +
      pad2(projects.length) +
      "</p>" +
      "</div>" +
      '<header class="project-head">' +
      '<p class="eyebrow project-head__eyebrow">' +
      esc(category.label) +
      "</p>" +
      '<div class="project-head__row">' +
      '<h1 class="project-title">' +
      esc(title) +
      "</h1>" +
      '<p class="project-summary">' +
      esc(summary) +
      "</p>" +
      "</div>" +
      "</header>" +
      '<div class="project-stage art--' +
      esc(category.id) +
      '" data-project-stage></div>' +
      '<div class="project-content">' +
      '<div class="project-content__main">' +
      '<h2 class="label">About this project</h2>' +
      '<div class="prose">' +
      paragraphs +
      "</div>" +
      "</div>" +
      '<aside class="project-content__meta" aria-label="Project details">' +
      '<dl class="meta-list">' +
      "<div><dt>Category</dt><dd>" +
      esc(category.label) +
      "</dd></div>" +
      "<div><dt>Client</dt><dd>" +
      esc(client) +
      "</dd></div>" +
      "<div><dt>Year</dt><dd>" +
      esc(year) +
      "</dd></div>" +
      "<div><dt>Services</dt><dd>" +
      esc(services) +
      "</dd></div>" +
      "</dl>" +
      "</aside>" +
      "</div>" +
      nextMarkup;

    var stage = root.querySelector("[data-project-stage]");
    var artMarkup = artFor(category.id);
    var poster = video ? project.video.poster || project.thumbnail || "" : "";
    var stageBadge = isPlaceholder ? '<span class="badge">Placeholder project</span>' : "";

    if (video) {
      mountVideoFacade(stage, {
        video: video,
        poster: poster,
        title: title,
        backgroundHtml: artMarkup,
        bgClass: "art--" + category.id,
        topLeft: "Project film",
        topRight: project.year || "Play",
        bottomLeft: "Play video",
        bottomRight: video.label,
        ariaLabel: "Play video: " + title,
      });
      if (isPlaceholder) stage.insertAdjacentHTML("beforeend", stageBadge);
    } else if (project.thumbnail) {
      stage.innerHTML =
        '<div class="project-stage__art art--' + esc(category.id) + '">' + artMarkup + "</div>" + stageBadge;
      var img = document.createElement("img");
      img.className = "project-stage__img";
      img.src = assetUrl(project.thumbnail);
      img.alt = project.thumbnailAlt || title + " still frame";
      img.loading = "eager";
      img.decoding = "async";
      img.addEventListener("error", function () {
        img.remove();
      });
      stage.appendChild(img);
    } else {
      stage.innerHTML =
        '<div class="project-stage__art art--' +
        esc(category.id) +
        '">' +
        artMarkup +
        "</div>" +
        stageBadge +
        (isPlaceholder ? '<span class="project-stage__note">Video to be added</span>' : "");
    }

    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------------ */

  var revealObserver = null;

  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.06 }
    );
  }

  function observeReveals(scope) {
    var elements = (scope || document).querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!elements.length) return;

    if (!revealObserver) {
      elements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    elements.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* ------------------------------------------------------------------------
     Start
     ------------------------------------------------------------------------ */

  function init() {
    initSettings();
    initWordmark();
    initHeader();
    initReveal();

    // From this point on, [data-reveal] elements animate in once visible.
    document.documentElement.classList.add("reveal-ready");
    observeReveals(document);

    initShowreel();
    initFeaturedWork();
    initWorkIndex();
    initProjectPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
