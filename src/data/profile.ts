import { profileSchema } from "./schema";

export const profile = profileSchema.parse({
  name: "Marcelino C. Franco III",
  credential: "MD",
  title: "Medical Doctor and Senior Software Engineer",
  summary:
    "Medical doctor and senior software engineer building clinical software, healthcare AI, and production backend systems. Served as de facto technical lead on a cryptocurrency wallet platform with tens of thousands of users, then earned an MD, cum laude, with three years of clinical rotations at the Philippine General Hospital. Now building Clinsight, an intelligent patient management platform, and Meducation, a study platform for medicine.",
  intro:
    "Building intelligent clinical software and production backend systems. Previously de facto technical lead on a cryptocurrency wallet platform with tens of thousands of users. Then an MD with three years of clinical rotations at the Philippine General Hospital.",
  availability:
    "Open to senior engineering roles in health tech, remote or hybrid, and to consulting",
  email: "mcfranco16@gmail.com",
  links: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/marcelino-franco-54b82611a/",
    },
    { label: "GitHub", url: "https://github.com/mfranco1" },
  ],
});

export const resumePdfPath = "/marcelino-franco-resume.pdf";
