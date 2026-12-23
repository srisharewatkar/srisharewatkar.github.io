addWriteup({
  sections: [
    { heading: "The question", body: [
      "Formula 1 cars must use at least two tire compounds in a race, so every car stops at least once. Soft tires are quicker but wear out fast. Hard tires are slower at first but last longer. When cars and drivers are closely matched, choosing the right lap to stop can decide the race.",
      "I wanted to know whether a simple model, built only from public data, could find that lap. I used the 2018 season, when the technical rules had settled after the 2017 changes, and tested the model on Lewis Hamilton's Australian Grand Prix.",
    ]},
    { heading: "Building the model", body: [
      "Total race time is the time spent on each set of tires, called a stint, plus the time lost in each pit stop. Every lap starts from the driver's qualifying time, the fastest lap the car can do, and adds two penalties.",
      { subheading: "Fuel" },
      "A car starts with about 100 kg of fuel and burns it off evenly, so it gets lighter and quicker each lap. On lap l of a race with L_{n} laps, the penalty is the average fuel on board times the weight effect E, in seconds per lap for each kilogram:",
      { formula: "t_{fuel} = (L_{n} − l + 0.5) × C × E,  where C = 100 / L_{n}" },
      { subheading: "Tires" },
      "Tire wear grows with the number of laps since the last stop, p. Each compound has a wear constant γ_{1} and a base time loss γ_{3}:",
      { formula: "t_{tire} = (l − p) × γ_{1}² + γ_{3}" },
      { table: [["Compound", "γ_{1}", "γ_{3}"], ["Superhard", "0.2", "2.38"], ["Hard", "0.3", "2.00"], ["Medium", "0.4", "1.63"], ["Soft", "0.5", "1.25"], ["Supersoft", "0.6", "0.88"], ["Ultrasoft", "0.7", "0.50"], ["Hypersoft", "0.8", "0.13"]] },
      "Teams don't publish wear data, so I assumed these constants. They follow the real trade-off: softer tires wear faster but lose less time at the start.",
      { subheading: "Putting it together" },
      "Integrating over a stint gives its total time:",
      { formula: "t_{stint} = ∫ (t_{q} + t_{fuel} + t_{tire}) dl" },
    ]},
    { heading: "Finding the best lap", body: [
      "For Hamilton's race, the qualifying time was 80.3 s, the race had 58 laps, E was 0.02 s per lap per kilogram, and a stop cost 21.821 s. With one stop on lap x, race time becomes a quadratic in x. Setting its derivative to zero gives the best lap. For ultrasoft then soft tires:",
      { formula: "t_{race} = 0.37x² − 15.25x + 5231.08   →   0.74x − 15.25 = 0   →   x ≈ 20.6" },
      "I repeated this for each pair of the three compounds he had. The slowest pair improved with a second stop, which meant solving for two laps at once with partial derivatives.",
      { table: [["Strategy", "Stop on lap", "Modeled race time"], ["Ultrasoft → soft", "20 or 21", "5074.08 s"], ["Supersoft → soft", "24 or 25", "5049.88 s"], ["Ultrasoft → supersoft", "25 or 26", "5128.33 s"], ["Ultrasoft → ultrasoft → supersoft", "17 or 18, then 34 or 35", "5043.31 s"]] },
      "The two-stop strategy is fastest on paper. It is also the riskiest, because each stop can go wrong or cost track position, and overtaking is hard. That is why teams often prefer one stop.",
    ]},
    { heading: "Checking it against the real race", body: [
      "Hamilton's team ran ultrasoft then soft, the first strategy in the table. The model said to stop on lap 20 or 21. He stopped on lap 19, right after his rival Kimi Räikkönen pitted.",
      { image: "images/projects/f1-lap-times.jpg", caption: "Actual and modeled lap times. The tall peak is the safety car." },
      "The real race took 5378.32 s, about 304 s longer than the model. Most of that gap comes from laps 26 to 31, when a safety car slowed the whole field. Leaving out those laps and the pit-stop laps, the model was off by an average of 2.6 s per lap, or about 3%.",
    ]},
    { heading: "Limits and next steps", body: [
      { list: ["The tire constants are assumptions. Fitting them to real stint data would be the biggest improvement.", "The model ignores traffic, dirty air, overtaking, safety cars, flags and retirements.", "Track temperature and humidity also affect tire wear.", "Real strategists run Monte Carlo simulations of thousands of races, which would turn one answer into a set of probabilities."] },
    ]},
  ],
  report: "docs/reports/f1-race-strategy.pdf",
});
