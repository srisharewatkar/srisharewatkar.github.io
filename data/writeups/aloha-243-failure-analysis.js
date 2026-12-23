addWriteup({
  sections: [
    { heading: "What happened", body: [
      "On April 28, 1988, Aloha Airlines Flight 243, a Boeing 737-200, lost a large section of its upper fuselage in flight near Maui, Hawaii. Our team used the official accident records to work out how the structure failed and what could prevent it from happening again.",
    ]},
    { heading: "Stress in the fuselage", body: [
      "A pressurized cabin acts like a thin-walled pressure vessel. The air inside stretches the skin around its circumference. This hoop stress depends on the pressure p, the radius r and the skin thickness t:",
      { formula: "σ_{h} = pr / t" },
      "Every flight pressurizes the cabin and then releases it, so the skin goes through one full stress cycle each time. The load concentrates where the skin panels overlap and are riveted together.",
    ]},
    { heading: "Root cause", body: [
      { steps: ["The panels were joined with adhesive as well as rivets. The adhesive came apart.", "Without it, the rivets had to carry load that the bond was meant to share.", "Fatigue cracks started at the rivet holes along the upper row, where the stress was highest."] },
    ]},
    { heading: "Preventing it", body: [
      { list: ["Base maintenance and inspection plans on how each aircraft is actually used.", "Strengthen the rules for maintenance technician schools and licensing.", "Run fatigue tests to at least two design lifetimes.", "Put ethics and safety first in every decision."] },
    ]},
    { heading: "Sources", body: [
      "We drew on the [NTSB accident report AAR-89/03](https://www.ntsb.gov/investigations/AccidentReports/Reports/AAR8903.pdf) and the [FAA's lessons-learned page](https://www.faa.gov/lessons_learned/transport_airplane/accidents/N73711). The photos and drawings in the poster come from the sources it cites.",
    ]},
  ],
  report: "docs/reports/aloha-243-failure-analysis.pdf",
});
