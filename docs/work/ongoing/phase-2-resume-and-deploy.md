# Phase 2: Resume and first deploy

Status: planned
Updated: 2026-12-26

## Read first

`docs/spec.md`, `docs/facts.md`

## Scope

Create the typed, validated data modules for the profile, experience, education, skills, and projects. Build `/resume` with print styles. Generate the PDF at build time and add its checks. Add the deploy workflow. GitHub Pages is unpublished on purpose: turn it on with GitHub Actions as the source, never a branch, which would publish the repo's Markdown files. Confirm `/docs/facts.html` returns 404 after the deploy.

## Needs from the owner

Approval to push, which publishes the site.

## Exit checks

- [ ] `npm run check` passes, the PDF is at most 2 pages, and `/resume` and the PDF load on the live URL

## Progress

Not started. From Phase 1:

- `npm run check` runs in CI through `.github/workflows/check.yml`.
- Pages build to `resume.html`, not `resume/index.html`, so `/resume` loads without a redirect.
- The privacy check reads text files only. Run extracted PDF text through `findPrivateDetails`.
