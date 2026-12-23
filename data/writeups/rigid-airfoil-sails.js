addWriteup({
  sections: [
    { heading: "The problem", body: ["Autonomous survey drones can use the wind to travel long distances at sea. A rigid sail shaped like an airfoil does the job of a cloth one, but it has to be practical to build again and again."] },
    { heading: "What I did", body: ["I designed and validated rigid airfoil sails for these drones in the Theoretical & Applied Fluid Mechanics Lab. To make them quicker to produce, I set up a 3D printing management system, a library of standard parts and standard manufacturing instructions.",
      "The sail uses the NACA 0012 airfoil. It is symmetric, so it works the same with the wind on either side. A design with more than one element helps the drone sail upwind.",
      { images: [
        { src: "images/projects/sail-part.jpg", alt: "CAD model of a long part with three recessed pockets" },
        { src: "images/projects/sail-airfoil.jpg", alt: "CAD model of an airfoil section with its ribs exposed" },
      ], caption: "Two of the parts I designed: a drone component, and the sail with its internal ribs showing." },
      { images: [
        { src: "images/projects/sail-water-1.jpg", alt: "Drone with a yellow and black rigid sail on the water near moored boats" },
        { src: "images/projects/sail-water-2.jpg", alt: "The same drone farther away, leaning in the wind" },
      ], caption: "The drone sailing in a marina." },
    ] },
    { heading: "Result", body: ["Production time fell by 50%. The project was also awarded an NSF I-Corps mini-grant to explore commercializing it."] },
  ],
});
