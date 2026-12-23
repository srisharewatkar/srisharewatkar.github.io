/* Collapsible parts of the home page.
   SITE.fold() makes a button + panel pair (used by the experience cards,
   project cards and tag filter). The bottom half makes each section's
   heading fold that section. */
(function () {
  const SITE = (window.SITE = window.SITE || {});
  const DURATION = 300; // ms, same as .fold in style.css
  let ids = 0;

  /* button: the toggle. nodes: what goes inside the panel. open: initial state.
     Returns { panel, set(open) }; you place the button and panel yourself. */
  SITE.fold = function (button, nodes, open) {
    const panel = document.createElement("div");
    const inner = document.createElement("div");
    panel.className = "fold";
    panel.id = "fold-" + (++ids);
    inner.className = "fold-inner";
    nodes.forEach(function (n) { inner.appendChild(n); });
    panel.appendChild(inner);
    button.type = "button";
    button.setAttribute("aria-controls", panel.id);

    let timer;
    // Layout moved: let drafting.js reveal cards that are now on screen
    function moved() { window.dispatchEvent(new Event("resize")); }
    function apply(state) {
      open = state;
      button.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("is-open", open);
    }
    function set(state) {
      if (state === open) return;
      clearTimeout(timer);
      panel.classList.remove("is-settled"); // clip the content while it moves
      apply(state);
      timer = setTimeout(function () {
        panel.classList.toggle("is-settled", open); // unclip, so hover shadows show
        moved();
      }, DURATION);
    }
    apply(!!open);
    panel.classList.toggle("is-settled", open);
    button.addEventListener("click", function () { set(!open); });
    return { panel: panel, set: set };
  };

  /* A small "+ Details" button; name says what it belongs to (screen readers) */
  SITE.detailsButton = function (name) {
    const b = document.createElement("button");
    b.className = "fold-btn";
    b.textContent = "Details";
    b.setAttribute("aria-label", "Details: " + name);
    return b;
  };

  /* ---------- Sections: click the heading to fold ---------- */
  const sections = {};
  document.querySelectorAll("section[id] > h2.fcf").forEach(function (h2) {
    const section = h2.parentNode;
    const button = document.createElement("button");
    button.className = "fcf-cell fcf-toggle"; // stretched in CSS over the whole heading
    button.setAttribute("aria-label", h2.querySelector(".fcf-title").textContent + " section");
    const rest = Array.prototype.filter.call(section.childNodes, function (n) {
      return h2.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING && !h2.contains(n);
    });
    const fold = SITE.fold(button, rest, true);
    h2.appendChild(button);
    section.appendChild(fold.panel);
    sections["#" + section.id] = fold;
  });

  // A menu link to a folded section opens it
  document.addEventListener("click", function (e) {
    const link = e.target.closest && e.target.closest('a[href^="#"]');
    const fold = link && sections[link.getAttribute("href")];
    if (fold) fold.set(true);
  });
})();
