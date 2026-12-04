export const researchQuestion =
  "Can a low-cost, non-surgical wearable pick up sound, process it, and deliver it through bone conduction clearly enough to be useful?";

export const researchIntro =
  "BioEar is being built one piece at a time. Instead of trying to finish the whole device at once, we split the problem in two: get sound to travel through bone, and design a headband that could hold everything comfortably. Both pieces exist today. Joining them, and measuring how well they work together, is what comes next.";

export const hypotheses = [
  "A microphone and small processor can be combined into a wearable form factor without specialized manufacturing.",
  "Digital filtering can emphasize speech-relevant frequencies before the signal reaches the actuator.",
  "A bone-conduction actuator can be positioned for comfortable, stable contact during extended wear.",
];

export interface PrototypePiece {
  label: string;
  title: string;
  body: string;
  details: string[];
}

export const prototypePieces: PrototypePiece[] = [
  {
    label: "Built",
    title: "The sound path",
    body: "The working core of BioEar: the electronics that take in sound and turn it into vibration a bone-conduction transducer can carry through the skull.",
    details: [
      "Microphone → processing → amplifier → bone-conduction transducer",
      "Built with inexpensive, off-the-shelf parts",
      "Lets us test sound transmission before the device is fully wearable",
    ],
  },
  {
    label: "Built",
    title: "The 3D-printed headband",
    body: "A printed model of where BioEar is headed: what the finished device should look like and how it should sit on the head.",
    details: [
      "A flexible band wraps around the back of the head, above the ears",
      "Hooks curve over each ear and end in a small pod in front of it",
      "Each pod is sized for a roughly 1-inch transducer resting against the head",
      "Hollow, so the band has room for the electronics later",
    ],
  },
];

export const methodology =
  "We change one thing at a time, whether that's transducer position, signal processing, or the headband's shape, and compare each version against a clear goal before moving on.";

export const futureExperiments = [
  "Fit the sound-path electronics inside the 3D-printed headband to make one wearable unit.",
  "Measure output across the speech frequency range.",
  "Test whether processed speech stays understandable through bone conduction.",
  "Check comfort and fit over longer wear.",
  "Measure battery life under continuous use.",
];

export const limitations = [
  "The sound path and the headband are still separate pieces.",
  "We haven't published measured results yet. Charts will appear here once testing produces real data.",
  "BioEar has not undergone clinical testing or regulatory review.",
  "Findings describe engineering feasibility, not medical effectiveness.",
];
