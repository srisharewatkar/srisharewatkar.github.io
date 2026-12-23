addWriteup({
  sections: [
    { heading: "The problem", body: [
      "Lane lines in a swimming pool have to be pulled tight. The tensioners we looked at had two problems: some use plastics that wear out and need replacing often, and some need a wrench to tighten. Both cost pools time and money. Our ME 110 team set out to design a better one.",
    ]},
    { heading: "The design", body: [
      "Turning the handle winds the line onto a spool. A ratchet gear and a pawl, the small catch that drops between its teeth, stop it from slipping back.",
      { list: ["The gear is an off-the-shelf part, which keeps it simple to make. The pawl is our own design.", "A long lever on the pawl makes it easier to release.", "More gear teeth allow finer adjustment of the tension.", "A plastic housing keeps swimmers away from sharp metal."] },
      { images: [
        { src: "images/projects/pool-mechanism.jpg", alt: "Handle, ratchet gear, spool and release lever in an open frame" },
        { src: "images/projects/pool-housing.jpg", alt: "Cutaway of the rounded housing around the mechanism" },
      ], caption: "The mechanism, and a cutaway of it inside its housing." },
    ]},
    { heading: "Testing it in simulation", body: [
      "We ran finite element analysis on three loads:",
      { table: [["Case", "Load"], ["Line at full tension", "500 N sideways"], ["Someone sits on the line", "300 N down"], ["Handle pushed while locked", "100 N on the handle"]] },
      { images: [
        { src: "images/projects/pool-fos-sit.jpg", alt: "Safety factor plot with a downward load on the spool" },
        { src: "images/projects/pool-fos-handle.jpg", alt: "Safety factor plot with a load on the handle" },
      ], caption: "Safety factor with someone sitting on the line, and with the locked handle pushed." },
      "The average safety factor was about 2, but the weakest spots matter more. The lowest point was 1.1 with someone sitting on the line. With the locked handle pushed, it was 0.16, far below the 1.0 needed to survive, so that part would need to be stronger before anyone built it.",
    ]},
  ],
});
