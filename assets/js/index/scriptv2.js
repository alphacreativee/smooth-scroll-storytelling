function initTimeline() {
  const lenis = new Lenis({
    smooth: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  const timelineRoot = document.querySelector("[data-app=timeline]");
  if (!timelineRoot) return;

  const panelsList = timelineRoot.querySelector("[data-panels]");
  const yearsRail = timelineRoot.querySelector(
    '[data-timeline="years-wrapper"]',
  );
  if (!yearsRail || !panelsList) return;

  // ===== PARSE DATA TỪ HTML =====
  const parseTimelineItems = () => {
    const items = [];
    const itemElements = panelsList.querySelectorAll("[data-timeline-item]");

    itemElements.forEach((itemEl) => {
      const item = {
        id: itemEl.dataset.id || "",
        year: itemEl.dataset.year || "",
        theme: itemEl.dataset.theme || "",
        tiles: [],
      };

      // Parse tiles
      const tileElements = itemEl.querySelectorAll("[data-tile]");
      tileElements.forEach((tileEl) => {
        const tile = {
          type: tileEl.dataset.type || "image",
          pos: tileEl.dataset.pos || "",
          w: tileEl.dataset.w || "30vw",
          ratio: tileEl.dataset.ratio || "16 / 9",
          depth: Number(tileEl.dataset.depth || 0),
          z: Number(tileEl.dataset.z || 1),
        };

        // Thêm properties tùy theo type
        if (tile.type === "image" || tile.type === "video") {
          tile.src = tileEl.dataset.src || "";
          tile.alt = tileEl.dataset.alt || "";
        }

        if (tile.type === "video") {
          tile.poster = tileEl.dataset.poster || "";
        }

        if (tile.type === "text") {
          tile.heading = tileEl.dataset.heading || "";
          tile.copy = tileEl.dataset.copy || "";
        }

        item.tiles.push(tile);
      });

      items.push(item);
    });

    return items;
  };

  const timelineItems = parseTimelineItems();

  // Clear existing content in panels (vì đã có data-timeline-item trong HTML)
  panelsList.innerHTML = "";

  // ... Phần còn lại giữ nguyên
  const fallbackSvgDataUri = (label = "Missing") => {
    const svg = `
<svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="900" 
  height="700"
  viewBox="0 0 900 700"
>
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop stop-color="#e8e8e8" offset="0%" />
      <stop stop-color="#cfcfcf" offset="100%" />
    </linearGradient>
  </defs>

  <rect width="100%" height="100%" fill="url(#g)" />

  <text
    x="50%"
    y="50%"
    dominant-baseline="middle"
    text-anchor="middle"
    font-family="system-ui, sans-serif"
    font-size="34"
    fill="#666"
  >
    ${label}
  </text>
</svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };

  const el = (tag, className) => {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    return node;
  };

  const applyThemeData = (panelEl, theme) => {
    if (!theme) return;
    if (typeof theme === "string") {
      panelEl.dataset.theme = theme;
      return;
    }
    panelEl.dataset.theme = "custom";
    const map = {
      bg: "themeBg",
      fg: "themeFg",
      muted: "themeMuted",
      year: "themeYear",
      cardBg: "themeCardBg",
      cardBorder: "themeCardBorder",
      yearLayerOpacity: "themeYearLayerOpacity",
    };
    for (const [key, dataKey] of Object.entries(map)) {
      const val = theme[key];
      if (val === null) continue;
      panelEl.dataset[dataKey] = String(val);
    }
  };

  const buildTile = (tileData = {}) => {
    const tileEl = el("div", `tile ${tileData.pos || ""}`.trim());

    tileEl.style.setProperty("--w", tileData.w ?? "30vw");
    tileEl.style.setProperty("--ratio", tileData.ratio ?? "16 / 9");
    tileEl.style.setProperty("--z", String(tileData.z ?? 1));
    tileEl.dataset.depth = String(tileData.depth ?? 0);

    const boxEl = el("div", "tile__box");

    switch (tileData.type) {
      case "text": {
        boxEl.classList.add("text-only__box");
        const textEl = el("div", "tile__text");
        textEl.dataset.reveal = "text";
        const h = el("h3");
        h.textContent = tileData.heading || "";
        const p = el("p");
        p.textContent = tileData.copy || "";

        textEl.appendChild(h);
        textEl.appendChild(p);
        boxEl.appendChild(textEl);
        break;
      }
      case "image": {
        const img = el("img", "tile__media");
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = tileData.alt || "";
        img.src = tileData.src;
        img.dataset.reveal = "media";

        img.onerror = () => {
          img.onerror = null;
          img.src = fallbackSvgDataUri(tileData.alt || "Image");
        };

        boxEl.appendChild(img);
        break;
      }
      case "video": {
        const video = el("video", "tile__media");
        video.muted = true;
        video.loop = true;
        video.setAttribute("muted", "");
        video.playsInline = true;
        video.autoplay = true;
        video.preload = "metadata";

        if (tileData.poster) video.poster = tileData.poster;
        video.dataset.reveal = "video";

        const source = el("source");
        source.src = tileData.src;
        source.type = tileData.src?.endsWith(".webm")
          ? "video/webm"
          : "video/mp4";
        video.appendChild(source);
        boxEl.appendChild(video);
        break;
      }
    }
    tileEl.appendChild(boxEl);
    return tileEl;
  };

  const mountPanels = () => {
    const listFragment = document.createDocumentFragment();

    for (const item of timelineItems) {
      const li = el("li");
      const panel = el("article", "panel");
      panel.dataset.entryId = item.id;
      applyThemeData(panel, item.theme);

      const stage = el("div", "panel__stage");

      for (const tileData of item.tiles) {
        const tileElement = buildTile(tileData);
        stage.appendChild(tileElement);
      }

      panel.appendChild(stage);
      li.appendChild(panel);
      listFragment.appendChild(li);
    }

    panelsList.appendChild(listFragment);
  };

  const mountYears = () => {
    const yearsFragment = document.createDocumentFragment();
    for (const item of timelineItems) {
      const yearEl = el("div", "year");
      yearEl.dataset.timeline = "year";
      for (const ch of String(item.year)) {
        const span = el("span", "char");
        span.textContent = ch;
        yearEl.appendChild(span);
      }
      yearsFragment.appendChild(yearEl);
    }
    yearsRail.appendChild(yearsFragment);
  };

  mountPanels();
  mountYears();
}

// Giữ nguyên các hàm initRevealParallax() và initYearSwap()...
function initRevealParallax() {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const showInstant = (node) => {
    node.style.opacity = 1;
    node.style.transform = "none";
  };
  const animateReveal = (node, { kind, triggerStart, duration }) => {
    if (reduceMotion) return showInstant(node);
    const tileTrigger = node.closest(".tile") || node;
    if (kind === "media") {
      gsap.fromTo(
        node,
        {
          opacity: 0,
          scale: 1.1,
        },
        {
          opacity: 1,
          scale: 1,
          duration,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileTrigger,
            start: triggerStart,
            once: true,
          },
        },
      );
      return;
    }
    // kinde = text
    gsap.to(node, {
      opacity: 1,
      y: 0,
      duration,
      ease: "power2.out",
      scrollTrigger: {
        trigger: tileTrigger,
        start: triggerStart,
        once: true,
      },
    });
  };
  const whenImgReady = (img, cb) => {
    if (img.complete && img.naturalWidth > 0) cb();
    else img.addEventListener("load", cb, { once: true });
  };
  // images
  document.querySelectorAll('[data-reveal="media"]').forEach((img) => {
    whenImgReady(img, () => {
      animateReveal(img, {
        kind: "media",
        triggerStart: "top 60%",
        duration: 0.8,
      });
    });
  });
  // text
  document.querySelectorAll('[data-reveal="text"]').forEach((textBlock) => {
    if (!reduceMotion) gsap.set(textBlock, { y: 24, opacity: 0 });
    animateReveal(textBlock, {
      kind: "text",
      triggerStart: "top 60%",
      duration: 0.7,
    });
  });
  // video
  document.querySelectorAll('[data-reveal="video"]').forEach((videoEl) => {
    const tileTrigger = videoEl.closest(".tile") || videoEl;
    const initVideo = () => {
      animateReveal(videoEl, {
        kind: "media",
        triggerStart: "top 60%",
        duration: 0.8,
      });
      ScrollTrigger.create({
        trigger: tileTrigger,
        start: "top center",
        end: "bottom top",

        onEnter: () => videoEl.play().catch(() => {}),
        onEnterBack: () => videoEl.play().catch(() => {}),
        onLeave: () => videoEl.pause(),
        onLeaveBack: () => videoEl.pause(),
      });
    };
    if (videoEl.readyState >= 1) {
      console.log("Video metadata ready, initializing...");
      initVideo();
    } else {
      console.log("Waiting for video metadata...");
      videoEl.addEventListener(
        "loadedmetadata",
        () => {
          console.log("Video metadata loaded");
          initVideo();
        },
        { once: true },
      );
    }
  });
  // tile parallax
  gsap.utils.toArray(".panel").forEach((panelEl) => {
    panelEl.querySelectorAll(".tile").forEach((tileEl) => {
      const parallaxDepth = Number(tileEl.dataset.depth || 18);
      gsap.fromTo(
        tileEl,
        {
          y: -parallaxDepth,
        },
        {
          y: parallaxDepth * 5,
          ease: "none",
          scrollTrigger: {
            trigger: panelEl,
            start: "top center",
            end: "bottom center",
            scrub: true,
            // markers: true,
          },
        },
      );
    });
  });
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function initYearSwap() {
  const panelEls = gsap.utils.toArray(".panel");
  const yearEls = gsap.utils.toArray('[data-timeline="year"]');
  if (!panelEls.length || !yearEls.length) return;
  const initYearChars = () => {
    yearEls.forEach((yearEl, i) => {
      const chars = yearEl.querySelectorAll(".char");
      gsap.set(chars, {
        yPercent: i === 0 ? 0 : 100,
        opacity: i === 0 ? 1 : 0,
      });
    });
  };
  const setupYearSwap = () => {
    panelEls.forEach((panelEl, i) => {
      if (i === 0) return;
      const prevYearEl = yearEls[i - 1];
      const nextYearEl = yearEls[i];
      if (!prevYearEl || !nextYearEl) return;
      const prevChars = prevYearEl.querySelectorAll(".char");
      const nextChars = nextYearEl.querySelectorAll(".char");
      gsap
        .timeline({
          scrollTrigger: {
            trigger: panelEl,
            start: "top bottom",
            end: "center center",
            scrub: 1,
          },
        })
        .to(
          prevChars,
          {
            yPercent: -100,
            opacity: 0,
            duration: 4,
            stagger: 1,
            ease: "cubic-bezier(0.23,1,0.32,1)",
          },
          0,
        )
        .to(
          nextChars,
          {
            yPercent: 0,
            opacity: 1,
            duration: 4,
            stagger: 1,
            ease: "cubic-bezier(0.23,1,0.32,1)",
          },
          0,
        );
    });
  };
  initYearChars();
  setupYearSwap();

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}
document.addEventListener("DOMContentLoaded", () => {
  initTimeline();
  initRevealParallax();
  initYearSwap();
});
