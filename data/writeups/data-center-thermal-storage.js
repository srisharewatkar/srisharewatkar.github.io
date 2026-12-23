addWriteup({
  sections: [
    { heading: "The problem", body: [
      "AI data centers draw power in sudden spikes, and every spike needs cooling. Many utilities charge for the single highest peak of the month as well as for total energy, so one bad hour can raise the whole bill.",
      "A tank of cold water can help. Chillers fill it when power is cheap or demand is low, and the tank takes over some of the cooling during a spike. We asked how big it should be, how to control it, and whether it pays for itself.",
      { image: "images/projects/tes-schematic.jpg", caption: "How the tank connects to the cooling loop when charging and discharging." },
    ]},
    { heading: "Data and sizing", body: [
      "We used two years of 15-minute power readings from an AI data center in Dallas, along with local weather. We defined a spike as any time the computing load passed its 95th percentile, 1,024 kW, and found 197 of them.",
      "Spikes were hard to schedule around. Using a slightly lower cutoff, the 90th percentile, the typical one lasted 1.5 hours, and nearly half began between midnight and 9 a.m., outside normal peak-price hours.",
      "A 540 kWh tank would cover 90% of past spikes, and 940 kWh would cover 95%. We chose 1,000 kWh, which needs about 145 m³ of water. Cold water at 7 °C sits below warm water at 14 °C in a single tank, because the cold water is denser.",
    ]},
    { heading: "Forecasting the load", body: [
      "A frequency analysis of the load showed a strong daily cycle, with a weaker one every 12 hours. That is why the forecasting model looks at the past 24 hours.",
      "The model, a CNN-LSTM, predicts the next 4 hours from recent load, temperature, time and day. We compared it with the simplest forecast: assuming the load won't change.",
      { table: [["How far ahead", "CNN-LSTM error", "No-change error", "Spikes caught"], ["15 min", "19.1 kW", "19.9 kW", "80%"], ["1 hour", "44.7 kW", "49.6 kW", "52%"], ["2 hours", "60.5 kW", "71.8 kW", "26%"], ["4 hours", "70.0 kW", "85.5 kW", "5%"]] },
      "It beat the simple forecast at every range, but it missed most spikes more than an hour ahead.",
    ]},
    { heading: "Controlling the tank", body: [
      "Every 15 minutes, a linear program picks the cheapest charging plan for the next 4 hours, acts on the first step, then plans again. It weighs energy prices, monthly demand charges and the value of cold water still in the tank. We compared five approaches: no tank, fixed rules, the optimizer with a no-change forecast, the optimizer with our model, and the optimizer with perfect knowledge of the future.",
      "During the largest spike in the test period, our controller cut the site's peak by 69.7 kW and kept four chillers running instead of five.",
    ]},
    { heading: "Does it pay?", body: [
      "We priced the same data center under a Dallas rate and under PG&E's B-20 rate in California. The tank and equipment cost about $143,000, and we looked at its net present value (NPV) over 25 years.",
      { table: [["Control", "Savings, California", "NPV, California", "Savings, Dallas", "NPV, Dallas"], ["Fixed rules", "$13,122 (4.1%)", "−$15,273", "$3,606 (3.8%)", "−$126,169"], ["Optimizer, no-change forecast", "$21,267 (6.7%)", "$79,644", "$4,350 (4.6%)", "−$117,497"], ["Optimizer, our forecast", "$22,470 (7.1%)", "$93,661", "$5,445 (5.8%)", "−$104,740"], ["Optimizer, perfect forecast", "$31,111 (9.8%)", "$194,364", "$6,201 (6.6%)", "−$95,932"]] },
      "Savings are per year, as a share of the cooling bill.",
      { image: "images/projects/tes-npv.jpg", caption: "25-year value and tank size. Under the California rate, value peaks near 1,500 kWh." },
      "Location decides it. California charges $39.08 per kW of monthly peak and Dallas $7.95. In Dallas, even a perfect forecast doesn't pay the tank back.",
    ]},
    { heading: "What we learned", body: [
      "Smarter control mattered more than better forecasting. Moving from fixed rules to the optimizer saved about $8,100 a year in California. Adding our forecast on top saved another $1,200. Better spike prediction could still be worth up to $8,600 a year.",
    ]},
    { heading: "Limits", body: [
      { list: ["Computing load was estimated from total power, not metered directly.", "The chiller plant and tank mixing were simplified.", "Results come from six months of test data scaled up to a year, and one training run.", "The Dallas rate is a stand-in that leaves out some transmission charges."] },
    ]},
    { heading: "My role", body: ["This was a two-person project. I worked on the frequency analysis, modeling and report. My teammate developed the tank, forecasting and economic models."] },
  ],
});
