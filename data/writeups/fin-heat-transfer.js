addWriteup({
  sections: [
    { heading: "The question", body: [
      "Engineers look up a metal's thermal conductivity in a table and trust it. We wanted to check those numbers ourselves on ordinary stock metal, and test the textbook equations at the same time.",
    ]},
    { heading: "The theory", body: [
      "A rod heated at one end acts as a cooling fin. Heat travels along it and escapes into the air, so its temperature falls toward the tip. The shape of that curve depends on the conductivity k:",
      { formula: "θ(x)/θ_{b} = [cosh m(L − x) + (h/mk) sinh m(L − x)] / [cosh mL + (h/mk) sinh mL],   m = √(4h/kD)" },
      "The heat lost to the air, h, came from the Churchill–Chu correlation for natural convection around a cylinder. With h known, we could fit the measured curve to find k.",
    ]},
    { heading: "The experiment", body: [
      "We tested 6061-T6 aluminum, 1018 low-carbon steel and 304 stainless steel. Each rod was 1 inch in diameter, cut to 4, 8 and 12 inches.",
      "Shiny metal confuses a thermal camera, so we wrapped the rods in black electrical tape. A 3D-printed jig held the FLIR camera at a fixed distance, so every pixel stood for the same length.",
      { image: "images/projects/fin-setup.jpg", caption: "The rod, thermal camera and positioning fixture." },
      { steps: ["Check the camera against boiling water.", "Stand a rod on a hot plate until its temperature is steady.", "Move it quickly to the jig and record it.", "Trim the data and fit the fin equation in MATLAB to find k."] },
      "We had hoped to include plastics, but they heated too slowly for the camera to pick up small changes. An adhesive heater was hard to control, so we used the hot plate.",
    ]},
    { heading: "Results", body: [
      { image: "images/projects/fin-raw.jpg", caption: "Thermal image of a stainless steel rod, hot at the left end." },
      { image: "images/projects/fin-fit.jpg", caption: "Measured temperatures (blue) and the fitted fin equation (red) for one stainless trial. The fit gave k = 17 ± 3 W/mK." },
      "These are averages of the five best-quality trials for each metal, with the standard error of the mean:",
      { table: [["Metal", "Measured k (W/mK)", "Published k", "Range of trials"], ["304 stainless steel", "17.2 ± 1.2", "16.2", "14 to 21"], ["1018 steel", "47 ± 3", "51.9", "41 to 57"], ["6061-T6 aluminum", "180 ± 26", "167", "108 to 268"]] },
      "All three averages came within 10% of the published values. A t-test at the 5% level found no significant difference for any of them. That means our data fit the published values, not that it proves them, especially for aluminum, where the trials varied widely.",
    ]},
    { heading: "Sources of error", body: [
      { list: ["Rods cooled while being moved to the camera, which left a flat section near the base of every curve.", "The tape added a small thermal resistance.", "Correlations for h are typically good to 10 to 20%, and h drives the result.", "Aluminum conducts so well that its temperature barely changes along the rod, so small errors matter more.", "Room air currents weren't controlled."] },
      "Longer rods gave more consistent results. Next time we'd heat the rods in place, add thermocouples and shield them from drafts.",
    ]},
  ],
  report: "docs/reports/fin-heat-transfer.pdf",
  reportNote: "One correction: the standard error for aluminum should be about 26 W/mK, not 12.8 as in the report's t-test. The conclusion doesn't change.",
});
