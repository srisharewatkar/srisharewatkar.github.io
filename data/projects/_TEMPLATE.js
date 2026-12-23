/* PROJECT TEMPLATE: copy this file, rename it, fill it in, and add the
   new file name to _list.js.

   FIELDS
     title     Project name
     context   Team / lab / company it was for
     start     e.g. "Jan 2025"   (month + year, or just a year)
     end       e.g. "May 2025", or "Present"
     summary   1–3 sentences: what you did and the result
     tags      Categories visitors can filter by. Reuse existing ones so
               they group together: Aerodynamics, Structures, Composites,
               Embedded, Controls, Software, Data Science, Manufacturing,
               Metrology, Ergonomics, Instrumentation, Space, Automotive,
               Marine. New ones are fine too; they appear automatically.
     tools     Optional chips for tools / software used
     specs     Optional spec table rows, each ["Label", "Value"]
     image     Optional photo/render path, e.g. "images/wing.jpg"
               (shown in black & white). Used when there's no animation.
     animation Optional animated figure: an .svg, .gif, .webp, .mp4 or .webm
               file, e.g. "animations/my-part.svg". It starts playing when
               the card scrolls into view. See animations/README.md.
               With no animation and no image, a placeholder is shown.
     link      Optional: { label: "Read more", url: "content/project1.html" }

   RULES: wrap text in "double quotes", write a double quote inside text
   as \", and keep the commas at the end of each line. No HTML needed. */

addProject({
  title: "Project Name",
  context: "Team or Company",
  start: "Jan 2027",
  end: "May 2027",
  summary: "What you built and what it achieved.",
  tags: ["Structures", "Manufacturing"],
  tools: ["SolidWorks"],
  specs: [
    ["Result", "Something measurable"],
  ],
  animation: "animations/_placeholder.svg",
});
