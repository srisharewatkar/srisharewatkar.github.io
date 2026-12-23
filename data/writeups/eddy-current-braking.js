addWriteup({
  sections: [
    { heading: "The question", body: [
      "Drop a magnet down a copper ramp and it glides instead of falling. The moving magnet creates swirling currents in the metal, called eddy currents, and their magnetic field pushes back. Trains and roller coasters use the same effect to brake without contact. We set out to find what controls its strength.",
    ]},
    { heading: "The theory", body: [
      "The braking force depends on the metal's conductivity σ and thickness δ, the magnetic field B_{0}, the area of the magnet's face A, and its speed v, with a shape factor α:",
      { formula: "F = α σ δ B_{0}² A v" },
      "Because the force grows with speed, the magnet soon stops accelerating. After that, the time to slide a fixed distance should be proportional to σ, δ, B_{0}² and A.",
    ]},
    { heading: "The setup", body: [
      "We taped metal sheets to a ramp, set the angle with a protractor, and timed neodymium magnets between two marks. Magnets were released above the first mark so they had time to reach a steady speed. Where surfaces differed, we covered them with the same paper or film to keep friction constant.",
      { image: "images/projects/eddy-setup.jpg", caption: "Pressing foil layers together, and setting the ramp angle." },
    ]},
    { heading: "Five experiments", body: [
      { subheading: "Thickness" },
      "We added layers of aluminum foil one at a time. Sliding time rose from 0.33 s with no foil to 1.46 s with six layers, or about 0.15 s per layer.",
      { image: "images/projects/eddy-layers.jpg", caption: "Sliding time and number of foil layers." },
      "A seventh layer averaged only 1.15 s, and we left it off the fit. The layers never pressed together perfectly, so a stack doesn't behave quite like one solid sheet.",
      { subheading: "Area" },
      "Cutting the foil narrower made the magnet faster. The effect leveled off for wide sheets, which makes sense once the metal is much wider than the magnet.",
      { subheading: "Conductivity" },
      "We compared a copper plate with 12 layers of foil pressed to the same thickness.",
      { table: [["Metal", "Average sliding time"], ["Aluminum foil, 12 layers", "1.80 s"], ["Copper plate", "8.21 s"]] },
      "The magnet took about 4.5 times as long on copper. Copper conducts about 1.6 times better than aluminum, so conductivity alone doesn't explain the gap. Imperfect contact between the foil layers probably does part of it.",
      { subheading: "Magnet strength" },
      "This one didn't work. Stacking magnets strengthens the field but also adds weight and raises the center of mass. The stacks slid faster, from 14.4 s with one magnet to 3.4 s with five, so we couldn't separate the effects.",
      { subheading: "Ramp angle" },
      "On paper alone, average speed followed the square root of the sine of the angle, as gravity predicts. On aluminum, it rose in a straight line from 20° to 70°, which shows the braking force growing with speed.",
      { image: "images/projects/eddy-angle.jpg", caption: "Average speed and ramp angle on the aluminum sheet.", height: 420 },
    ]},
    { heading: "Conclusion", body: [
      "Thicker, wider and more conductive metal all brake a magnet more, as the theory says. With more time, we'd use solid sheets instead of foil, more metals than two, and magnets of different strengths but equal weight.",
    ]},
  ],
  report: "docs/reports/eddy-current-braking.pdf",
});
