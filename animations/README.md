# Animations

**Not currently used:** the site no longer shows these drawings on the project
cards or project pages. The files, and the `animation:` lines in
`data/projects/*.js`, are kept in case they're wanted again; the notes below
describe how they worked.

| File | Used by |
| --- | --- |
| `drs.svg` | Automated Drag Reduction System |
| `mount.svg` | Composite Wing & Undertray Mounts |
| `airfoil.svg` | Rigid Airfoil Sails |
| `handle.svg` | Inner Door Handle Redesign |
| `gui.svg` | COSI Ground Support Software |
| `dish.svg` | TV-Dish Radio Telescope |
| `fixture.svg` | Universal Quick-Release Fixtures |
| `chart.svg` | Customer Complaint Dashboard |
| `race-strategy.svg` | Formula 1 Pit-Stop Strategy Model |
| `droplet.svg` | Droplet Spatter Study |
| `microwave.svg` | Microwave Oven Efficiency |
| `dissolved-oxygen.svg` | Dissolved Oxygen in Warm, Salty Water |
| `price-floor.svg` | Economic Policy Commentaries |
| `thermal-storage.svg` | Thermal Storage for Data Center Cooling |
| `optical-link.svg` | Secure Laser Communication Through Fog |
| `fuselage-crack.svg` | Aloha Airlines 243 Failure Analysis |
| `fin-cooling.svg` | Measuring Thermal Conductivity with a Thermal Camera |
| `transparent-wood.svg` | Transparent Wood for Solar Panels |
| `soap-film.svg` | Soap Film Thickness from Light |
| `eddy-brake.svg` | Eddy Current Magnetic Braking |
| `_placeholder.svg` | Any project with no `animation` and no `image` |
| `_TEMPLATE.svg` | Commented starter for drawing your own |

**To replace one:** overwrite the file (keep the name), or save a new file and
change the project's `animation:` line. Any `.svg`, `.gif`, `.webp`, `.mp4` or
`.webm` works.

## What the site does for you
- Starts the animation when the figure scrolls into view on the project's page.
- Draw in **black on a white or transparent background**: white blends into
  the paper, and dark mode flips the ink to white automatically.
- The figure box is **5 : 3** (e.g. 1000 × 600). Other shapes are letterboxed.
- Keep files small (under ~1 MB) so the page stays fast.

## Making your own: three routes

### 1. Hand-edit an SVG (what the existing ones are)
Copy `_TEMPLATE.svg`. It's commented line by line. The idea:
- Each shape gets a line-type class: `d-obj` (thick, draws itself in),
  `d-hid` (dashed), `d-ctr` (dash-dot), `d-dim` (thin), `d-txt` (lettering).
- Shapes that draw themselves need `pathLength="1"`. The CSS slides a dash
  along them from 0 to 1, which looks like a pen tracing the line.
- `style="--d:0.8s"` is each piece's start time. Stagger them to set the
  drawing order: outline first, then holes, center lines, dimensions, text.
- Open the file in a browser to preview it; refresh to replay.

### 2. Draw in a vector tool, animate with the same trick
- In **Illustrator / Inkscape / Figma**, draw with strokes only (no fills),
  black, and export as SVG.
- Open the exported file and paste in the `<style>` block from
  `_TEMPLATE.svg`, then add `class="dv d-obj" pathLength="1" style="--d:…"` to
  the paths you want to draw themselves.
- Tip: in **SolidWorks / Fusion / Onshape**, export a drawing view as
  **DXF or PDF**, open it in Inkscape, and save as SVG. You get your real
  part's three-view as clean lines to animate.

### 3. Use an animation tool and export a file
- **SVGator** (browser, easiest): import an SVG, use its "draw path"
  animator, export as animated SVG.
- **After Effects**: animate (Trim Paths gives the same pen-drawing look),
  export as **MP4/WebM** or an animated **WebP/GIF**.
- **Screen recording** of a CAD exploded view or a simulation: trim it to a
  short loop and export **MP4** (muted, a few seconds long).

Videos loop silently. Animated SVGs play once (add
`animation-iteration-count: infinite` in their `<style>` to loop).
