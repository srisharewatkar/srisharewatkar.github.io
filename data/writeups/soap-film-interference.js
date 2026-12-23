addWriteup({
  sections: [
    { heading: "The question", body: [
      "The colors in a soap bubble come from light reflecting off its front and back surfaces. The two reflections add up or cancel out depending on the film's thickness. We used that effect to follow how a soap film's thickness changes over time, and compared three ways of doing it.",
    ]},
    { heading: "The theory", body: [
      "Light that reflects off the back surface travels through the film twice, so its extra path is 2t for a film of thickness t. The first reflection also flips the light's phase. The reflected light goes dark when",
      { formula: "2t = mλ / n,   m = 0, 1, 2, …" },
      "where λ is the wavelength in air and n is the refractive index, about 1.33 for soapy water. Each time a new dark band passes a point, the thickness there has changed by λ/2n. For red light at 655 nm, that is about 246 nm.",
    ]},
    { heading: "A bubble that lasts", body: [
      "Films made with plain dish soap popped almost at once. After some trial runs, we settled on 18 parts water, 3 parts dish soap and 1 part glycerin. More additives made the film last longer but caused more swirling inside it.",
    ]},
    { heading: "Three experiments", body: [
      { subheading: "1. Laser fringes on video" },
      "We spread a red (650 nm) or green (532 nm) laser through two lenses, reflected it off the film onto a screen, and filmed the pattern. We then followed the dark bands frame by frame in Tracker.",
      { image: "images/projects/soap-setup.jpg", caption: "The laser setup on the optical bench." },
      { image: "images/projects/soap-fringes.jpg", caption: "Raw video, processed video, and tracking the dark bands." },
      { subheading: "2. White-light color" },
      "White light gives colored bands. We measured red, green and blue levels in three regions of the film and compared their ratios with theory to estimate a thickness range.",
      { image: "images/projects/soap-white-light.jpg", caption: "Reflected white light, with the three regions marked.", height: 420 },
      { subheading: "3. Light sensor" },
      "We aimed a red laser at one spot and recorded the reflected brightness with a light sensor. Each dip marks a dark band passing by.",
      { image: "images/projects/soap-intensity.jpg", caption: "Brightness over time for six runs. Red dots mark the dips we used." },
    ]},
    { heading: "Results", body: [
      "In the laser video, the dark bands moved at a nearly constant speed: about 0.20 cm/s for red and 0.27 cm/s for green. The bands stayed evenly spaced.",
      { image: "images/projects/soap-red-laser.jpg", caption: "Position of three dark bands over time with the red laser." },
      "The light sensor saw between 0.14 and 0.21 dark bands per second across six runs, with an average of 0.18. The count rose steadily with time, so the film's thickness changed at a roughly constant rate.",
      "The white-light method gave only a rough picture. The top of the film thinned over the video while the bottom thickened, which is what you'd expect as gravity pulls liquid down. It was too noisy for a proper fit.",
    ]},
    { heading: "What made it hard", body: [
      { list: ["Convection currents blurred the pattern after about 30 seconds.", "The wire wand bent a little each time it was dipped, so runs didn't sample exactly the same spot.", "Vibrations and noise in the room shook the film.", "The soap mixture changed as water evaporated and drained."] },
      "A stiffer wand, a marked measuring spot and a more stable mixture would all help. The convection currents themselves would make a good fluid dynamics project.",
    ]},
  ],
  report: "docs/reports/soap-film-interference.pdf",
  reportNote: "One correction: the report counts a thickness change of λ/n for each dark band. Because light crosses the film twice, it should be λ/2n, as shown above, so the report's rates in nm/s should be halved. The steady trend is unaffected.",
});
