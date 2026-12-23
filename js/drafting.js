/* Page behavior: ink/paper theme toggle, scroll reveals, and the
   "drawing itself" animations. Loaded last, after the cards are built. */
(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle (paper <-> inverted ink) ---------- */
  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-bs-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
    try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.setAttribute("aria-pressed", root.getAttribute("data-theme") === "dark" ? "true" : "false");
    btn.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  });

  /* ---------- Hero name: hand-lettered like a drafter ----------
     1. faint lettering guidelines are ruled across (cap line + baseline)
     2. each letter is outlined stroke by stroke, left to right
     3. the letters are inked in solid
     The real text stays in the <h1> for screen readers and search engines;
     the SVG is visual only. Without JS the plain heading shows instead. */
  const nameH1 = document.querySelector(".hero-name[data-lines]");
  if (nameH1) {
    const NS = "http://www.w3.org/2000/svg";
    const FS = 100;            // font size in SVG units
    const LINE = 112;          // line spacing
    const CAP = FS * 0.7;      // approx. cap height of Arvo
    const lines = nameH1.getAttribute("data-lines").split("|");

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "name-svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", "0 0 640 " + (LINE * lines.length));

    const guides = document.createElementNS(NS, "g");
    svg.appendChild(guides);

    let n = 0;
    const baselines = [];
    lines.forEach(function (text, row) {
      const y = CAP + 12 + row * LINE;
      baselines.push(y);
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", "0");
      t.setAttribute("y", String(y));
      t.setAttribute("class", "name-line");
      text.toUpperCase().split("").forEach(function (ch) {
        const s = document.createElementNS(NS, "tspan");
        s.setAttribute("class", "ltr");
        s.style.setProperty("--i", n++);
        s.textContent = ch;
        t.appendChild(s);
      });
      svg.appendChild(t);
    });

    if (!reduceMotion) svg.classList.add("pending"); // blank until the animation starts
    nameH1.appendChild(svg);
    nameH1.classList.add("is-lettered");

    // Fit the viewBox to the real text once the font has loaded,
    // and rule the guidelines across each line.
    function fit() {
      let box;
      try { box = svg.getBBox(); } catch (e) { return; }
      if (!box.width) return;
      const pad = 6;
      const x0 = box.x - pad, x1 = box.x + box.width + pad;
      const vb = [x0, box.y - pad, x1 - x0, box.height + pad * 2].map(function (v) { return Math.round(v); }).join(" ");
      if (vb === svg.getAttribute("viewBox") && guides.firstChild) return; // nothing changed
      svg.setAttribute("viewBox", vb);
      while (guides.firstChild) guides.removeChild(guides.firstChild);
      let g = 0;
      baselines.forEach(function (y) {
        [y - CAP, y].forEach(function (gy) {
          const l = document.createElementNS(NS, "line");
          l.setAttribute("x1", x0); l.setAttribute("x2", x1);
          l.setAttribute("y1", gy); l.setAttribute("y2", gy);
          l.setAttribute("pathLength", "1");
          l.setAttribute("class", "name-guide");
          l.style.setProperty("--g", g++);
          guides.appendChild(l);
        });
      });
    }
    // Refit whenever fonts finish loading (Arvo may arrive after a fallback)
    fit();
    if (document.fonts) {
      if (document.fonts.ready) document.fonts.ready.then(fit);
      if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", fit);
    }
    window.addEventListener("load", fit);

    if (!reduceMotion) {
      const start = function () {
        svg.classList.remove("draw", "pending");
        void svg.getBoundingClientRect(); // restart CSS animations
        svg.classList.add("draw");
      };
      // Wait for the font so the outlines are drawn in Arvo, but never longer
      // than 1.2s: on a slow connection, start anyway (fit() re-runs when
      // the font arrives).
      let started = false;
      const startOnce = function () { if (!started) { started = true; start(); } };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(startOnce);
      setTimeout(startOnce, 1200);
      nameH1.addEventListener("click", start);
    }
  }

  /* ---------- Scroll reveals: cards fade in, sketches ink themselves ---------- */
  // A plain scroll check (instead of IntersectionObserver) so content can
  // never get stuck invisible: anything at or above the viewport is shown.
  let pending = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  // Animation files (img/video with data-src) only get their source when
  // the card is revealed, so the animation plays while it's on screen.
  // A unique ?play= value makes the browser restart an SVG's animation
  // instead of reusing one that already finished.
  let plays = 0;
  function playMedia(m) {
    const src = m.getAttribute("data-src");
    if (!src) return;
    const url = src + (src.indexOf("?") < 0 ? "?" : "&") + "play=" + (++plays);
    if (m.tagName === "VIDEO") {
      if (!m.src) m.src = src;
      m.currentTime = 0;
      const p = m.play(); if (p && p.catch) p.catch(function () {});
    } else {
      m.src = url;
    }
  }
  window.SITE = window.SITE || {};
  window.SITE.replayMedia = function (card) {
    if (!reduceMotion) card.querySelectorAll("[data-src]").forEach(playMedia);
  };
  function show(node) {
    node.classList.add("is-in");
    node.querySelectorAll("[data-src]").forEach(playMedia);
  }
  if (reduceMotion) {
    pending.forEach(show);
    return;
  }
  let ticking = false;
  function check() {
    ticking = false;
    const limit = window.innerHeight * 0.92;
    pending = pending.filter(function (node) {
      if (node.getBoundingClientRect().top < limit) { show(node); return false; }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(check); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("load", check);
  check();
})();
