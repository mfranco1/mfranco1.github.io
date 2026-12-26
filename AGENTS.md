# AGENTS.md

## Project and scope

Portfolio and resume site for Marcelino C. Franco III, medical doctor and senior software engineer. Two static pages and a generated PDF, hosted on GitHub Pages:

- `https://mfranco1.github.io/`: portfolio
- `https://mfranco1.github.io/resume`: resume

Build for that and nothing larger. Cost stays at $0/month: no backend, paid API, CMS, or runtime AI.

## Stack

Astro, TypeScript, and plain CSS. Client JavaScript only for interactive pieces.

## Phase workflow

One phase per session.

1. Read `docs/plan.md`, then open the lowest-numbered phase tracker in `docs/work/ongoing/`. Set it to `active`.
2. Read `LOCAL.md` if it exists. It holds private notes and local paths, and is git-ignored.
3. Read only the docs and source that tracker lists.
4. Do that phase, run its exit checks, and update or close the tracker as `docs/plan.md` describes. Then stop.

If the user asks for something outside the phases, do that instead.

## Hard rules

- **Privacy:** this repo is public. No phone numbers, addresses, or personal photos in any file, including docs, tests, and the PDF. Allowed contact details are in `docs/spec.md`.
- **Patient data:** never open, copy, or derive anything from real patient records, even for reference. Write synthetic records from scratch, using type definitions only.
- **Claims:** never invent or inflate a fact, date, metric, or credential. If it is not in `docs/facts.md`, ask.
- **Clinical content:** never silently change numbers, units, or medical terminology. The owner reviews all clinical content before it ships.
- **Sibling projects** are read-only.

## Engineering rules

Optimize for simplicity, clarity, and fast iteration.

- Implement the simplest correct solution for current requirements. 

- Prefer platform, Astro, and existing-dependency features over hand-rolled equivalents. Add a dependency only when it replaces meaningful code.
- Keep resume, project, and skill content in typed data modules. Validate it once, at build time. Components hold none of it.
- When replacing something, delete the obsolete code, tests, docs, and scripts in the same change.
- Do not add CI jobs, scripts, or infrastructure beyond what the current task calls for.
- Comment only to explain why, when the code can't.
- Never trade away security, correctness, or accessibility for brevity.

After implementing, review the diff and remove anything that does not materially contribute.

## Tone

Reply to the user concisely. Avoid filler.

## Design and copy

Read `docs/spec.md` before writing UI or copy. It holds the visual rules, banned patterns, and copy rules.

## Tests and verification

- Test observable behavior: what a visitor sees or a caller gets. Do not assert implementation details or repeat the same coverage across suites.
- Look at UI changes in a real browser at mobile and desktop widths. Passing checks do not prove a layout looks right.
- Before calling work complete, run the relevant checks and report failures.

Commands:

- `npm run check`: every check, formatting through browser tests. Must pass before any phase closes. On a new machine, run `npx playwright install chromium` first. `npm run build` needs it too, to print the resume PDF.
- `npm run format`: fix formatting. Markdown is excluded.
- `npm run dev`: local server. Astro runs it in the background for coding agents. Stop it with `npx astro dev stop`.

Browser tests cover every page in `dist/`, so run `npm run build` before running `npx playwright test` alone. Privacy and copy rules live in `tests/content-rules.ts`. TypeScript stays on 6 until `typescript-eslint` and `@astrojs/check` support 7.

## Documentation

Docs hold what an agent would get wrong after reading the code. If code, lint, or tests already answer it, don't restate it. Describe the current system only. Git history is the archive.

- `docs/spec.md`: goals, decisions, design and copy rules, validation checklist
- `docs/facts.md`: approved facts, the source for every claim on the site
- `docs/plan.md`: phase order and tracker rules
- `docs/work/ongoing/`: one short tracker per unfinished phase, deleted when done

Keep each fact in one doc and link to it from the others. Tighten existing text instead of appending. Do not create new docs without a clear need.

## Asking for decisions

Give your recommendation and the main reason with the question. If the choice isn't obvious, add the key tradeoffs in a line or so each.

## Commits

Do not commit or push unless the user asks. Give a suggested commit message instead. Pushing to `main` deploys the site.
