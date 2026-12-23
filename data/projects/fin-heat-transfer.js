addProject({
  title: "Measuring Thermal Conductivity with a Thermal Camera",
  context: "UC Berkeley ME 103",
  start: "Aug 2025",
  end: "Dec 2025",
  summary: "Heated metal rods, imaged them with a FLIR camera, and fitted the fin equation to find each metal's thermal conductivity. Averages for stainless steel, carbon steel, and aluminum came within 10% of published values, though aluminum trials varied widely.",
  tags: ["Thermodynamics", "Instrumentation", "Coursework"],
  tools: ["FLIR", "MATLAB", "t-test", "3D Printing"],
  specs: [
    ["304 stainless", "17 W/mK (published 16.2)"],
    ["1018 steel", "47 W/mK (published 51.9)"],
    ["6061 aluminum", "180 W/mK (published 167)"],
    ["Basis", "Best 5 trials per metal"],
    ["Team", "6 people"],
  ],
  animation: "animations/fin-cooling.svg",
});
