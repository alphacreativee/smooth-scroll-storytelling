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
  // data
  const timelineItems = [
    {
      id: "one",
      year: "2020",
      theme: "themeOne",
      tiles: [
        {
          type: "image",
          pos: "pos-top-left",
          w: "25vw",
          ratio: "16 / 9",
          src: "./assets/images/1.jpg",
          alt: "Image",
          depth: 10,
          z: 1,
        },
        {
          type: "text",
          pos: "pos-bottom-right",
          w: "500px",
          ratio: "16 / 9",
          heading: "Kiki's Delivery Service",
          copy: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Qui fuga aliquid iure necessitatibus maxime aliquam officia delectus praesentium vero totam ex earum provident sunt ipsa, quod sapiente veritatis laborum dicta! ",
          depth: 20,
          z: 4,
        },
        {
          type: "video",
          pos: "pos-top-right-10",
          w: "280px",
          ratio: "1 / 1",
          src: "./assets/images/video.mp4",
          poster: "./assets/images/1.jpg",
          alt: "Video",
          depth: 25,
          z: 1,
        },
        {
          type: "image",
          pos: "pos-bottom-left",
          w: "35vw",
          ratio: "16 / 9",
          src: "./assets/images/2.jpg",
          alt: "Image",
          depth: 25,
          z: -1,
        },
      ],
    },
    {
      id: "two",
      year: "2022",
      theme: "themeTwo",
      tiles: [
        {
          type: "image",
          pos: "pos-top-left-10",
          w: "20vw",
          ratio: "16 / 9",
          src: "./assets/images/4.jpg",
          alt: "Image",
          depth: 10,
          z: 1,
        },
        {
          type: "text",
          pos: "pos-bottom-left-10",
          w: "500px",
          ratio: "16 / 9",
          heading: "Kiki's Delivery Service",
          copy: "The story follows kiki, a young witch who moves to the port city of port city. The story follows kiki, a young witch who moves to the port city of port city. The story follows kiki, a young witch who moves to the port city of port city. The story follows kiki, a young witch who moves to the port city of port city.",
          depth: 20,
          z: 4,
        },
        {
          type: "video",
          pos: "pos-top-right",
          w: "280px",
          ratio: "16 / 9",
          src: "./assets/images/video.mp4",
          poster: "./assets/images/1.jpg",
          alt: "Video",
          depth: 25,
          z: 1,
        },
        {
          type: "image",
          pos: "pos-bottom-right",
          w: "35vw",
          ratio: "16 / 9",
          src: "./assets/images/7.jpg",
          alt: "Image",
          depth: 25,
          z: -1,
        },
      ],
    },
    {
      id: "three",
      year: "2024",
      theme: "themeThree",
      tiles: [
        {
          type: "image",
          pos: "pos-top-left",
          w: "35vw",
          ratio: "16 / 9",
          src: "./assets/images/8.jpg",
          alt: "Image",
          depth: 10,
          z: 1,
        },
        {
          type: "text",
          pos: "pos-bottom-center-lg",
          w: "500px",
          ratio: "16 / 9",
          heading: "Kiki's Delivery Service",
          copy: "The story follows kiki, a young witch who moves to the port city of port city. ",
          depth: 20,
          z: 4,
        },
        {
          type: "video",
          pos: "pos-bottom-left",
          w: "280px",
          ratio: "1 / 1",
          src: "./assets/images/video.mp4",
          poster: "./assets/images/1.jpg",
          alt: "Video",
          depth: 25,
          z: 1,
        },
        {
          type: "image",
          pos: "pos-top-right",
          w: "400px",
          ratio: "16 / 9",
          src: "./assets/images/2.jpg",
          alt: "Image",
          depth: 25,
          z: -1,
        },
      ],
    },
    {
      id: "four",
      year: "2025",
      theme: "themeFour",
      tiles: [
        {
          type: "image",
          pos: "pos-top-left",
          w: "25vw",
          ratio: "16 / 9",
          src: "./assets/images/11.jpg",
          alt: "Image",
          depth: 10,
          z: -1,
        },
        {
          type: "text",
          pos: "pos-bottom-center-lg-10",
          w: "500px",
          ratio: "16 / 9",
          heading: "Kiki's Delivery Service",
          copy: "The story follows kiki, a young witch who moves to the port city of port city. ",
          depth: 20,
          z: 4,
        },
        {
          type: "video",
          pos: "pos-bottom-left",
          w: "280px",
          ratio: "1 / 1",
          src: "./assets/images/video.mp4",
          poster: "./assets/images/1.jpg",
          alt: "Video",
          depth: 25,
          z: 1,
        },
        {
          type: "image",
          pos: "pos-top-right",
          w: "15vw",
          ratio: "16 / 9",
          src: "./assets/images/10.jpg",
          alt: "Image",
          depth: 25,
          z: 5,
        },
      ],
    },
  ];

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
    // Create the main tile container
    const tileEl = el("div", `tile ${tileData.pos || ""}`.trim());

    // Set CSS custom properties (for --w, --ratio, --z used in styles)
    tileEl.style.setProperty("--w", tileData.w ?? "30vw");
    tileEl.style.setProperty("--ratio", tileData.ratio ?? "16 / 9");
    tileEl.style.setProperty("--z", String(tileData.z ?? 1));

    // Store depth in dataset (useful for z-index sorting, stacking, etc.)
    tileEl.dataset.depth = String(tileData.depth ?? 0);

    // Inner box/wrapper element (commonly used for aspect-ratio control, overflow, etc.)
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
    // Tạo DocumentFragment để gom tất cả <li> trước khi append vào DOM (tối ưu hiệu suất)
    const listFragment = document.createDocumentFragment();

    // Duyệt qua từng item trong timelineItems
    for (const item of timelineItems) {
      // Tạo <li> cho mỗi panel (mỗi item là một entry trong timeline)
      const li = el("li");

      // Tạo panel chính (<article class="panel">)
      const panel = el("article", "panel");

      // Gán dataset để dễ query hoặc animate sau này
      panel.dataset.entryId = item.id;

      // Áp dụng theme/data style cho panel (giả sử hàm này đã được định nghĩa)
      applyThemeData(panel, item.theme);

      // Tạo container stage để chứa tất cả các tile
      const stage = el("div", "panel__stage");

      // Xây dựng và append từng tile vào stage
      for (const tileData of item.tiles) {
        const tileElement = buildTile(tileData);
        stage.appendChild(tileElement);
      }

      // Gắn stage vào panel
      panel.appendChild(stage);

      // Gắn panel vào <li>
      li.appendChild(panel);

      // Thêm <li> hoàn chỉnh vào fragment
      listFragment.appendChild(li);
    }

    // Cuối cùng append toàn bộ fragment vào DOM chỉ 1 lần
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
            markers: true,
          },
        },
      );
    });
  });
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function initYearSwap() {
  const themePresets = {
    themeOne: {
      bg: "#354152",
      fg: "#354152",
      muted: "#4f5563",
      year: "#ffece6",
      cardBg: "#ffffffcc",
      cardBorder: "transparent",
      yearLayerOpacity: 0.4,
    },
    themeTwo: {
      bg: "#e4e4e4",
      fg: "#432f23",
      muted: "#6d5546",
      year: "#64441c",
      cardBg: "#ffffffcc",
      cardBorder: "transparent",
      yearLayerOpacity: 0.43,
    },
    themeThree: {
      bg: "#79b0b4",
      fg: "#79b0b4",
      muted: "#ffffff",
      year: "#012d31",
      cardBg: "#12151ccc",
      cardBorder: "transparent",
      yearLayerOpacity: 0.33,
    },
    themeFour: {
      bg: "#edf8f4",
      fg: "#1d3535",
      muted: "#4b6868",
      year: "#1d3535",
      cardBg: "#ffffffcc",
      cardBorder: "transparent",
      yearLayerOpacity: 0.46,
    },
  };

  const panelEls = gsap.utils.toArray(".panel");
  const yearEls = gsap.utils.toArray('[data-timeline="year"]');
  if (!panelEls.length || !yearEls.length) return;
  const getPanelTheme = (panelEl) => {
    const themeName = panelEl.dataset.theme;
    if (themeName && themeName !== "custom") {
      return themePresets[themeName] || themePresets.light;
    }
    // custom theme
    const customTheme = {
      bg: panelEl.dataset.themeBg,
      fg: panelEl.dataset.themeFg,
      muted: panelEl.dataset.themeMuted,
      year: panelEl.dataset.themeYear,
      cardBg: panelEl.dataset.themeCardBg,
      cardBorder: panelEl.dataset.themeCardBorder,
      yearLayerOpacity: panelEl.dataset.themeYearLayerOpacity
        ? Number(panelEl.dataset.themeYearLayerOpacity)
        : undefined,
    };

    return {
      ...themePresets.light,
      ...Object.fromEntries(
        Object.entries(customTheme).filter(([, v]) => v != null),
      ),
    };
  };
  const setCssVars = (theme, { animate = true } = {}) => {
    const root = document.documentElement;
    const vars = {
      "--bg": theme.bg,
      "--fg": theme.fg,
      "--muted": theme.muted,
      "--year": theme.year,
      "--cardBg": theme.cardBg,
      "--cardBorder": theme.cardBorder,
      "--yearLayerOpacity": String(theme.yearLayerOpacity ?? 0.4),
    };
    if (!animate) {
      for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);

      return;
    }
    gsap.to(root, {
      duration: 0.45,
      ease: "power2.out",
      ...vars,
    });
  };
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

  // const setupThemeSwitch = () => {
  //   panelEls.forEach((panelEl) => {
  //     ScrollTrigger.create({
  //       trigger: panelEl,
  //       start: "top center",
  //       end: "bottom center",
  //       onEnter: () =>
  //         setCssVars(getPanelTheme(panelEl), {
  //           animate: true,
  //         }),
  //       onEnterBack: () =>
  //         setCssVars(getPanelTheme(panelEl), {
  //           animate: true,
  //         }),
  //       onLeave: () =>
  //         setCssVars(getPanelTheme(panelEl), {
  //           animate: true,
  //         }),
  //       onLeaveBack: () =>
  //         setCssVars(getPanelTheme(panelEl), {
  //           animate: true,
  //         }),
  //     });
  //   });
  // };
  initYearChars();
  setupYearSwap();
  // setupThemeSwitch();

  // setCssVars(getPanelTheme(panelEls[0]), {
  //   animate: false,
  // });
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTimeline();
  initRevealParallax();
  initYearSwap();
});
