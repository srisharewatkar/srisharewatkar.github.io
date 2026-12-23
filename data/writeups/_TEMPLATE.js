/* WRITE-UP TEMPLATE: the long version of a project, shown on its own page.
   Copy this file and give it the SAME NAME as the project's file in
   data/projects/ (e.g. wind-tunnel.js). No list to update. A project with
   no write-up file still gets a page with its summary, figure and specs.

   EACH SECTION has a heading and a body. A body is a list of:
     "A paragraph."
     { subheading: "Smaller heading" }
     { list: ["Bullet", "Bullet"] }      { steps: ["First", "Second"] }
     { table: [["Head", "Head"], ["cell", "cell"]] }
     { formula: "F = m × a" }
     { image: "images/projects/photo.jpg", caption: "What it shows", height: 420 }
     { images: [{ src: "images/projects/a.jpg", alt: "Side view" },
                { src: "images/projects/b.jpg", alt: "Top view" }], caption: "Side by side" }
   In any text: _{sub}  ^{sup}  [link text](https://example.com)

   report      Optional public PDF, e.g. "docs/wind-tunnel.pdf" (docs/reports/ is private)
   reportNote  Optional sentence shown above the PDF */

addWriteup({
  sections: [
    { heading: "The problem", body: ["Why this mattered."] },
    { heading: "What I did", body: ["How it worked."] },
    { heading: "Results", body: ["What came out of it."] },
  ],
  // report: "docs/my-project.pdf",
});
