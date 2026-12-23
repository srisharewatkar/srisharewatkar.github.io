addWriteup({
  sections: [
    { heading: "The idea", body: [
      "Glass is clear but heavy and brittle. Plastic is lighter but less sustainable. Wood is strong, light and renewable, but opaque. Remove what makes it opaque, fill the gaps with a clear resin, and it can let light through. We wanted to see whether we could make it ourselves, and whether it might suit solar panels, where its habit of scattering light can help.",
    ]},
    { heading: "How wood becomes transparent", body: [
      "Wood is made of cellulose fibers held together by lignin, which absorbs 80 to 95% of the light that hits it. Making wood transparent takes two steps:",
      { steps: ["Delignification: chemicals remove the lignin and its color, leaving white cellulose.", "Infiltration: a resin that bends light the same way as cellulose fills the pores, so light stops scattering."] },
      "The cut matters. Slices cut across the grain (R-wood) have short, open channels that are easy to clear and fill. Slices cut along the grain (L-wood) are stronger but harder to make clear.",
    ]},
    { heading: "What we made", body: [
      "We tested basswood and pine, two cuts and two chemical recipes: 4M sodium hydroxide, and 2.5M sodium hydroxide with 0.4M sodium sulfite.",
      { subheading: "Round 1: finding the limits" },
      "Four to six hours in solution wasn't enough, partly because our hot plate was reading wrong. After 24 hours the wood was translucent but starting to fall apart. We capped later runs at 12 hours.",
      { subheading: "Round 2: better wood, poor resin" },
      "Hotter solution worked much faster. We then bleached the samples in 12% hydrogen peroxide. One basswood piece was overprocessed into pure white pulp. We infiltrated the rest with slow-curing epoxy under a vacuum bag, but they warped and lost clarity.",
      { image: "images/projects/wood-delignification.jpg", caption: "Round 2, from first immersion to bleached samples." },
      { subheading: "Round 3: vacuum oven" },
      "We sandwiched each sample in liquid epoxy, pulled a vacuum five times to draw out the air, and cured it between glass plates for 24 hours. Then we cut and polished the pieces.",
      { image: "images/projects/wood-epoxy.jpg", caption: "Epoxy in the vacuum oven, cured samples, and cut and polished pieces." },
    ]},
    { heading: "Results", body: [
      "Pine cut across the grain, treated with 4M sodium hydroxide, came out best. It wasn't fully clear. It let light and patterns through, with a yellow tint and visible growth rings. The pieces cut along the grain stayed opaque.",
      { image: "images/projects/wood-samples.jpg", caption: "The best sample over patterned fabric and over grass.", height: 460 },
      "To test it, we placed samples on a small solar panel at noon, blacked out the rest of the panel, and logged its output with an ESP32.",
      { image: "images/projects/wood-solar-test.jpg", caption: "Testing samples on the solar panel.", height: 380 },
      { table: [["Panel", "Voltage", "Current", "Power"], ["Uncovered", "6.41 V", "12.96 mA", "83.04 mW"], ["Under our best sample", "2.65 V", "5.35 mA", "14.2 mW"], ["Blacked out", "0.95 V", "1.84 mA", "1.75 mW"]] },
      { image: "images/projects/wood-power.jpg", caption: "Average voltage, current and power in each condition." },
      "Under the wood, the panel made about 17% of its normal power, and about eight times as much as when it was blacked out. Real light got through, but far less than glass would allow.",
    ]},
    { heading: "What held it back", body: [
      { list: ["Trapped bubbles, possibly from a leak in the vacuum oven", "Warping while the slow epoxy cured", "Peroxide weaker than the roughly 30% used in published work, which left a yellow tint", "Natural variation: the same wood gave different results each time", "Sunlight that changed between readings"] },
      "Next steps would be stronger bleaching, a longer vacuum, other resins such as PMMA, proper transmittance and haze measurements, and strength tests.",
    ]},
    { heading: "My role", body: ["I led the concept, and worked on experiments, testing and the report with a team of five."] },
  ],
  report: "docs/reports/transparent-wood.pdf",
  reportNote: "One correction: the report gives the covered panel's current and power in amps and watts. They should be milliamps and milliwatts, as shown above.",
});
