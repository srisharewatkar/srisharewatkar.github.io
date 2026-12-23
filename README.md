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
- `animation`: an animated figure file, e.g. `"animations/drs.svg"`
  (SVG, GIF, WebP, MP4 or WebM). It plays when the card scrolls into view.
  **See [animations/README.md](animations/README.md) to make your own.**
- `image`: a photo/render path, shown in black & white (used if there's no animation).
- With neither, `animations/_placeholder.svg` is shown.

### Write a project's page
Clicking a project card opens `project.html?p=<name>`, where `<name>` is the
project's file name without `.js`. The page shows the card's details plus the
write-up in `data/writeups/<name>.js` (same file name).
- Copy `data/writeups/_TEMPLATE.js` to start one. There's no list to update.
- Photos and graphs go in `images/projects/`, PDFs in `docs/reports/`.
- Remove the `report:` line to stop showing a PDF, and delete the file too:
  anything in this repository is public.
- Renaming a project's file changes its page address.

### Good to know
- **Order is automatic:** newest first by `start` date. The order in `_list.js`
  doesn't matter.
- **Dates:** `"May 2025"`, `"Sept 2024"`, `"2018"`, or `"Present"`.
- **Hide something** without deleting it: put `//` in front of its line in `_list.js`.
- **Why the `_list.js` file?** GitHub Pages is a static host, so the browser
  can't look inside a folder by itself. The list tells it which files to load.
- **If something breaks**, the page shows a box naming the file and the
  problem (missing field, unreadable date, typo with line number, or a file
  listed but not found).

### Colors and fonts
All theme colors and fonts are at the top of `css/style.css` under `:root`:
light (paper) and dark (inverted ink). Visitors switch with the **Invert**
button; the site starts in their system's light/dark setting.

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
| `js/experience.js` | Builds the experience cards |
| `js/projects.js` | Builds the project sheets and tag filter |
| `animations/` | One animated SVG per project figure + template + guide |
| `js/drafting.js` | Invert toggle, scroll reveals, name lettering, starts figure animations |
| `js/script.js` | Sidebar toggle |
| `css/style.css` | All styling |
| `docs/` | Resume PDF |
