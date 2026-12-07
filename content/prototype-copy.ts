// Copy for the Prototype page. Every size here comes from the v5 headband CAD script
// (make_headband_v5.py), so keep the two in step when the design changes.

export const prototypeIntro =
  "This is what BioEar is built to look like when it's worn: a soft band around the back of the head, a thin hook over each ear, and a small pod resting just in front of the ear that carries sound into bone. Drag the model to turn it and see BioEar from any angle, then tap a numbered marker to see what each part does.";

export interface PrototypePart {
  id: string;
  number: number;
  name: string;
  color: "lavender" | "mint" | "peach" | "blue";
  summary: string;
  details: string[];
  // Marker position on the 3D model, in model units (1 unit = 10 cm; x right, y up, z back).
  anchor: [number, number, number];
  // Camera angle around the head (degrees, 0 = facing the face, 90 = right side) that shows the part best.
  view: number;
}

export const prototypeParts: PrototypePart[] = [
  {
    id: "band",
    number: 1,
    name: "Headband",
    color: "lavender",
    summary:
      "A flexible, hollow band that wraps around the back of the head, just above the ears. It keeps the device steady and gently presses both pods against the head.",
    details: [
      "Printed in bendable TPU so it flexes to fit different heads",
      "1.2 mm walls around a hollow channel about 30 mm wide",
      "Peaked top so it prints with no supports",
      "Both ends point forward and take the ear hooks",
    ],
    anchor: [0, 0.72, 1.34],
    view: 160,
  },
  {
    id: "bay",
    number: 2,
    name: "Electronics bay",
    color: "lavender",
    summary:
      "The inside of the band is the electronics bay. It's sized to hold the microphone circuit, processing board, amplifier, and battery out of sight, so nothing hangs off the device.",
    details: [
      "Roughly 690 cm³ of room inside the band",
      "Weight sits at the back of the head instead of on the ears",
      "Wires run forward through the ear hooks to each pod",
    ],
    anchor: [0.64, 1.27, 0.88],
    view: 130,
  },
  {
    id: "hook",
    number: 3,
    name: "Ear hook",
    color: "mint",
    summary:
      "Each hook plugs into one end of the band, curves over the ear, and comes down just in front of it. Left and right hooks are mirror images.",
    details: [
      "A short plug slides into the band end and stops at a small flange",
      "10 mm square tube with a 6.8 mm channel for the transducer wires",
      "Prints flat on the bed, no supports",
    ],
    anchor: [0.83, 0.56, -0.04],
    view: 70,
  },
  {
    id: "pod",
    number: 4,
    name: "Transducer pod",
    color: "peach",
    summary:
      "The pod holds the bone-conduction transducer against the side of the head, just in front of the ear. This is where sound leaves BioEar as vibration.",
    details: [
      "Fits a roughly 1-inch (25 mm) transducer",
      "Thin 1.2 mm floor faces the head so vibration passes through",
      "Sits 3 mm inside the head line on each side, so the band keeps light pressure on it",
      "A snap-in lid closes the outside of each pod",
    ],
    anchor: [0.86, 0, -0.15],
    view: 60,
  },
];

export interface InsideComponent {
  name: string;
  role: string;
  location: string;
}

// The sound path, mapped onto where each part lives in the headband.
export const insideComponents: InsideComponent[] = [
  {
    name: "Microphone",
    role: "Picks up speech and sound around the wearer and turns it into an electrical signal.",
    location: "Still being decided, likely near one end of the band",
  },
  {
    name: "Processing electronics",
    role: "Filters the signal to bring speech forward and push background noise down.",
    location: "Inside the band's electronics bay",
  },
  {
    name: "Amplifier",
    role: "Boosts the processed signal enough to drive the transducer.",
    location: "Inside the band's electronics bay",
  },
  {
    name: "Battery",
    role: "Rechargeable cell that powers everything else.",
    location: "Inside the band, at the back of the head",
  },
  {
    name: "Bone-conduction transducer",
    role: "Turns the amplified signal into small vibrations that travel through the skull to the inner ear.",
    location: "In each pod, in front of the ear",
  },
];

export const insideNote =
  "Today the sound path and the headband are still separate pieces. The locations above are where each part is planned to go once they are combined into one wearable unit.";

export interface PrintedPart {
  name: string;
  count: string;
  note: string;
}

export const printedParts: PrintedPart[] = [
  { name: "Headband", count: "×1", note: "TPU (95A) so it stays bendable" },
  { name: "Ear hook, left", count: "×1", note: "Hook and transducer pod in one print" },
  { name: "Ear hook, right", count: "×1", note: "Mirror image of the left hook" },
  { name: "Pod lid", count: "×2", note: "Snaps or glues onto each pod" },
];
