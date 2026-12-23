/* =====================================================================
   CONTENT LOADER
   Loads every file listed in data/experiences/_list.js and
   data/projects/_list.js, checks them, then runs the page renderers.
   You shouldn't need to edit this file.
   ===================================================================== */
(function () {
  const SITE = (window.SITE = { experiences: [], projects: [], errors: [] });

  // "?v=..." from the script tag in the HTML, passed on to every file loaded
  // here, so browsers fetch new copies after an update (see bump-version.js)
  const VERSION = new URL(document.currentScript.src).search;

  function fileName() {
    const s = document.currentScript && document.currentScript.src;
    return s ? decodeURIComponent(s.split("?")[0].split("/").slice(-2).join("/")) : "unknown file";
  }

  /* ---------- Dates ----------
     Accepts "May 2026", "Sept 2024", "January 2025", "2018", or "Present".
     Returns a sortable number (months), Infinity for Present, NaN if unreadable. */
  const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  SITE.isPresent = function (s) { return /^(present|current|now)$/i.test(String(s || "").trim()); };
  SITE.parseDate = function (s) {
    s = String(s || "").trim();
    if (SITE.isPresent(s)) return Infinity;
    let m = s.match(/^([A-Za-z]+)\.?\s+(\d{4})$/);
    if (m) {
      const idx = MONTHS.indexOf(m[1].slice(0, 3).toLowerCase());
      return idx < 0 ? NaN : Number(m[2]) * 12 + idx;
    }
    m = s.match(/^(\d{4})$/);
    return m ? Number(m[1]) * 12 : NaN;
  };
  SITE.year = function (s) {
    if (SITE.isPresent(s)) return "Present";
    const m = String(s).match(/(\d{4})/);
    return m ? m[1] : s;
  };
  // Newest first: by start date, then by end date
  SITE.byDateDesc = function (a, b) {
    return (SITE.parseDate(b.start) - SITE.parseDate(a.start)) ||
           (SITE.parseDate(b.end) - SITE.parseDate(a.end));
  };

  function check(kind, item, required, file) {
    const missing = required.filter(function (k) { return item[k] == null || item[k] === ""; });
    if (missing.length) {
      SITE.errors.push({ kind: kind, msg: file + " is missing: " + missing.join(", ") });
      return false;
    }
    ["start", "end"].forEach(function (k) {
      if (isNaN(SITE.parseDate(item[k]))) {
        SITE.errors.push({ kind: kind, msg: file + ": can't read " + k + ' date "' + item[k] + '" (use e.g. "May 2025" or "Present")' });
      }
    });
    return true;
  }

  // show: false in a data file leaves it off the site
  function hidden(item) { return /^(false|no)$/i.test(String(item.show)); }

  /* ---------- Called by each data file ---------- */
  window.addExperience = function (xp) {
    if (hidden(xp)) return;
    const f = fileName();
    if (check("experiences", xp, ["org", "role", "location", "start", "end", "bullets"], f)) SITE.experiences.push(xp);
  };
  window.addProject = function (p) {
    if (hidden(p)) return;
    const f = fileName();
    if (check("projects", p, ["title", "context", "start", "end", "summary"], f)) {
      p.slug = f.split("/").pop().replace(/\.js$/, ""); // file name = page address
      SITE.projects.push(p);
    }
  };
  window.addWriteup = function (w) { SITE.writeup = w; }; // data/writeups/<project>.js

  /* Catch typos (syntax errors) inside data files and say which file */
  window.addEventListener("error", function (e) {
    if (e.filename && /\/data\/(experiences|projects|writeups)\//.test(e.filename)) {
      const kind = /\/experiences\//.test(e.filename) ? "experiences" : "projects";
      SITE.errors.push({ kind: kind, msg: decodeURIComponent(e.filename.split("?")[0].split("/").slice(-2).join("/")) + " line " + e.lineno + ": " + e.message });
    }
  });

  /* ---------- Load everything in order ---------- */
  function load(src, kind) {
    const s = document.createElement("script");
    s.src = src + VERSION;
    s.async = false; // keeps execution in insertion order
    if (kind) s.onerror = function () {
      SITE.errors.push({ kind: kind, msg: src + " is listed in _list.js but the file was not found" });
    };
    document.body.appendChild(s);
  }

  // project.html shows one project: project.html?p=<file name without .js>
  const onProjectPage = !!document.getElementById("project-page");
  if (onProjectPage) {
    window.EXPERIENCE_FILES = [];
    SITE.current = new URLSearchParams(location.search).get("p") || "";
  }

  if (!Array.isArray(window.EXPERIENCE_FILES)) SITE.errors.push({ kind: "experiences", msg: "data/experiences/_list.js has a typo or is missing" });
  if (!Array.isArray(window.PROJECT_FILES)) SITE.errors.push({ kind: "projects", msg: "data/projects/_list.js has a typo or is missing" });

  (window.EXPERIENCE_FILES || []).forEach(function (f) { load("data/experiences/" + f, "experiences"); });
  (window.PROJECT_FILES || []).forEach(function (f) { load("data/projects/" + f, "projects"); });
  // only names in _list.js are ever loaded
  if (onProjectPage && (window.PROJECT_FILES || []).indexOf(SITE.current + ".js") !== -1) {
    load("data/writeups/" + SITE.current + ".js");
  }
  (onProjectPage ? ["js/project-page.js", "js/drafting.js"]
                 : ["js/collapse.js", "js/experience.js", "js/projects.js", "js/drafting.js"]).forEach(function (f) { load(f); });

  /* Shared helper for the renderers: show any problems in an error box */
  SITE.showErrors = function (kind, container) {
    const errs = SITE.errors.filter(function (e) { return e.kind === kind; });
    if (!errs.length) return;
    const box = document.createElement("div");
    box.className = "data-error";
    box.setAttribute("data-nosnippet", ""); // never quoted in search results
    const title = document.createElement("strong");
    title.textContent = "Some " + kind + " couldn't be loaded:";
    box.appendChild(title);
    const ul = document.createElement("ul");
    errs.forEach(function (e) { const li = document.createElement("li"); li.textContent = e.msg; ul.appendChild(li); });
    box.appendChild(ul);
    container.parentNode.insertBefore(box, container);
  };
})();
