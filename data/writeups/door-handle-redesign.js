addWriteup({
  sections: [
    { heading: "The problem", body: ["An inner door handle is used on every trip. It has to feel right, suit many hand sizes, be easy to manufacture and match the design studio's look."] },
    { heading: "What I did", body: [
      { steps: ["Ran surveys and in-person ergonomic studies to learn what people wanted from the handle.", "Redesigned the assembly using ergonomics, design for manufacturing and first-principles engineering, while keeping the studio's styling.", "Checked the part with finite element analysis.", "Released the CATIA drawings in Teamcenter with full GD&T."] },
    ]},
    { heading: "Choosing the shape", body: [
      "Before running detailed simulations, I compared cross sections by hand. I treated the handle as a beam fixed at one end, with a 350 N pull on the other end of its 120 mm lever.",
      { image: "images/projects/handle-beam.jpg", caption: "The simplified handle: a beam fixed on the right and loaded at its free end.", height: 340 },
      "The peak stress is the bending moment M divided by the section modulus S, which depends on the shape of the cross section:",
      { formula: "σ = M / S" },
      "I compared three shapes, each up to 17 mm by 17 mm.",
      { images: [
        { src: "images/projects/handle-profile-a.jpg", alt: "Profile A, an open C shape" },
        { src: "images/projects/handle-profile-b.jpg", alt: "Profile B, a C shape with a middle rib" },
        { src: "images/projects/handle-profile-c.jpg", alt: "Profile C, a solid square" },
      ], caption: "Profiles A, B and C. Walls (t) are 4 mm thick." },
      { table: [["Profile", "Peak stress", "Material and cost"], ["A: open", "54 MPa", "Least"], ["B: open with a rib", "53 MPa", "Less"], ["C: solid", "48.2 MPa", "Most"]] },
      "The plastic, a PC and ABS blend, yields at 47 MPa, so by this rough estimate all three went slightly past the limit. The solid shape used far more plastic for only about 10% less stress. I recommended the open profile, to be checked with finite element analysis and refined from there.",
    ]},
    { heading: "Related work", body: [{ list: ["Wrote technical requisitions and design specifications for the windshield, sunshade and windows, and cut part and material costs by 20% by working with suppliers.", "Compared the body structures of competing SUVs, analyzing section modulus, moment of inertia and materials."] }] },
  ],
});
