# Specification

## Goals

1. Present one identity: medical doctor and senior software engineer building clinical software, healthcare AI, and production backend systems.
2. Audience, in order: hiring managers and engineering leads for senior roles in health tech, people evaluating the independent products, then consulting inquiries.
3. `/` is a high-craft, interactive portfolio. `/resume` is a clean, ATS-friendly resume with a one-click PDF.
4. Content updates never touch layout components.

## Decisions

- **Stack:** Astro, TypeScript, and plain CSS. Client JavaScript only for interactive pieces.
- **Hosting:** GitHub Pages, deployed by GitHub Actions.
- **PDF:** generated from `/resume` at build time, so it is a real file and never drifts from the page.
- **Featured work:** Clinsight (interactive demo with synthetic data), ResQ Dispatch (archived project: demo video and paper), and Meducation (case study, links to `https://meducation-app.com`). A bilirubin risk chart is optional and last.
- **Job target:** remote or hybrid, any location, any time zone.

## Contact details allowed on the site

- `mcfranco16@gmail.com`
- `https://github.com/mfranco1`
- `https://www.linkedin.com/in/marcelino-franco-54b82611a/`

## Demo rules

- Label demo data as synthetic where it appears.
- Demos make no network calls. Any AI output shown is prewritten and labeled as such.
- Demos are not for clinical use, and say so.

## Design

- **Palette:** architectural burgundy, warm off-white, and near-black.
- **Type:** one self-hosted sans family. Default: Hanken Grotesk. Hierarchy comes from scale, weight, rules, and whitespace.
- **Tokens:** `src/styles/global.css` holds the design tokens. Use them for color, type size, and spacing. Reuse or extend the scale before writing a one-off value, and comment any exception. Print styles are exempt.
- **Motion:** optional. Layout and type must work without it. Respect reduced-motion settings.
- **Banned:**
  - Glowing gradients, blur blobs, glassmorphism, and cursor spotlight grids
  - Card soup: sections or items wrapped in rounded, bordered, shadowed boxes
  - Three-column icon feature grids
  - Rows of pill badges for tech stacks
  - Skill bars, percentages, or star ratings

## Copy

- Direct, understated, factual, and engineering-first. Concrete outcomes carry the weight.
- Write the copy itself. No preamble, sign-off, or reference to the request.
- Be brief. Say it once. Cut filler and hedges.
- No em dashes. Use a period, comma, colon, or parentheses. Go easy on colons and semicolons.
- Use the serial comma.
- Headings and titles use title case. Latin honors stay lowercase ("cum laude").
- One-liners take no closing period. Body text keeps normal punctuation.
- No stock AI phrasing ("delve", "seamless", "robust", "leverage", "elevate", "unlock", "dive into", "it's important to note", "whether you're X or Y", "not just X but Y"), rhythmic triplets, rhetorical questions, exclamation marks, or emoji.
- Error and status messages say what happened and what the user can do.

## Validation checklist

### Automated, through `npm run check`

- [ ] Type check, lint, unit tests, and build pass
- [ ] Invalid resume, project, or skill data fails the build
- [ ] Built site and PDF contain no phone numbers, addresses, or unapproved emails
- [ ] Site copy contains no em dashes, banned phrases, or exclamation marks
- [ ] No broken internal links or browser console errors
- [ ] No serious WCAG AA violations
- [ ] `/` is readable and `/resume` is complete with JavaScript disabled
- [ ] No horizontal scroll at 375, 768, 1280, and 1920 px
- [ ] PDF is at most 2 pages, with extracted text in reading order

### Before launch

- [ ] Lighthouse mobile is 95 or higher in all four categories
- [ ] Every interaction works by keyboard, and reduced motion is respected
- [ ] No banned design pattern appears
- [ ] The first screen makes both professions clear
- [ ] All product screens and video use synthetic data
- [ ] The owner confirms every claim, date, and metric

### After deploy

- [ ] `/`, `/resume`, and the PDF load on the live URL
- [ ] Hosting cost is $0/month
