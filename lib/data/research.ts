export type ExperimentStatus = "planned" | "in-progress" | "complete";

export interface Experiment {
  id: string;
  title: string;
  status: ExperimentStatus;
  objective: string;
  metric: string;
}

export const experiments: Experiment[] = [
  { id: "sound-transmission", title: "Sound Transmission", status: "complete", objective: "Get the transducer to carry sound through bone using low-cost electronics.", metric: "Sound carried through bone" },
  { id: "headband-form", title: "Headband Form Factor", status: "complete", objective: "3D-print a headband that shows how the finished device will look and fit.", metric: "Printed, wearable model" },
  { id: "actuator-placement", title: "Transducer Placement", status: "in-progress", objective: "Find where the transducer should rest for the best mix of comfort and clarity.", metric: "Comparative positioning" },
  { id: "frequency-response", title: "Frequency Response", status: "in-progress", objective: "Measure output across the speech frequency range.", metric: "Output amplitude" },
  { id: "speech-intelligibility", title: "Speech Intelligibility", status: "planned", objective: "Check whether processed speech stays understandable through bone conduction.", metric: "Recognition accuracy" },
  { id: "battery-testing", title: "Battery Testing", status: "planned", objective: "Measure runtime under continuous use.", metric: "Battery life" },
];
