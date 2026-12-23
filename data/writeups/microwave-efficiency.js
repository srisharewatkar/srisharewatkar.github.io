addWriteup({
  sections: [
    { heading: "The question", body: [
      "Microwaves are often described as an efficient way to heat small amounts of food. I wanted to know how that efficiency changes with cooking time.",
    ]},
    { heading: "How a microwave heats water", body: [
      "Water molecules have a positive end and a negative end. The oven's changing electromagnetic field, at about 2450 MHz, makes them turn back and forth, and that motion becomes heat. Efficiency is the heat the water absorbs divided by the energy the oven supplies:",
      { formula: "Efficiency = (m × c × ΔT) / (P × t) × 100%" },
      "Here m is the mass of water, c its specific heat capacity, ΔT its temperature rise, P the oven's rated power and t the time.",
      "I predicted that efficiency would rise logarithmically and level off, because water can absorb only so much heat before it boils.",
    ]},
    { heading: "Method", body: [
      { image: "images/projects/microwave-setup.jpg", caption: "The beaker sat at the center of the turntable every time." },
      { steps: ["Measure 80 mL of distilled water into a 100 mL borosilicate beaker and record its temperature.", "Heat it at 800 W, timing with both the oven and a stopwatch.", "Record the final temperature.", "Repeat five times with fresh water for each time from 10 to 120 seconds, in steps of 10."] },
      "That gave 60 samples. The oven was a 20 L LG model, about 10 years old.",
    ]},
    { heading: "Results", body: [
      { table: [["Time (s)", "Average final temp. (°C)", "Energy absorbed (kJ)", "Efficiency (%)"], ["10", "27.0", "1.67", "20.9 ± 6.4"], ["20", "35.6", "4.56", "28.5 ± 4.4"], ["30", "45.0", "7.36", "30.7 ± 2.3"], ["40", "58.4", "11.8", "37.0 ± 3.1"], ["50", "63.8", "13.3", "33.3 ± 1.5"], ["60", "69.8", "15.3", "31.9 ± 1.6"], ["70", "73.4", "16.2", "28.9 ± 1.4"], ["80", "81.8", "18.7", "29.2 ± 1.2"], ["90", "84.6", "19.9", "27.7 ± 1.3"], ["100", "89.6", "21.0", "26.2 ± 1.4"], ["110", "91.8", "22.4", "25.4 ± 1.1"], ["120", "94.0", "22.8", "23.7 ± 1.0"]] },
      "Efficiency climbed quickly, peaked at 37% after 40 seconds, then slowly fell. A fourth-degree curve fitted the data well (R² = 0.92), and setting its derivative to zero put the peak at 41 seconds.",
      { image: "images/projects/microwave-efficiency.jpg", caption: "Efficiency and heating time, with the fitted curve." },
      "The energy graph shows why. The oven supplies energy at a steady rate, but the water absorbs less and less of it as it nears boiling. Absorbed energy followed the logarithmic shape I had predicted for efficiency.",
      { image: "images/projects/microwave-energy.jpg", caption: "Energy supplied and energy absorbed over time." },
    ]},
    { heading: "Conclusion", body: [
      "My hypothesis was only partly right. Efficiency does rise at first, but it peaks and falls instead of leveling off. For this oven and this amount of water, 40 seconds was the most efficient time.",
      "I expected a peak near 50%. The oven's age is one possible reason for the gap, because its magnetron weakens over time.",
    ]},
    { heading: "Limits and next steps", body: [
      { list: ["I assumed the oven really delivered its rated 800 W.", "The beaker absorbed heat that I didn't measure, and some was lost while moving it.", "The method ignores the heat used to evaporate water.", "An infrared thermometer would make readings faster and safer.", "I'd like to test oils, proteins and sugars, different cavity shapes, and other ways of cooking."] },
    ]},
  ],
  report: "docs/reports/microwave-efficiency.pdf",
});
