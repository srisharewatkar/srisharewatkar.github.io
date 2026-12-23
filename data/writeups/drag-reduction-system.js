addWriteup({
  sections: [
    { heading: "The problem", body: ["Wings push a race car into the track, which helps in corners. On a straight, they mostly add drag. A drag reduction system (DRS) opens part of the wing when grip isn't needed, then closes it again."] },
    { heading: "What I did", body: ["I built and tested an automated DRS for Berkeley's Formula SAE Electric car. It runs on an ESP32 microcontroller, programmed in C++ and MicroPython. I modeled the system in Simulink to tune its response before testing it on the car.",
      { subheading: "Moving the wing" },
      "A push-pull solenoid drives a linkage that pivots the upper wing elements between two positions: high downforce for corners and low drag for straights. The angles came from our airflow simulations.",
      { images: [
        { src: "images/projects/drs-cad-closed.jpg", alt: "Rear wing model with a linkage joining its elements" },
        { src: "images/projects/drs-cad-linkage.jpg", alt: "The same model with the connecting rod highlighted in blue" },
      ], caption: "The linkage in CAD. In the second view, the connecting rod is highlighted." },
      { images: [
        { src: "images/projects/drs-prototype.jpg", alt: "Front view of the prototype wing with its wiring" },
        { src: "images/projects/drs-prototype-linkage.jpg", alt: "Prototype with some skins removed, showing the linkage and solenoid" },
      ], caption: "A tabletop prototype with plywood endplates, used to try out the linkage and electronics." },
      { subheading: "Deciding when to open" },
      { list: ["An accelerometer opens the wing when the car accelerates.", "A sensor on the brake pedal closes it as soon as the driver brakes.", "A manual switch lets the driver override both."] },
      { images: [
        { src: "images/projects/drs-accelerometer.jpg", alt: "Small red accelerometer circuit board" },
        { src: "images/projects/drs-potentiometer.jpg", alt: "Potentiometer with a metal shaft" },
        { src: "images/projects/drs-solenoid.jpg", alt: "Push-pull solenoid with red and black wires" },
      ], caption: "The parts that sense and move: an accelerometer, a potentiometer for the brake pedal, and the solenoid." },
      "I also made a [video about the prototype](https://www.youtube.com/watch?v=VSfZxzqkCJQ).",
    ] },
    { heading: "Result", body: ["We validated the system on the car. It improved straight-line acceleration and energy use by about 30%, and the car stayed aerodynamically stable while the wing moved."] },
    { heading: "The team", body: ["I led the six-person aerodynamics team that season, covering CFD, structures, manufacturing, wind tunnel testing and vehicle integration."] },
  ],
});
