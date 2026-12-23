addWriteup({
  sections: [
    { heading: "The problem", body: [
      "Laser links can send data through open air at fiber-like speeds, with no cable and no radio license. Satellites and aircraft already use them. Two things hold them back on the ground: fog and turbulence break up the beam, and someone in the right place can still collect stray light.",
      "Researchers have solved parts of this separately. This proposal asks whether the solutions still work, and stay secure, when combined.",
    ]},
    { heading: "The building blocks", body: [
      { subheading: "Twisted light" },
      "A beam can carry orbital angular momentum (OAM), where its phase spirals around the axis and leaves a dark center, like a donut. Beams with different amounts of twist, written ℓ, don't interfere, so each can carry its own channel.",
      { subheading: "Hiding data in chaos" },
      "Feeding a laser's output back into itself makes its light fluctuate chaotically. A message hidden in that noise can be recovered only by a receiver with a matching, synchronized laser.",
      { subheading: "Clearing a path" },
      "A very short, intense laser pulse can form a thin thread of light called a filament. Its shockwave pushes fog droplets aside, and the warm air around it can guide a second beam.",
      "In 2023, Wang and colleagues sent an OAM beam around a filament through a cloud, and it kept its twist. I found no study of whether chaotic encryption survives the trip, or whether the filament itself leaks signal.",
    ]},
    { heading: "Objectives", body: [
      { steps: ["Combine an encrypted 1550 nm signal, carrying two OAM channels, with an 800 nm filament beam.", "Compare the receiver's error rate, power, channel crosstalk and synchronization with the filament on and off, across levels of fog and turbulence.", "Compare the intended receiver with three eavesdroppers.", "Measure the filament's length, how long the clear channel lasts, and how heated air bends the beam.", "Find the pulse energy, repetition rate and beam shape that best balance reliability and security."] },
    ]},
    { heading: "Proposed setup", body: [
      "The experiment fits on a bench about 2 m long. It adapts three published setups, so each part has been shown to work on its own.",
      { image: "images/projects/optical-setup.jpg", caption: "Proposed layout, adapted from Wang et al., Zhang et al. and Li et al. (cited in the report)." },
      { list: ["Sender (Alice): a 1550 nm laser driven into chaos carries a 10 Gbit/s message. A spatial light modulator adds twists of ℓ = −3 and +1.", "Filament: an 800 nm laser sends 50 fs pulses of 3 to 5 mJ, 1,000 times a second, forming a filament about 50 cm long.", "Combining: the filament beam passes through a hole in a gold mirror, while the donut-shaped signal reflects around it.", "Channel: a fog chamber with a nebulizer, plus a heated plate and fan for turbulence.", "Receiver (Bob): filters remove the filament light, a second modulator undoes the twist, and a synchronized laser removes the chaos."] },
    ]},
    { heading: "Testing security", body: [
      { table: [["Eavesdropper", "Position", "What it tests"], ["Eve A", "Beam splitter near the sender", "Tapping the beam before the channel"], ["Eve B", "Beside the receiver", "Collecting light that spills past it"], ["Eve C", "At angles around the fog chamber", "Whether fog or the filament scatters readable signal"]] },
      "Eve C is the new part. Each eavesdropper is tested with the wrong twist and no key, the right twist and no key, and the right key with the wrong twist, to show how much each layer protects. Security is summed up as secrecy capacity, the rate the receiver can read but an eavesdropper can't:",
      { formula: "C_{s} = max{0, log_{2}(1 + SNR_{Bob}) − log_{2}(1 + SNR_{Eve})}" },
    ]},
    { heading: "What success looks like", body: [
      { list: ["The receiver's bit error rate falls below 3.8 × 10^{−3}, the limit for error correction.", "Chaos synchronization stays above about 0.9.", "Every eavesdropper's error rate stays near 0.5, no better than guessing."] },
      "A negative result would be useful too. If Eve C can read the signal, that reveals a new weakness in filament-assisted links.",
    ]},
    { heading: "Risks", body: [
      { table: [["Risk", "Backup plan"], ["Hot air distorts the beam's twist", "Measure crosstalk at each repetition rate and keep the channels at least 3 apart"], ["Turbulence breaks chaos synchronization", "Rely on switching between twists as the key"], ["The filament beam damages the modulators", "Keep it off them with the mirror coupler"], ["A 2 m bench isn't a kilometer link", "Report how results scale, and plan an outdoor test"], ["High-power laser safety", "Enclosed beam, interlocks, goggles and ventilation"]] },
    ]},
  ],
  report: "docs/reports/optical-communication-proposal.pdf",
});
