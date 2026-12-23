/* EXPERIENCE TEMPLATE: copy this file, rename it, fill it in, and add the
   new file name to _list.js.

   FIELDS
     show      true, or false to leave it off the site
     org       Company / lab / team
     role      Your title
     location  "City, ST" or "City, Country"
     start     e.g. "May 2026"   (month + year, or just a year like "2018")
     end       e.g. "Aug 2026", or "Present" (gets the ACTIVE stamp)
     bullets   One string per bullet point
     tools     Optional chips for tools / skills ([] for none)

   RULES: wrap text in "double quotes", write a double quote inside text
   as \", and keep the commas at the end of each line. No HTML needed. */

addExperience({
  show: true, // false = leave this off the site
  org: "Company Name",
  role: "Your Title",
  location: "City, ST",
  start: "Jan 2027",
  end: "Present",
  bullets: [
    "What you did and the result.",
    "Another accomplishment.",
  ],
  tools: ["Tool 1", "Tool 2"],
});
