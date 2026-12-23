addWriteup({
  sections: [
    { heading: "The problem", body: ["Wings and undertrays create a lot of force, and every newton passes through the parts that hold them on. Those mounts need to be stiff and strong, but extra weight slows the car."] },
    { heading: "What I did", body: ["I designed and validated carbon fiber mounts for the rear wing, front wing and undertray of Berkeley's Formula SAE Electric car. I used SolidWorks for design, ANSYS Fluent for aerodynamic loads and ANSYS Mechanical for structural analysis.",
      { images: [
        { src: "images/projects/mounts-sn3-cad.jpg", alt: "Side view of a truss swan neck, wing ribs and a support rod" },
        { src: "images/projects/mounts-fitting.jpg", alt: "Small aluminum clevis fitting on a workbench" },
      ], caption: "Mounts from the SN3 car: the rear wing swan neck, ribs and support rod in CAD, and a machined fitting." },
      { images: [
        { src: "images/projects/fsae-swanneck-built.jpg", alt: "Two aluminum truss swan necks joined by an X-shaped brace" },
        { src: "images/projects/fsae-swanneck-on-car.jpg", alt: "Orange swan necks bolted to the main hoop of the car" },
      ], caption: "SN3 swan necks joined by their cross brace, and then on the car." },
      { image: "images/projects/fsae-rear-fos.jpg", caption: "Safety factor of the SN4 rear wing mounts under load. The lowest value is 5.6." },
      { images: [
        { src: "images/projects/fsae-sn5-front-mounts.jpg", alt: "Front wing pylons and ribs" },
        { src: "images/projects/fsae-sn5-rear-mounts.jpg", alt: "Rear wing swan necks and ribs" },
        { src: "images/projects/fsae-sn5-undertray-mounts.jpg", alt: "Undertray pylons joined by the tow bar" },
      ], caption: "SN5 mounts for the front wing, rear wing and undertray." },
      "I also developed the plan for making the carbon fiber parts, covering mold tooling and layups with CNC routers, manual mills and lathes, waterjet cutters and 3D printers.",
      { image: "images/projects/mounts-wing.jpg", caption: "A finished carbon fiber rear wing.", height: 420 },
      "The [race car aerodynamics](https://srisharewatkar.github.io/project.html?p=race-car-aerodynamics) page has more stress plots and test results.",
    ] },
    { heading: "Result", body: [{ list: ["Designed to withstand 1,000 N of aerodynamic load", "10% lighter than the previous year's assembly", "Constrained in all six degrees of freedom"] }] },
  ],
});
