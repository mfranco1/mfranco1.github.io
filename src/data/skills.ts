import { skillsSchema } from "./schema";

export const skills = skillsSchema.parse([
  {
    label: "Strong",
    items: ["Python", "FastAPI", "Flask", "SQL", "PostgreSQL", "AWS"],
  },
  {
    label: "Working knowledge",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Docker",
      "Git",
      "CI/CD",
      "Redis",
      "LLM APIs",
      "RAG",
      "MCP",
      "agentic systems",
    ],
  },
  {
    label: "Additional",
    items: [
      "C++",
      "Perl",
      "Bash",
      "NoSQL",
      "WebSockets",
      "NumPy",
      "SciPy",
      "Matplotlib",
      "Jenkins",
      "REST APIs",
      "NLP",
      "classical ML",
      "computer vision",
      "system design",
      "architecture",
      "technical leadership",
    ],
  },
  {
    label: "Clinical",
    items: [
      "clinical workflows",
      "documentation",
      "decision support concepts",
      "digital health",
      "EMR/EHR workflows",
      "healthcare product discovery",
      "physician and engineering translation",
    ],
  },
]);
