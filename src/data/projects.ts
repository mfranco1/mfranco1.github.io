import { projectsSchema } from "./schema";

export const projects = projectsSchema.parse([
  {
    name: "Clinsight",
    role: "Engineer, independent project",
    period: { start: "2025-09", end: "present" },
    summary: "Intelligent patient management platform.",
    highlights: [
      "Built a working prototype covering the patient encounter: history, physical examination, diagnostic reasoning, and management planning",
      "Covers longitudinal records, SOAP documentation, medications, laboratory and diagnostic interpretation, timelines, differential diagnosis support, and management plan assistance",
      "Drew requirements from clinical practice: fragmented longitudinal information, important history not carried forward, and repeated manual searching across references",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Gemini behind a typed AI gateway",
    ],
  },
  {
    name: "ResQ Dispatch",
    role: "Researcher and Engineer",
    organization:
      "Department of Emergency Medicine, Philippine General Hospital",
    period: { start: "2025-12", end: "2026-01" },
    summary:
      "Proof of concept exploring automation of emergency medical services dispatcher workflows, part of an Emergency Medicine research project.",
    highlights: [],
    stack: [],
  },
]);
