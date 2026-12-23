addProject({
  title: "Formula 1 Pit-Stop Strategy Model",
  context: "IB Mathematics HL",
  start: "2022",
  end: "2022",
  summary: "Built a lap-time model from public data, with penalties for fuel weight and tire wear, and used calculus to find the best lap to pit. For Lewis Hamilton's 2018 Australian GP it picked lap 20 or 21; he pitted on lap 19.",
  tags: ["Automotive", "Data Science", "Early Work"],
  tools: ["Calculus", "Optimization"],
  specs: [
    ["Compared", "3 one-stop strategies, 1 two-stop"],
    ["Accuracy", "≈3% average lap error, excluding pit and safety car laps"],
    ["Assumption", "Tire-wear constants were estimated"],
  ],
  animation: "animations/race-strategy.svg",
});
