# Plan

One phase per session. Each phase has a tracker, named `phase-N-*.md`, in `docs/work/ongoing/`. The next phase is the lowest-numbered one there. A phase with no tracker is done.

| Phase | Outcome |
|---|---|
| 0 | Plan, facts, and agent instructions (done, no tracker) |
| 1 | Scaffold and `npm run check` |
| 2 | Resume page, PDF, and first deploy |
| 3 | Visual system and home page |
| 4 | Clinsight: demo script and synthetic data |
| 5 | Clinsight: interactive demo |
| 6 | ResQ Dispatch and Meducation |
| 7 | Full validation and launch |
| 8 | Bilirubin risk chart (optional) |

## Trackers

- Status is `planned`, `active`, `blocked`, or `optional`, and lives only in the tracker.
- Keep Progress to the current state and next action. Replace stale text. Do not keep a diary.
- When every exit check passes, move lasting facts to the doc that owns them, add anything the next phase needs to its tracker (5 lines at most), and delete the finished tracker. Git history keeps it.
- If a phase is too large for one session, finish a working slice and record what remains.
- For work outside the phases, add `YYYY-MM-DD-short-name.md` with the same sections. Small isolated edits need no tracker.
- Trackers are public. Private notes go in `LOCAL.md`.
