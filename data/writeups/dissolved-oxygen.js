addWriteup({
  sections: [
    { heading: "The question", body: [
      "In 2021, hundreds of fish died in the Indrayani river, which has deep cultural importance to my city. The cause was low oxygen. Warmer water holds less oxygen, and most rivers end up in the sea, where the water is also salty. I asked how temperature and salinity together affect the oxygen dissolved in water.",
      "I had planned to use river water. Pandemic travel limits left me with one source, and it was too polluted to test without filtering, which would have changed its oxygen level. I used distilled water instead.",
    ]},
    { heading: "Why oxygen leaves the water", body: [
      "Oxygen molecules have no charge of their own, so water holds them only weakly. Heating gives them more energy to escape. Dissolved salt attracts water molecules strongly and leaves less room for oxygen. I expected oxygen to fall with both.",
    ]},
    { heading: "Two ways to measure it", body: [
      { subheading: "Digital probe" },
      "A Vernier probe lets oxygen pass through a membrane to an electrode. The current it produces is proportional to the oxygen level. I used these readings as the reference.",
      { subheading: "Winkler titration" },
      "This method dates from 1888. Oxygen is locked into a brown solid, which then releases iodine, and the iodine is measured by titration.",
      { formula: "2Mn^{2+} + 4OH^{−} + O_{2} → 2MnO_{2} + 2H_{2}O" },
      { formula: "MnO_{2} + 2I^{−} + 4H^{+} → Mn^{2+} + I_{2} + 2H_{2}O" },
      { formula: "2S_{2}O_{3}^{2−} + I_{2} → 2I^{−} + S_{4}O_{6}^{2−}" },
      "Overall, 4 moles of thiosulfate are used for every mole of oxygen.",
      { image: "images/projects/oxygen-precipitate.jpg", caption: "The brown solid that forms when oxygen is fixed.", height: 420 },
    ]},
    { heading: "Method", body: [
      { steps: ["Prepare 0.2, 0.4 and 0.6 M sodium chloride. Seawater is roughly 0.6 M.", "Fill 100 cm³ bottles with no air bubbles, seal them and wrap them in foil.", "Heat them in a water bath to 30, 40, 50, 60 or 70 °C.", "Take a probe reading after 20 seconds.", "Add manganese sulfate, alkaline iodide and sulfuric acid, then titrate with 0.025 M sodium thiosulfate, using starch to show the endpoint.", "Repeat three times for each of the 15 combinations."] },
      { image: "images/projects/oxygen-probe.jpg", caption: "Measuring a 0.2 M sample with the probe.", height: 460 },
    ]},
    { heading: "Results", body: [
      "Average dissolved oxygen, in mg/dm³:",
      { table: [["Temperature", "Salt", "Probe", "Titration"], ["30 °C", "0.2 M", "6.7", "5.00"], ["30 °C", "0.4 M", "6.5", "4.53"], ["30 °C", "0.6 M", "6.2", "3.73"], ["40 °C", "0.2 M", "6.3", "2.13"], ["40 °C", "0.4 M", "5.9", "1.27"], ["40 °C", "0.6 M", "5.8", "1.07"], ["50 °C", "0.2 M", "5.8", "1.47"], ["50 °C", "0.4 M", "5.5", "1.13"], ["50 °C", "0.6 M", "5.0", "1.07"], ["60 °C", "0.2 M", "5.4", "1.20"], ["60 °C", "0.4 M", "5.0", "0.87"], ["60 °C", "0.6 M", "4.6", "0.73"], ["70 °C", "0.2 M", "5.0", "0.87"], ["70 °C", "0.4 M", "4.8", "0.67"], ["70 °C", "0.6 M", "4.4", "0.47"]] },
      { image: "images/projects/oxygen-results.png", caption: "Oxygen falls with temperature and with salt, whichever method is used." },
      "Both methods agree on the direction: more heat or more salt means less oxygen. The probe shows a steady, nearly linear drop. Titration falls sharply between 30 and 40 °C, then flattens.",
    ]},
    { heading: "Why the methods disagree", body: [
      "Titration read 25% to 89% lower than the probe. It has many more steps, and each one can lose or gain oxygen. The likely causes were:",
      { list: ["air reaching the sample during transfers", "heat lost after bottles left the water bath", "an endpoint that was hard to judge, between colorless and very pale blue", "small volumes at high temperatures, where a fixed uncertainty becomes a large percentage (up to 21%)"] },
    ]},
    { heading: "Conclusion and next steps", body: [
      "Warmer and saltier water holds less oxygen. Of the two methods, the probe was more consistent and more practical.",
      "Next I would run more trials, test the effect of pH, since sewage and factory waste change it, and measure at different depths. A color-based test with indigo carmine would avoid the endpoint problem.",
    ]},
  ],
});
