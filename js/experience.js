/* Builds the Experience cards from the files in data/experiences/.
   You shouldn't need to edit this file to change content. */
(function () {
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

  items.forEach(function (xp) {
    const isCurrent = SITE.isPresent(xp.end);
    const dwgNo = "XP-" + String(chrono.indexOf(xp) + 1).padStart(3, "0");
    const card = el("article", "xp-card reveal" + (isCurrent ? " is-current" : ""));

    const head = el("header", "xp-head");
    const titles = el("div", "xp-titles");
    titles.appendChild(el("h3", "xp-org", xp.org));
    titles.appendChild(el("p", "xp-role", xp.role));
    head.appendChild(titles);

    const block = el("dl", "xp-titleblock");
    [
      ["DWG", dwgNo],
      ["DATE", xp.start + " → " + xp.end],
      ["LOC", xp.location],
      ["STATUS", isCurrent ? "ACTIVE" : "RELEASED"],
    ].forEach(function (pair) {
      const cell = el("div", "xp-tb-cell" + (pair[0] === "STATUS" ? " xp-status" : ""));
      cell.appendChild(el("dt", null, pair[0]));
      cell.appendChild(el("dd", null, pair[1]));
      block.appendChild(cell);
    });
    head.appendChild(block);
    card.appendChild(head);

    if (Array.isArray(xp.bullets) && xp.bullets.length) {
      const ul = el("ul", "xp-bullets");
      xp.bullets.forEach(function (b) { ul.appendChild(el("li", null, b)); });
      card.appendChild(ul);
    }

    const tools = xp.tools || xp.tags; // "tags" accepted for older files
    if (Array.isArray(tools) && tools.length) {
      const wrap = el("div", "tags");
      tools.forEach(function (t) { wrap.appendChild(el("span", "tag", t)); });
      card.appendChild(wrap);
    }

    list.appendChild(card);
  });
})();
