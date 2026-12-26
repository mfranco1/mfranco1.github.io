import { educationSchema } from "./schema";

export const education = educationSchema.parse([
  {
    degree: "Doctor of Medicine",
    honors: "cum laude",
    school: "University of the Philippines, Manila",
    period: { start: "2021-09", end: "2026-08" },
  },
  {
    degree: "Bachelor of Science in Computer Science",
    school: "University of the Philippines, Diliman",
    period: { start: "2011-06", end: "2015-06" },
  },
]);
