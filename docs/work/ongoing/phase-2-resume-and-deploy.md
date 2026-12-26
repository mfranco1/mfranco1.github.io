# Phase 2: Resume and first deploy

Status: active
Updated: 2026-12-27

## Read first

`docs/spec.md`, `docs/facts.md`

## Scope

Create the typed, validated data modules for the profile, experience, education, skills, and projects. Build `/resume` with print styles. Generate the PDF at build time and add its checks. Add the deploy workflow. GitHub Pages is unpublished on purpose: turn it on with GitHub Actions as the source, never a branch, which would publish the repo's Markdown files. Confirm `/docs/facts.html` returns 404 after the deploy.

## Needs from the owner

Approval to push, which publishes the site.

## Exit checks

- [ ] `npm run check` passes, the PDF is at most 2 pages, and `/resume` and the PDF load on the live URL

## Progress

Built and passing locally: data modules, `/resume`, the PDF, its checks, and the deploy job in `.github/workflows/check.yml`.

Next, once the owner approves: enable GitHub Pages with GitHub Actions as the source, push to `main`, then confirm on the live URL that `/resume` and `/marcelino-franco-resume.pdf` load and `/docs/facts.html` returns 404.
