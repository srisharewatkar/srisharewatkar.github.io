/* Builds the Project sheets from the files in data/projects/, sorted by
   date (newest first), with a tag filter. You shouldn't need to edit this
   file to change content. */
(function () {
  const list = document.getElementById("pj-list");
  const bar = document.getElementById("pj-filters");
  const SITE = window.SITE;
  if (!list || !SITE) return;

  SITE.showErrors("projects", bar || list);

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* Figure for each card, in priority order:
       animation  an animated SVG / GIF / WebP / MP4 / WebM file (animations/...)
       image      a photo or render (shown in black & white)
       otherwise  animations/_placeholder.svg
     Animation files get their source only when the card scrolls into view
     (see drafting.js), so they start playing when someone can see them. */
  const PLACEHOLDER = "animations/_placeholder.svg";
  function figure(p, n) {
    const fig = el("figure", "pj-fig");
    const anim = p.animation || (p.image ? null : PLACEHOLDER);
    if (anim) {
      let media;
      if (/.(mp4|webm)$/i.test(anim)) {
        media = el("video", "pj-anim");
        media.muted = true; media.loop = true; media.playsInline = true;
        media.setAttribute("muted", ""); media.setAttribute("playsinline", "");
      } else {
        media = el("img", "pj-anim");
        media.alt = "";
      }
      media.setAttribute("data-src", anim);
      media.setAttribute("aria-hidden", "true");
      fig.appendChild(media);
    } else {
      const img = el("img", "pj-photo");
      img.src = p.image;
      img.alt = p.title;
      img.loading = "lazy";
      fig.appendChild(img);
    }
    fig.appendChild(el("figcaption", "pj-figno", "FIG. " + n));
    return fig;
  }

  function yearRange(p) {
    const a = SITE.year(p.start), b = SITE.year(p.end);
    if (b === "Present") return a + "–Present";
    return a === b ? a : a + "–" + b.slice(2);
  }

  /* ---------- Build cards, newest first ---------- */
  const chrono = SITE.projects.slice().sort(SITE.byDateDesc).reverse();
  const items = chrono.slice().reverse();
  const cards = [];

  items.forEach(function (p) {
    const n = chrono.indexOf(p) + 1; // PRJ numbers stay stable as you add newer work
    const tags = Array.isArray(p.tags) ? p.tags : [];
    const card = el("article", "pj-card reveal");
    card.dataset.tags = JSON.stringify(tags);

    card.appendChild(figure(p, n));

    const body = el("div", "pj-body");
    body.appendChild(el("p", "pj-meta", "PRJ-" + String(n).padStart(3, "0") + "  ·  " + p.context + "  ·  " + yearRange(p)));
    const h3 = el("h3", "pj-title");
    const page = el("a", "pj-open", p.title); // stretched in CSS to cover the whole card
    page.href = "project.html?p=" + encodeURIComponent(p.slug);
    h3.appendChild(page);
    body.appendChild(h3);

    if (tags.length) {
      const cats = el("div", "pj-cats");
      tags.forEach(function (t) {
        const b = el("button", "pj-cat", t);
        b.type = "button";
        b.title = "Show only " + t + " projects";
        b.addEventListener("click", function () { applyFilter(t, true); });
        cats.appendChild(b);
      });
      body.appendChild(cats);
    }

    body.appendChild(el("p", "pj-summary", p.summary));

    if (Array.isArray(p.specs) && p.specs.length) {
      const table = el("table", "pj-spec");
      const tb = el("tbody");
      p.specs.forEach(function (row) {
        const tr = el("tr");
        tr.appendChild(el("th", null, row[0]));
        tr.appendChild(el("td", null, row[1]));
        tb.appendChild(tr);
      });
      table.appendChild(tb);
      body.appendChild(table);
    }

    if (Array.isArray(p.tools) && p.tools.length) {
      const tools = el("div", "tags");
      p.tools.forEach(function (t) { tools.appendChild(el("span", "tag", t)); });
      body.appendChild(tools);
    }

    if (p.link && p.link.url) {
      const a = el("a", "pj-link", (p.link.label || "Details") + " →");
      a.href = p.link.url;
      body.appendChild(a);
    }

    const more = el("span", "pj-more", "View project →");
    more.setAttribute("aria-hidden", "true");
    body.appendChild(more);

    card.appendChild(body);
    list.appendChild(card);
    cards.push(card);
  });

  /* ---------- Tag filter (default: All, sorted by date) ---------- */
  if (!bar || !cards.length) return;

  const counts = {};
  items.forEach(function (p) { (p.tags || []).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
  const allTags = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); });

  bar.appendChild(el("span", "pj-filter-label", "Filter by tag"));
  const chips = el("div", "pj-chips");
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Filter projects by tag");
  bar.appendChild(chips);
  const status = el("p", "pj-status");
  status.setAttribute("aria-live", "polite");
  bar.appendChild(status);

  const buttons = {};
  [null].concat(allTags).forEach(function (t) {
    const b = el("button", "pj-chip");
    b.type = "button";
    b.appendChild(document.createTextNode(t || "All"));
    b.appendChild(el("span", "pj-chip-n", String(t ? counts[t] : items.length)));
    b.addEventListener("click", function () { applyFilter(t, false); });
    chips.appendChild(b);
    buttons[t || ""] = b;
  });

  let active = null;
  function applyFilter(tag, fromCard) {
    if (tag === active && fromCard) tag = null; // clicking the active tag again clears it
    active = tag;
    Object.keys(buttons).forEach(function (k) {
      buttons[k].setAttribute("aria-pressed", (k === (tag || "")) ? "true" : "false");
    });
    let shown = 0;
    cards.forEach(function (card) {
      const match = !tag || JSON.parse(card.dataset.tags).indexOf(tag) !== -1;
      card.hidden = !match;
      if (match) {
        shown++;
        if (tag !== undefined && card.classList.contains("is-in") && !reduceMotion) {
          // replay the animation so filtering feels like flipping drawings
          if (window.SITE.replayMedia) window.SITE.replayMedia(card);
        }
      }
    });
    status.textContent = "Showing " + shown + " of " + cards.length + (tag ? " tagged " + tag : "") + " · newest first";
    if (fromCard) bar.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }
  applyFilter(null, false);

  // Coming back from a project page: the cards are built after the browser
  // has already tried to jump to #projects, so jump again now.
  if (location.hash === "#projects") {
    const go = function () { document.getElementById("projects").scrollIntoView({ behavior: "instant" }); };
    go();
    window.addEventListener("load", go);
  }
})();
