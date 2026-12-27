import { experience } from "./experience";
import { projects } from "./projects";
import { featuredWorkSchema } from "./schema";

const meducation = experience.find(
  ({ organization }) => organization === "Meducation",
);

export const featuredWork = featuredWorkSchema
  .parse([
    ...projects,
    {
      name: meducation?.organization,
      role: meducation?.role,
      period: meducation?.period,
      url: meducation?.url,
      stack: meducation?.stack,
      summary:
        "Study platform for medicine with board-style practice questions, explanations, flashcards, and modules. Deployed and serving real users.",
      highlights: [],
    },
  ])
  // Active work first. "present" sorts after any YYYY-MM string.
  .sort((a, b) => b.period.end.localeCompare(a.period.end));
