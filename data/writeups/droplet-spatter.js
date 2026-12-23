addWriteup({
  sections: [
    { heading: "The question", body: [
      "Forensic analysts use the size and shape of bloodstains to work out what happened at a scene. Blood also thickens as it cools and clots. I asked: how do a liquid's viscosity and the height it falls from change the diameter of its spatter, when the droplet size stays the same?",
      "There was plenty of published work on fall height, but much less on viscosity.",
    ]},
    { heading: "The physics", body: [
      "When a droplet lands it spreads to a maximum width, then surface tension pulls it back. A higher fall means more kinetic energy, so I expected a wider stain. Viscosity is internal friction, so I expected thicker liquids to spread less.",
      "The Reynolds number combines both effects. It compares inertia with viscous forces, using density ρ, impact speed V, droplet diameter L and viscosity μ:",
      { formula: "Re = ρVL / μ" },
    ]},
    { heading: "Designing the experiment", body: [
      "My first idea was to drop water balloons. They trapped air, weren't round, and wasted a lot of water. I also tried building a droplet generator with a rubber membrane, but the hole kept changing size. A burette worked: twenty drops made about 1 cm³, so each drop was about 0.05 cm³.",
      "Blood is non-Newtonian, but it behaves more like a simple Newtonian liquid at high shear rates. I used sugar solutions as a stand-in. Flour mixtures either settled or turned too thick.",
      { image: "images/projects/droplet-solutions.jpg", caption: "Sucrose solutions, dyed blue so the stains were easy to see.", height: 420 },
      { table: [["Liquid", "Density (kg/m³)", "Viscosity (mPa·s)"], ["Distilled water", "997", "0.890 ± 0.073"], ["10% sucrose", "1032", "1.071 ± 0.059"], ["20% sucrose", "1069", "1.401 ± 0.078"], ["30% sucrose", "1105", "1.936 ± 0.117"]] },
      "I measured density with a specific gravity bottle and viscosity with an Ostwald viscometer, which times how long a liquid takes to flow through a narrow tube.",
      { image: "images/projects/droplet-setup.jpg", caption: "The burette releases one drop at a time onto graph paper.", height: 460 },
      { steps: ["Set the burette tip 60, 70, 80, 90 or 100 cm above the paper.", "Release one drop, trace the stain and let it dry.", "Repeat five times at each height for each liquid, for 100 stains in total.", "Scan each stain and trace it three times in ImageJ to get its largest and smallest Feret (caliper) diameters.", "Average the two to get the stain's diameter."] },
      { image: "images/projects/droplet-imagej.jpg", caption: "Tracing a stain in ImageJ.", height: 420 },
    ]},
    { heading: "Results", body: [
      "Average stain diameter, in millimeters:",
      { table: [["Height", "Water", "10%", "20%", "30%"], ["60 cm", "19.6", "19.9", "19.4", "18.0"], ["70 cm", "20.3", "20.7", "19.9", "19.0"], ["80 cm", "20.8", "20.7", "20.8", "19.6"], ["90 cm", "21.2", "21.3", "21.0", "20.8"], ["100 cm", "21.4", "21.3", "22.7", "21.3"]] },
      "Higher drops generally left wider stains for every liquid.",
      { image: "images/projects/droplet-height.jpg", caption: "Stain diameter and fall height for distilled water. Red and green lines are the steepest and shallowest fits." },
      "Viscosity mattered at low heights. At 60 cm, the thickest liquid left the smallest stains. By 100 cm the effect had almost disappeared, and the diameters clustered around 21 to 23 mm.",
      { image: "images/projects/droplet-viscosity-60cm.jpg", caption: "Stain diameter and viscosity at 60 cm." },
      { image: "images/projects/droplet-viscosity-100cm.jpg", caption: "The same comparison at 100 cm, where the trend is nearly flat." },
      "Across all 100 trials, diameter rose with Reynolds number by about 0.1 mm for every 1,000. The trend is weak (R² = 0.32), so something else is also at work. Surface tension is the likely factor: adding sugar changes it, and I couldn't control for it.",
      { image: "images/projects/droplet-reynolds.jpg", caption: "Stain diameter and Reynolds number for every condition." },
    ]},
    { heading: "Conclusion", body: [
      "Fall height had the effect I expected. My viscosity prediction held only for the lower drops. For an analyst, this suggests that a stain's size says less about the liquid's thickness when the drop fell from higher up.",
    ]},
    { heading: "Limits and next steps", body: [
      { list: ["Uncertainties were large, up to ± 2.9 mm, partly because of secondary spatter.", "Air resistance and small wobbles in the droplets were ignored.", "Surface tension and density changed along with viscosity.", "Next I would measure the Weber number, vary the impact angle and surface, and try a closer blood substitute such as water, glycerin and alcohol."] },
    ]},
  ],
});
