import { positionsSchema } from "./schema";

export const experience = positionsSchema.parse([
  {
    role: "Founder",
    organization: "Meducation",
    period: { start: "2026-09", end: "present" },
    url: "https://meducation-app.com",
    highlights: [
      "Built and deployed a study platform for medicine, now serving real users, with board-style practice questions, explanations, flashcards, and modules",
    ],
    stack: ["React", "TypeScript", "Material UI", "FastAPI", "PostgreSQL"],
  },
  {
    role: "Senior Software Engineer",
    organization: "Swapoo Labs, Inc.",
    location: "Manila, Philippines",
    period: { start: "2018-10", end: "2021-08" },
    highlights: [
      "Built core backend APIs and services for a cryptocurrency wallet platform with tens of thousands of users, thousands of daily transactions, and millions of dollars in digital assets, in an engineering organization of about 60",
      "Progressed from individual contributor to de facto technical lead, covering architecture, delegation, mentoring, code review, and projects spanning multiple teams",
      "Designed an internal ledger that decoupled internal transfers from blockchain settlement, allowing fee-free transfers between users",
      "Designed and implemented a real-time exchange rate service that took WebSocket data from multiple exchanges and kept current values in Redis, replacing stale database rates",
      "Migrated latency-sensitive blockchain data from Amazon EFS to EBS, cutting external transaction processing from several minutes to seconds",
      "Proposed and partially implemented a move from AWS Lambda to containerized services, reducing timeout failures and AWS costs in migrated components",
      "Established review, linting, documentation, and testing practices. Coverage across multiple services rose from about 30–50% to 80–90%, and production incidents fell",
      "Maintained CI/CD pipelines and supported daily deployments",
    ],
  },
  {
    role: "Software Engineer III",
    organization: "FactSet Philippines, Inc.",
    location: "Manila, Philippines",
    period: { start: "2016-01", end: "2018-10" },
    highlights: [
      "Developed and maintained financial data applications and databases for Third Party Estimates and Fundamentals",
      "Led migration of 10+ applications from Perforce to Git for a team of about 10 engineers",
      "Led migration of 10+ applications to FactSet's WOMBAT scheduling framework, simplifying setup and runtime debugging",
      "Led adoption of Python as an approved team language, migrating 5+ applications",
      "Mentored new hires, led code reviews, and took part in architecture reviews with stakeholders",
    ],
  },
  {
    role: "Software Developer",
    organization: "DOST Project NOAH",
    location: "Manila, Philippines",
    period: { start: "2014-04", end: "2014-05" },
    highlights: [
      "Developed flood prediction software using rainfall and water level analysis",
      "Built visualizations of historical typhoon tracks and an interface for the Japan Meteorological Agency storm surge simulator",
    ],
  },
]);

export const clinicalTraining = positionsSchema.parse([
  {
    organization:
      "Philippine General Hospital and University of the Philippines",
    location: "Manila, Philippines",
    period: { start: "2021-09", end: "2026-07" },
    highlights: [
      "Completed three years of clinical rotations across inpatient and outpatient settings, including several months of emergency department and operating room exposure",
      "Took histories, examined patients, formulated differentials, interpreted laboratory and imaging findings, suggested management plans, and presented cases to residents and attending physicians",
      "Performed and assisted with procedures, wrote progress, admission, and discharge documentation, and coordinated care with multidisciplinary teams",
    ],
  },
]);
