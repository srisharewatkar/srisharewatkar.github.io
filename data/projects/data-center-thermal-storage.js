addProject({
  title: "Thermal Storage for Data Center Cooling",
  context: "UC Berkeley ME 292E",
  start: "Aug 2026",
  end: "Dec 2026",
  summary: "Modeled a chilled-water tank that cuts an AI data center's peak cooling demand, using two years of load data. A CNN-LSTM forecast feeds a controller that decides when to charge and discharge. My part was the frequency analysis, modeling, and report writing.",
  tags: ["Thermodynamics", "Data Science", "Controls", "Coursework"],
  tools: ["Python", "CNN-LSTM", "Linear Programming", "MPC"],
  specs: [
    ["Result", "−7.1% modeled cooling bill on a California tariff"],
    ["25-year value", "≈$94k NPV in California; no break-even on Dallas rates"],
    ["Tank", "1000 kWh, sized to cover 95% of past spikes"],
    ["Team", "2 people"],
  ],
  animation: "animations/thermal-storage.svg",
});
