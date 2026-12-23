addProject({
  title: "Automated Drag Reduction System",
  context: "Formula SAE Electric at Berkeley",
  start: "May 2025",
  end: "Jan 2026",
  summary: "Built and tested an automated DRS and validated it on the car, improving straight-line acceleration and energy use while keeping the car aerodynamically stable under deployment.",
  tags: ["Aerodynamics", "Embedded", "Controls", "Automotive"],
  tools: ["C++", "MicroPython", "ESP32", "Simulink"],
  specs: [
    ["Controller", "ESP32 (C++ / MicroPython)"],
    ["Modeling", "Simulink, used to tune response"],
    ["Result", "≈30% better straight-line accel. / energy use"],
    ["Status", "Validated on-car"],
  ],
  animation: "animations/drs.svg",
});
