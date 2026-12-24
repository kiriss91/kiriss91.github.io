/**
 * KIRISS — main.js
 * ---------------------------------------------------------------------------
 * Vanilla JavaScript only. Handles:
 *  - contact email, availability and showreel settings from config.js
 *  - featured projects (home) and the sectioned work index
 *  - Lottie previews, copy-ready embed code and copy buttons
 *  - individual project pages at work/project.html?slug=...
 *  - click-to-load Vimeo / YouTube embeds and self-hosted video files
 *  - the wordmark hover, sticky header and subtle scroll reveals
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

  function lottieArt() {
    return (
      '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="#1b1a17" stroke-opacity=".12" stroke-width="1.5"><line x1="0" y1="250" x2="800" y2="250"/><line x1="400" y1="0" x2="400" y2="500"/></g>' +
      '<circle cx="400" cy="250" r="156" fill="none" stroke="#1b1a17" stroke-opacity=".32" stroke-width="2" stroke-dasharray="3 11" stroke-linecap="round"/>' +
      '<circle cx="400" cy="250" r="98" fill="none" stroke="#2451f5" stroke-opacity=".6" stroke-width="2.5"/>' +
      '<circle cx="400" cy="250" r="66" fill="#1b1a17"/>' +
      '<path d="M391 232.5 420 250l-29 17.5v-35Z" fill="#f5f3ee"/>' +
      '<circle cx="510" cy="140" r="18" fill="#2451f5"/>' +
      '<circle cx="290" cy="360" r="11" fill="#1b1a17"/>' +
      '<circle cx="302" cy="250" r="8" fill="#6c675f"/>' +
      "</svg>"
    );
  }

  function artFor(categoryId) {
    switch (categoryId) {
      case "explainer":
        return explainerArt();
      case "lottie":
        return lottieArt();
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
     Wordmark: on hover STVAN and OBERT slide in around the existing letters
     K + I + R + ISS becomes K ISTVAN ROBERT ISS
     ------------------------------------------------------------------------ */

  var wordmarkLinks = [];

  function buildWordmark(link) {
    if (link.classList.contains("is-enhanced")) return;

    var html = "";
    var enterIndex = 0;

    function plainLetter(letter, classes) {
      html +=
        '<span class="wm-char' +
        (classes ? " " + classes : "") +
        '"><span class="wm-char__in">' +
        letter +
        "</span></span>";
    }

    function enterLetter(letter) {
      html +=
        '<span class="wm-char wm-char--enter wm-char--accent" style="--i:' +
        enterIndex +
        '"><span class="wm-char__in">' +
        letter +
        "</span></span>";
      enterIndex++;
    }

    function enterGap() {
      html +=
        '<span class="wm-gap wm-gap--enter" style="--i:' + enterIndex + '" aria-hidden="true"></span>';
      enterIndex++;
    }

    // K [space] I STVAN [space] R OBERT [space] I S S
    plainLetter("K", "wm-char--shell");
    enterGap();
    plainLetter("I", "wm-char--accent");
    "STVAN".split("").forEach(enterLetter);
    enterGap();
    plainLetter("R", "wm-char--accent");
    "OBERT".split("").forEach(enterLetter);
    enterGap();
    plainLetter("I", "wm-char--shell");
    plainLetter("S", "wm-char--shell");
    plainLetter("S", "wm-char--shell");

    link.innerHTML = html;
    link.classList.add("is-enhanced");
  }

  function measureWordmarks() {
    wordmarkLinks.forEach(function (link) {
      var fontSize = parseFloat(window.getComputedStyle(link).fontSize) || 15;
      link.querySelectorAll(".wm-char--enter").forEach(function (tile) {
        var inner = tile.querySelector(".wm-char__in");
        if (!inner) return;
        var width = inner.getBoundingClientRect().width / fontSize;
        tile.style.setProperty("--wm-w", width.toFixed(3) + "em");
      });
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

    // Self-hosted video file (uploaded to assets/videos/ by default).
    if (provider === "file" || (!provider && video.src)) {
      var rawSrc = String(video.src || video.id || "").trim();
      if (!rawSrc) return null;
      return {
        provider: "file",
        src: assetUrl(rawSrc),
        poster: video.poster || "",
        embed: "",
        label: "Video",
      };
    }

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

  function playVideo(container, video, title, poster) {
    container.innerHTML = "";
    container.classList.add("is-playing");

    if (video.provider === "file") {
      var videoEl = document.createElement("video");
      videoEl.className = "media-video";
      videoEl.controls = true;
      videoEl.playsInline = true;
      videoEl.autoplay = true;
      videoEl.preload = "metadata";
      var posterUrl = assetUrl(poster || video.poster || "");
      if (posterUrl) videoEl.poster = posterUrl;
      var source = document.createElement("source");
      source.src = video.src;
      var extMatch = video.src.split("?")[0].match(/\.([a-z0-9]+)$/i);
      if (extMatch) {
        var ext = extMatch[1].toLowerCase();
        if (ext === "webm") source.type = "video/webm";
        else if (ext === "ogv" || ext === "ogg") source.type = "video/ogg";
        else if (ext === "mov" || ext === "mp4" || ext === "m4v") source.type = "video/mp4";
      }
      videoEl.appendChild(source);
      container.appendChild(videoEl);
      var playAttempt = videoEl.play();
      if (playAttempt && playAttempt.catch) {
        playAttempt.catch(function () {
          /* autoplay blocked: the native controls are still available */
        });
      }
      return;
    }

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
      playVideo(container, options.video, options.title || "Video", options.poster);
    });
  }

  /* ------------------------------------------------------------------------
     Lottie previews, embed code and copy buttons
     ------------------------------------------------------------------------ */

  function lottieFile(project) {
    return project && project.lottie && project.lottie.file ? String(project.lottie.file).trim() : "";
  }

  function lottieIsLoop(project) {
    return !(project && project.lottie && project.lottie.loop === false);
  }

  function lottieEmbedId(project) {
    var raw = String((project && project.slug) || "animation").toLowerCase();
    var id = raw.replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").replace(/^lottie-/, "");
    return "lottie-" + (id || "animation");
  }

  function absoluteAssetUrl(path) {
    var resolved = assetUrl(path);
    try {
      return new URL(resolved, window.location.href).href;
    } catch (error) {
      return resolved;
    }
  }

  function lottieSnippet(project) {
    var file = absoluteAssetUrl(lottieFile(project));
    var lib = absoluteAssetUrl("assets/js/vendor/lottie_svg.min.js");
    var id = lottieEmbedId(project);
    var loop = lottieIsLoop(project);
    return [
      '<div id="' + id + '" style="width: 100%; max-width: 520px"></div>',
      '<script src="' + lib + '"><' + "/script>",
      "<script>",
      "  lottie.loadAnimation({",
      '    container: document.getElementById("' + id + '"),',
      '    renderer: "svg",',
      "    loop: " + (loop ? "true" : "false") + ",",
      "    autoplay: true,",
      '    path: "' + file + '"',
      "  });",
      "<" + "/script>",
    ].join("\n");
  }

  function codeBlock(snippet, label) {
    return (
      '<div class="code-block">' +
      '<div class="code-block__bar">' +
      '<span class="code-block__label">' +
      esc(label || "Embed code") +
      "</span>" +
      '<button class="copy-btn" type="button" data-copy-code>Copy code</button>' +
      "</div>" +
      '<pre class="code-block__pre" tabindex="0"><code>' +
      esc(snippet) +
      "</code></pre>" +
      "</div>"
    );
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "0";
      area.style.left = "0";
      area.style.width = "1px";
      area.style.height = "1px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.focus();
      area.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error("Copy failed"));
    });
  }

  function bindCopyButtons(scope) {
    (scope || document)
      .querySelectorAll("[data-copy-code]:not([data-copy-bound])")
      .forEach(function (button) {
        button.setAttribute("data-copy-bound", "true");
        button.addEventListener("click", function () {
          var block = button.closest(".code-block");
          var code = block ? block.querySelector("code") : null;
          if (!code) return;
          if (!button.getAttribute("data-label")) {
            button.setAttribute("data-label", button.textContent);
          }
          var original = button.getAttribute("data-label");
          copyText(code.textContent || "")
            .then(function () {
              button.textContent = "Copied";
              button.classList.add("is-copied");
            })
            .catch(function () {
              button.textContent = "Select & copy";
              button.classList.add("is-copy-error");
            })
            .then(function () {
              window.clearTimeout(button._copyTimer);
              button._copyTimer = window.setTimeout(function () {
                button.textContent = original;
                button.classList.remove("is-copied", "is-copy-error");
              }, 2200);
            });
        });
      });
  }

  function showLottieFallback(node, file) {
    node.classList.add("is-fallback");
    node.innerHTML =
      '<span class="lottie-fallback">Preview unavailable right now. ' +
      (file
        ? '<a href="' + esc(assetUrl(file)) + '">Open the animation file</a>.'
        : "") +
      "</span>";
  }

  function initLottiePlayers(scope) {
    var nodes = (scope || document).querySelectorAll("[data-lottie]:not([data-lottie-ready])");
    if (!nodes.length) return;

    var reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    nodes.forEach(function (node) {
      node.setAttribute("data-lottie-ready", "true");
      var file = node.getAttribute("data-lottie") || "";
      var loop = node.getAttribute("data-lottie-loop") !== "false";
      if (!file) return;

      function mount() {
        if (!window.lottie || typeof window.lottie.loadAnimation !== "function") {
          showLottieFallback(node, file);
          return;
        }
        var animation;
        try {
          animation = window.lottie.loadAnimation({
            container: node,
            renderer: "svg",
            loop: loop,
            autoplay: !reduceMotion,
            path: assetUrl(file),
            rendererSettings: {
              preserveAspectRatio: "xMidYMid meet",
              progressiveLoad: true,
            },
          });
        } catch (error) {
          showLottieFallback(node, file);
          return;
        }
        if (reduceMotion) {
          animation.addEventListener("DOMLoaded", function () {
            try {
              animation.goToAndStop(0, true);
            } catch (error) {
              /* ignore */
            }
          });
        }
        animation.addEventListener("data_failed", function () {
          showLottieFallback(node, file);
        });
      }

      if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(
          function (entries, instance) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              instance.disconnect();
              mount();
            });
          },
          { rootMargin: "180px 0px" }
        );
        observer.observe(node);
      } else {
        mount();
      }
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

  function categoryAnchor(category) {
    return String(category.anchor || category.id || "work")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-");
  }

  function projectsInCategory(categoryId) {
    return projects.filter(function (project) {
      return project.category === categoryId;
    });
  }

  function roleTag(project) {
    if (!project.role) return "";
    return (
      '<span class="role-tag">' +
      '<span class="role-tag__label">Role</span>' +
      '<span class="role-tag__value">' +
      esc(project.role) +
      "</span></span>"
    );
  }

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
      roleTag(project) +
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

  function lottieShowcase(project, index) {
    var file = lottieFile(project);
    var label = (project.lottie && project.lottie.label) || project.title || "Lottie animation";
    var loop = lottieIsLoop(project);
    var badge = project.placeholder ? '<span class="badge">Placeholder</span>' : "";
    var fileName = file ? file.split("/").pop() : "";
    var preview = file
      ? '<div class="lottie-preview art--lottie">' +
        '<div class="lottie-preview__player" data-lottie="' +
        esc(file) +
        '" data-lottie-loop="' +
        (loop ? "true" : "false") +
        '" role="img" aria-label="Live Lottie preview: ' +
        esc(label) +
        '"></div>' +
        badge +
        '<span class="lottie-preview__file">' +
        esc(fileName) +
        "</span>" +
        "</div>"
      : '<div class="lottie-preview art--lottie">' +
        badge +
        '<span class="lottie-fallback">Lottie file to be added.</span>' +
        "</div>";
    var snippet = file ? lottieSnippet(project) : "";

    return (
      '<article class="lottie-item" data-reveal style="--reveal-delay:' +
      Math.min(index, 5) * 60 +
      'ms">' +
      preview +
      '<div class="lottie-item__info">' +
      '<p class="lottie-item__kicker">Live preview + embed code</p>' +
      '<h3 class="lottie-item__title">' +
      esc(project.title || "Untitled project") +
      "</h3>" +
      '<p class="lottie-item__summary">' +
      esc(project.summary || "") +
      "</p>" +
      (project.role
        ? '<p class="lottie-item__role"><span>Role</span> ' + esc(project.role) + "</p>"
        : "") +
      (snippet ? codeBlock(snippet, "HTML embed — copy & paste") : "") +
      '<div class="lottie-item__actions">' +
      '<a class="link-arrow" href="' +
      esc(projectUrl(project.slug)) +
      '">Project page ' +
      ICONS.arrowRight +
      "</a>" +
      (file
        ? '<a class="lottie-item__download" href="' +
          esc(assetUrl(file)) +
          '" download>Download JSON</a>'
        : "") +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function initWorkIndex() {
    var sectionsEl = document.querySelector("[data-work-sections]");
    if (!sectionsEl) return;

    var navEl = document.querySelector("[data-work-nav]");

    if (navEl) {
      navEl.innerHTML = categories
        .map(function (category, index) {
          var count = projectsInCategory(category.id).length;
          return (
            '<a class="work-nav__link" href="#' +
            esc(categoryAnchor(category)) +
            '">' +
            '<span class="work-nav__num">' +
            pad2(index + 1) +
            "</span>" +
            '<span class="work-nav__name">' +
            esc(category.label) +
            "</span>" +
            '<span class="work-nav__count">' +
            pad2(count) +
            "</span>" +
            "</a>"
          );
        })
        .join("");
    }

    if (!categories.length) {
      sectionsEl.innerHTML = '<p class="noscript-note">Work is being updated. Check back soon.</p>';
      return;
    }

    sectionsEl.innerHTML = categories
      .map(function (category, categoryIndex) {
        var anchor = categoryAnchor(category);
        var headingId = "area-" + anchor;
        var list = projectsInCategory(category.id);
        var tags = Array.isArray(category.tags) ? category.tags : [];
        var body;

        if (category.id === "lottie") {
          body = list.length
            ? '<div class="lottie-list">' +
              list
                .map(function (project, index) {
                  return lottieShowcase(project, index);
                })
                .join("") +
              "</div>"
            : '<p class="noscript-note">New Lottie animations are coming soon.</p>';
        } else {
          body = list.length
            ? '<div class="work-grid">' +
              list
                .map(function (project, index) {
                  return projectCard(project, index);
                })
                .join("") +
              "</div>"
            : '<p class="noscript-note">New work in this area is coming soon.</p>';
        }

        return (
          '<section class="work-area" id="' +
          esc(anchor) +
          '" aria-labelledby="' +
          esc(headingId) +
          '">' +
          '<header class="work-area__head" data-reveal>' +
          '<div class="work-area__top">' +
          '<p class="eyebrow"><span class="eyebrow__num">' +
          pad2(categoryIndex + 1) +
          "</span> " +
          esc(category.label) +
          "</p>" +
          (category.audience
            ? '<p class="eyebrow eyebrow--muted work-area__audience">' +
              esc(category.audience) +
              "</p>"
            : "") +
          "</div>" +
          '<div class="work-area__intro">' +
          '<h2 class="work-area__title" id="' +
          esc(headingId) +
          '">' +
          esc(category.title || category.label) +
          (category.titleEm ? " <em>" + esc(category.titleEm) + "</em>" : "") +
          "</h2>" +
          '<div class="work-area__aside">' +
          '<p class="work-area__desc">' +
          esc(category.description || "") +
          "</p>" +
          (tags.length
            ? '<ul class="tag-list" aria-label="Typical projects">' +
              tags
                .map(function (tag) {
                  return "<li>" + esc(tag) + "</li>";
                })
                .join("") +
              "</ul>"
            : "") +
          "</div>" +
          "</div>" +
          "</header>" +
          body +
          "</section>"
        );
      })
      .join("");

    bindImageFallbacks(sectionsEl);
    observeReveals(sectionsEl);
    bindCopyButtons(sectionsEl);
    initLottiePlayers(sectionsEl);

    // Links from the home page (work/index.html#lottie, etc.) point at sections
    // that are rendered by JavaScript, so scroll to them once they exist.
    if (window.location.hash) {
      var targetId = window.location.hash.slice(1);
      try {
        targetId = decodeURIComponent(targetId);
      } catch (error) {
        /* keep raw hash */
      }
      var targetSection = document.getElementById(targetId);
      if (targetSection) {
        window.requestAnimationFrame(function () {
          try {
            targetSection.scrollIntoView({ behavior: "instant", block: "start" });
          } catch (error) {
            targetSection.scrollIntoView();
          }
        });
      }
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
    var lottiePath = lottieFile(project);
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
    var role = project.role || "—";
    var lottieCodeMarkup = "";
    if (lottiePath) {
      lottieCodeMarkup =
        '<div class="project-embed">' +
        '<h2 class="label">Embed code</h2>' +
        codeBlock(lottieSnippet(project), "HTML embed — copy & paste") +
        "</div>";
    }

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
      lottieCodeMarkup +
      "</div>" +
      '<aside class="project-content__meta" aria-label="Project details">' +
      '<dl class="meta-list">' +
      "<div><dt>Category</dt><dd>" +
      esc(category.label) +
      "</dd></div>" +
      "<div><dt>Role</dt><dd>" +
      esc(role) +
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
    } else if (lottiePath) {
      stage.innerHTML =
        '<div class="project-stage__lottie" data-lottie="' +
        esc(lottiePath) +
        '" data-lottie-loop="' +
        (lottieIsLoop(project) ? "true" : "false") +
        '" role="img" aria-label="Lottie animation: ' +
        esc((project.lottie && project.lottie.label) || title) +
        '"></div>' +
        stageBadge +
        (isPlaceholder ? '<span class="project-stage__note">Live Lottie preview</span>' : "");
      initLottiePlayers(stage);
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

    bindCopyButtons(root);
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
