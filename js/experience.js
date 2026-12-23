/* Builds the Experience cards from the files in data/experiences/.
   You shouldn't need to edit this file to change content. */
(function () {
  const PER_PAGE = 3; // experiences shown at a time
  const list = document.getElementById("exp-list");
  const SITE = window.SITE;
  if (!list || !SITE) return;

  SITE.showErrors("experiences", list);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // Drawing numbers follow chronological order (oldest = XP-001),
  // so they stay stable when you add newer jobs.
  const chrono = SITE.experiences.slice().sort(SITE.byDateDesc).reverse();
  const items = chrono.slice().reverse(); // newest first on the page
  const cards = [];

  items.forEach(function (xp) {
    const isCurrent = SITE.isPresent(xp.end);
    const dwgNo = "EXP-" + String(chrono.indexOf(xp) + 1).padStart(3, "0");
    const card = el("article", "xp-card reveal" + (isCurrent ? " is-current" : ""));

    const head = el("header", "xp-head");
    const titles = el("div", "xp-titles");
    titles.appendChild(el("h3", "xp-org", xp.org));
    titles.appendChild(el("p", "xp-role", xp.role));
    head.appendChild(titles);

    const block = el("dl", "xp-titleblock");
    [
      ["DWG", dwgNo],
      ["DATE", xp.start + " - " + xp.end],
      ["LOC", xp.location],
      ["STATUS", isCurrent ? "CURRENT" : "PAST"],
    ].forEach(function (pair) {
      const cell = el("div", "xp-tb-cell" + (pair[0] === "STATUS" ? " xp-status" : ""));
      cell.appendChild(el("dt", null, pair[0]));
      cell.appendChild(el("dd", null, pair[1]));
      block.appendChild(cell);
    });
    head.appendChild(block);
    card.appendChild(head);

    const details = []; // folded away behind the Details button
    if (Array.isArray(xp.bullets) && xp.bullets.length) {
      const ul = el("ul", "xp-bullets");
      xp.bullets.forEach(function (b) { ul.appendChild(el("li", null, b)); });
      details.push(ul);
    }

    const tools = xp.tools || xp.tags; // "tags" accepted for older files
    if (Array.isArray(tools) && tools.length) {
      const wrap = el("div", "tags");
      tools.forEach(function (t) { wrap.appendChild(el("span", "tag", t)); });
      details.push(wrap);
    }
    if (details.length) {
      const btn = SITE.detailsButton(xp.org);
      card.appendChild(SITE.fold(btn, details, false).panel);
      card.appendChild(btn);
    }

    list.appendChild(card);
    cards.push(card);
  });

  /* ---------- Pages ---------- */
  const pages = Math.ceil(cards.length / PER_PAGE);
  if (pages < 2) return;
  let page = 0;

  const nav = el("nav", "pager");
  nav.setAttribute("aria-label", "Experience pages");
  function button(text, label, go) {
    const b = el("button", "pager-btn", text);
    b.type = "button";
    b.setAttribute("aria-label", label);
    b.addEventListener("click", function () { show(go(), true); });
    nav.appendChild(b);
    return b;
  }
  const prev = button("← Newer", "Newer experiences", function () { return page - 1; });
  const numbers = [];
  for (let i = 0; i < pages; i++) numbers.push(button(String(i + 1), "Page " + (i + 1) + " of " + pages, function () { return i; }));
  const next = button("Older →", "Older experiences", function () { return page + 1; });
  const status = el("p", "pager-status");
  status.setAttribute("aria-live", "polite");
  nav.appendChild(status);
  list.parentNode.appendChild(nav);

  function show(n, clicked) {
    if (n < 0 || n >= pages || (clicked && n === page)) return;
    page = n;
    const first = n * PER_PAGE, last = Math.min(first + PER_PAGE, cards.length);
    cards.forEach(function (card, i) {
      card.hidden = i < first || i >= last;
      if (clicked && !card.hidden) { // fade the new page in
        card.classList.remove("is-in");
        void card.offsetWidth;
        card.classList.add("is-in");
      }
    });
    // aria-disabled, not disabled, so keyboard focus isn't lost on the last page
    prev.setAttribute("aria-disabled", String(n === 0));
    next.setAttribute("aria-disabled", String(n === pages - 1));
    numbers.forEach(function (b, i) {
      if (i === n) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    status.textContent = "Showing " + (first + 1) + (last > first + 1 ? "–" + last : "") + " of " + cards.length;
    const section = document.getElementById("exp");
    if (clicked && section.getBoundingClientRect().top < 0) section.scrollIntoView();
  }
  show(0, false);
})();
