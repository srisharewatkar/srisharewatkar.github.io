/* Builds one project's page (project.html?p=<name>) from its card in
   data/projects/<name>.js and its write-up in data/writeups/<name>.js.
   You shouldn't need to edit this file to change content. */
(function () {
  const root = document.getElementById("project-page");
  const SITE = window.SITE;
  if (!root || !SITE) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) rich(node, String(text));
    return node;
  }
  // Text may use _{sub}, ^{sup} and [label](https://link)
  function rich(node, text) {
    const re = /([_^])\{([^}]*)\}|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      node.appendChild(document.createTextNode(text.slice(last, m.index)));
      let part;
      if (m[1]) {
        part = document.createElement(m[1] === "_" ? "sub" : "sup");
        part.textContent = m[2];
      } else {
        part = document.createElement("a");
        part.href = m[4];
        part.textContent = m[3];
      }
      node.appendChild(part);
      last = re.lastIndex;
    }
    node.appendChild(document.createTextNode(text.slice(last)));
  }
  function table(rows, className, header) {
    const wrap = el("div", "wp-scroll");
    const t = el("table", className);
    const tb = el("tbody");
    rows.forEach(function (row, i) {
      const tr = el("tr");
      row.forEach(function (c, j) { tr.appendChild(el((header ? i === 0 : j === 0) ? "th" : "td", null, c)); });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    wrap.appendChild(t);
    return wrap;
  }

  // Letter the side borders about every 250px, however long the page gets
  const sides = document.querySelectorAll(".wp-sheet .zones-left, .wp-sheet .zones-right");
  if (window.ResizeObserver) new ResizeObserver(function () {
    const rows = Math.min(26, Math.max(4, Math.round(root.offsetHeight / 250)));
    sides.forEach(function (side) {
      if (side.children.length === rows) return;
      side.textContent = "";
      for (let i = rows; i > 0; i--) side.appendChild(el("span", null, String.fromCharCode(64 + i))); // A at the bottom
    });
  }).observe(root);

  const order = SITE.projects.slice().sort(SITE.byDateDesc); // newest first, as on the home page
  const at = order.findIndex(function (p) { return p.slug === SITE.current; });
  if (at < 0) {
    root.appendChild(el("h1", "wp-title", "Project not found"));
    const a = el("a", "btn-ink", "See all projects");
    a.href = "index.html#projects";
    root.appendChild(a);
    return;
  }
  const p = order[at];
  const w = SITE.writeup || {};
  const number = "PRJ-" + String(order.length - at).padStart(3, "0");
  document.title = p.title + " | Srisha Rewatkar";
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", p.summary);

  /* ---------- Header: title, summary, photo (if any), spec table ---------- */
  const a = SITE.year(p.start), b = SITE.year(p.end);
  root.appendChild(el("p", "pj-meta", number + "  ·  " + p.context + "  ·  " + (a === b ? a : a + "–" + b)));
  root.appendChild(el("h1", "wp-title", p.title));
  root.appendChild(el("p", "wp-lead", p.summary));

  const top = el("div", "wp-top reveal" + (p.image ? " has-photo" : ""));
  if (p.image) {
    const fig = el("figure", "pj-fig");
    const img = el("img", "pj-photo");
    img.src = p.image;
    img.alt = p.title;
    fig.appendChild(img);
    top.appendChild(fig);
  }
  const side = el("div", "wp-side");
  if (p.specs && p.specs.length) side.appendChild(table(p.specs, "pj-spec"));
  if (p.tools && p.tools.length) {
    const tools = el("div", "tags");
    p.tools.forEach(function (t) { tools.appendChild(el("span", "tag", t)); });
    side.appendChild(tools);
  }
  if (w.report) {
    const btn = el("a", "btn-ink", "Original report (PDF)");
    btn.href = w.report;
    side.appendChild(btn);
  }
  top.appendChild(side);
  root.appendChild(top);

  /* ---------- Write-up ---------- */
  const art = el("article", "wp-body");
  // A picture that opens full size when clicked
  function picture(src, alt) {
    const link = el("a"), img = el("img");
    link.href = img.src = src;
    link.target = "_blank";
    link.rel = "noopener";
    img.alt = (alt || "Picture") + " (opens full size)";
    img.loading = "lazy";
    link.appendChild(img);
    return link;
  }
  let figure = 0;
  (w.sections || []).forEach(function (s) {
    const sec = el("section");
    if (s.heading) sec.appendChild(el("h2", null, s.heading));
    (s.body || []).forEach(function (x) {
      if (typeof x === "string") sec.appendChild(el("p", null, x));
      else if (x.subheading) sec.appendChild(el("h3", null, x.subheading));
      else if (x.formula) sec.appendChild(el("p", "wp-formula", x.formula));
      else if (x.table) sec.appendChild(table(x.table, "wp-table", true));
      else if (x.list || x.steps) {
        const l = el(x.steps ? "ol" : "ul");
        (x.list || x.steps).forEach(function (i) { l.appendChild(el("li", null, i)); });
        sec.appendChild(l);
      } else if (x.image) {
        const f = el("figure", "wp-fig");
        const pic = picture(x.image, x.alt || x.caption);
        if (x.height) pic.firstChild.style.maxHeight = x.height + "px";
        f.appendChild(pic);
        f.appendChild(el("figcaption", null, "Fig. " + (++figure) + (x.caption ? ". " + x.caption : "")));
        sec.appendChild(f);
      } else if (x.images) { // several pictures side by side
        const f = el("figure", "wp-fig");
        const row = el("div", "wp-fig-row");
        x.images.forEach(function (i) { row.appendChild(picture(i.src, i.alt || x.caption)); });
        f.appendChild(row);
        f.appendChild(el("figcaption", null, "Fig. " + (++figure) + (x.caption ? ". " + x.caption : "")));
        sec.appendChild(f);
      }
    });
    art.appendChild(sec);
  });
  if (w.report) {
    const sec = el("section", "wp-report");
    sec.appendChild(el("h2", null, "Original report"));
    if (w.reportNote) sec.appendChild(el("p", null, w.reportNote));
    const frame = el("iframe");
    frame.src = w.report;
    frame.title = p.title + ", original report";
    frame.loading = "lazy";
    sec.appendChild(frame);
    const link = el("a", "pj-link", "Open the PDF →");
    link.href = w.report;
    sec.appendChild(link);
    art.appendChild(sec);
  }
  root.appendChild(art);

  /* ---------- Newer / older project ---------- */
  const nav = el("nav", "wp-nav");
  nav.setAttribute("aria-label", "More projects");
  [[order[at - 1], "← Newer"], [order[at + 1], "Older →"]].forEach(function (n) {
    if (!n[0]) { nav.appendChild(el("span")); return; }
    const link = el("a");
    link.href = "project.html?p=" + encodeURIComponent(n[0].slug);
    link.appendChild(el("span", "wp-nav-dir", n[1]));
    link.appendChild(el("span", "wp-nav-title", n[0].title));
    nav.appendChild(link);
  });
  root.appendChild(nav);
})();
