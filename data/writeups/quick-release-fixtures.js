addWriteup({
  sections: [
    { heading: "The problem", body: [
      "Divergent 3D prints large metal structures for cars and aircraft. A robot arm with an optical sensor scans each part to check its shape. The scan is fast. Getting ready for it is not.",
      "Each kind of part needed its own fixture to hold it, and a new fixture took about 90 minutes to design and two days to print. The fixture also has to be strong while leaving the part visible to the sensor.",
      { image: "images/projects/fixture-scan-cell.jpg", caption: "A robotic scanning cell like the one I worked with. Photo: Purdue University.", height: 420 },
    ]},
    { heading: "One fixture for many parts", body: [
      "As a manufacturing engineering intern, I had eight weeks to cut that waiting time. I compared common ways to hold a cylinder, such as a fuselage section. Clamps were slow, a vise could crush thin walls, and spring claws only fit some diameters.",
      { image: "images/projects/fixture-ideas.jpg", caption: "Options I considered, with the main drawback of each." },
      "I chose V-shaped jaws. They hold round and irregular parts, leave most of the surface visible, and bolt onto the pallets already in use. The jaws come in 30°, 45° and 60° versions.",
      { image: "images/projects/fixture-cad.jpg", caption: "The universal fixture: V-blocks on two steel posts, bolted to the rotating base plate.", height: 480 },
    ]},
    { heading: "Checking that it holds", body: [
      "I worked through the loads by hand for a 90 kg part, 600 mm across.",
      { image: "images/projects/fixture-vblock.jpg", caption: "Forces on the V-blocks. Steeper jaws have to push harder on the part." },
      { subheading: "Will the posts bend or buckle?" },
      "Each post carries about 441 N and would take about 348 kN to buckle, so buckling isn't a concern. Sideways bending matters more, because the part has to sit in the same place every time. The limit was 5 mm. Even if the posts were aluminum, which bends about three times as much as steel, the worst case was 4.5 mm.",
      { image: "images/projects/fixture-buckling.jpg", caption: "Buckling check for one steel post." },
      { image: "images/projects/fixture-deflection.jpg", caption: "Sideways bending of a post at each jaw angle, calculated for aluminum." },
      { subheading: "Will the part roll out when the table turns?" },
      "No. A normal start needs about 8 N·m of torque, and the gentlest jaws can resist 127 N·m, about 16 times more.",
      { image: "images/projects/fixture-rotation.jpg", caption: "Turning load on the part, seen from above." },
      { subheading: "What should the jaws be made of?" },
      "I printed them in PLA plastic with a rubber lining that doesn't mark the part. Even with an impact three times the normal load, the stress is about a twelfth of what PLA can take. PLA does slowly deform under constant load, so aluminum would be better for the long term.",
      { image: "images/projects/fixture-material.jpg", caption: "Stress on a jaw, and how the materials compare." },
    ]},
    { heading: "Making it quick to set up", body: [
      "Each jaw slides along a rail and locks with a pin. The jaw and the rail have holes at slightly different spacings, like the marks on a vernier caliper. Only one pair lines up at a time, so the jaw can move in much smaller steps than the holes alone would allow. Color-coded spacers show which setting to use.",
      { images: [
        { src: "images/projects/fixture-vernier-1.jpg", alt: "Jaw on its rail with one pair of holes circled" },
        { src: "images/projects/fixture-vernier-2.jpg", alt: "Jaw moved along the rail with a different pair of holes circled" },
      ], caption: "Two jaw positions. The red circles mark the holes that line up." },
      "For smaller parts, a pivot tilts the part so the sensor can see into grooves.",
      { image: "images/projects/fixture-pivot.jpg", caption: "Tilting a part to show a hidden surface.", height: 380 },
      "I also replaced the bolts on the fixtures. Fitting and removing them took about two minutes, plus two more to find the Allen key. Hand knobs take 30 seconds, and magnets inside make them easy to find.",
      { image: "images/projects/fixture-fasteners.jpg", caption: "Fasteners I compared. I chose the knobs, outlined in red." },
    ]},
    { heading: "Result", body: [
      "I estimated the time lost on a run of 100 fuselage parts, before and after:",
      { table: [
        ["Source of delay","Before","After"],
        ["Designing a fixture","90 min","15 min"],
        ["Making a fixture","48 h","4 h"],
        ["Setting up a fixture (20 times)","15 min each","7 min each"],
        ["Loading a part (100 times)","10 min each","5 min each"],
        ["Swapping pallets","4 a week","2 a week"],
        ["Waiting for a forklift","4 a week","2 a week"],
        ["Total","About 95 h","About 27 h"],
      ] },
      "That projected a 65–75% improvement. In practice, the fixtures and process changes cut downtime in metrology and part scanning by 60%.",
      "The fixture proved useful right away. When the fixture for a high-volume part broke, the universal one took its place. When a new project came in, we had its part scanned within the hour.",
    ]},
    { heading: "What I'd do differently", body: [
      "I'd make the jaws from aluminum. I'd also automate the scan programming, and work out the best order to scan each day's parts.",
    ]},
    { heading: "Related work", body: [
      { list: [
        "Made metal 3D printed parts easier to trace by tuning font and print settings in a designed experiment, with a survey of 60 people in the office and on the floor, and confirmed the results statistically.",
        "Refined process plans for prototype and production parts to reduce nonconformance, using root cause analysis and technician feedback.",
      ] },
    ]},
  ],
});
