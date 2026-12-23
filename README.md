# srisharewatkar.github.io

Personal portfolio site, hosted with GitHub Pages.

## Editing content

Each experience and each project is its own small file. You never need to
touch the HTML.

### Add an experience
1. In `data/experiences/`, copy `_TEMPLATE.js` and rename it (e.g. `spacex.js`).
2. Fill it in.
3. Add `"spacex.js",` to `data/experiences/_list.js`.

### Add a project
Same steps in `data/projects/`. Projects also have:
- `tags`: categories visitors can filter by (e.g. `"Aerodynamics"`). Reuse
  existing ones so projects group together; new ones appear automatically.
- `tools`: chips for software/tools used.
- `specs`: rows for the spec table, `["Label", "Value"]`.
- `image`: a photo/render path, shown in black & white on the card and project page. Optional.

### Write a project's page
Clicking a project card opens `project.html?p=<name>`, where `<name>` is the
project's file name without `.js`. The page shows the card's details plus the
write-up in `data/writeups/<name>.js` (same file name).
- Copy `data/writeups/_TEMPLATE.js` to start one. There's no list to update.
- Photos and graphs go in `images/projects/`.
- `docs/reports/` is private: git ignores it, so PDFs there stay on your
  computer. To publish one, put it in `docs/` and add a `report:` line.
  Anything in this repository is public.
- Renaming a project's file changes its page address.

### Good to know
- **Order is automatic:** newest first by `start` date. The order in `_list.js`
  doesn't matter.
- **Dates:** `"May 2025"`, `"Sept 2024"`, `"2018"`, or `"Present"`.
- **Include or exclude something** without deleting it: set `show: true` or
  `show: false` at the top of its file. Projects without a `show` line are shown.
  This only takes it off the page; the file is still public in the repository.
- **Why the `_list.js` file?** GitHub Pages is a static host, so the browser
  can't look inside a folder by itself. The list tells it which files to load.
- **If something breaks**, the page shows a box naming the file and the
  problem (missing field, unreadable date, typo with line number, or a file
  listed but not found).

### Search engines
The home page can appear in search results; project pages can't (`noindex` in
`project.html`), and `robots.txt` keeps crawlers away from project text and
photos. Don't add `project.html` to `robots.txt`: crawlers must open it to see
the `noindex`.

### Before publishing a change
Run `node bump-version.js`, then commit and push. It changes the `?v=...` on the
file links so returning visitors don't see new pages with old saved styles.

### Colors and fonts
All theme colors and fonts are at the top of `css/style.css` under `:root`:
light (paper cards on a black page) and dark (all black), with cyan and mauve accents. Visitors switch with the **Invert**
button; the site starts in light mode and remembers their choice.

## File map
| Path | What it is |
| --- | --- |
| `index.html` | Page layout and About text |
| `data/experiences/` | One file per experience + `_list.js` (edit these) |
| `data/projects/` | One file per project + `_list.js` (edit these) |
| `data/writeups/` | The long write-up for each project's page (edit these) |
| `project.html`, `js/project-page.js` | The project page and the script that builds it |
| `images/projects/`, `docs/reports/` | Write-up figures and report PDFs |
| `js/content.js` | Loads and checks the data files, sorts by date |
| `js/collapse.js` | Folding sections, card details and tag filter |
| `js/experience.js` | Builds the experience cards |
| `js/projects.js` | Builds the project sheets and tag filter |
| `animations/` | Animated project drawings (kept, but not currently shown on the site) |
| `js/drafting.js` | Invert toggle, scroll reveals, name lettering |
| `js/script.js` | Sidebar toggle |
| `css/style.css` | All styling |
| `docs/` | Resume PDF |
