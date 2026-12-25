# Closeout: August 27 gap review and merge pass

**Date:** December 25, 2026 UTC (December 24, Central).
**Scope:** the Claude Cowork thread that wrote `docs/vision-vs-delivery-gap-review-2026-08-27.md` and later cleared the open pull requests. This is a summary, not a transcript.

## Outcome

- The August gap review is history. Its items shipped through later work. Don't dispatch its plan.
- The Final Cut was published on September 29, 2026. Records are in `docs/final-publication/`.
- All pull requests open at the start of the merge pass were merged or closed.

## Merge pass

| Pull request | Result |
| --- | --- |
| #45 | Merged: stale release docs now record the publication |
| #41 | Merged: `@vitejs/plugin-react` 6.1.2 to 6.3.1 |
| #37 | Merged: `@types/node` 26.6.5 to 26.6.12, `typescript` 7.0.2 to 7.1.2 |
| #35 | Merged: `react` and `react-dom` 19.3.0 to 19.3.1, `@types/react` 19.3.0 to 19.3.4 |
| #47 | Merged: `tailwindcss` and `@tailwindcss/vite` 4.3.3 to 4.3.5 |
| #34 | Closed: superseded by #47 |

#46 merged during the same window from a separate session. It isn't part of this pass.

`main` after the pass was `87d8999`. The Pages deployment for that commit succeeded and the live tutorial loaded.

## Maintenance notes

- `main` requires a branch to be current before it can merge. Take dependency pull requests one at a time: update the branch, wait for checks, merge.
- Dependabot didn't act on `rebase` or `recreate` comments on #34, which it had opened on November 9. The cause wasn't confirmed. The fallback that worked was to regenerate the same bump on current `main` and open a normal pull request.
- When regenerating a bump, edit the version in `package.json` and run `npm install`. Installing with `-D` moves a runtime dependency into `devDependencies`.
- Some older branches have commits that aren't on `main` by hash, but no open pull request. Their file versions reached `main` or were replaced by later ones. Nothing was deleted.

## Start here next time

1. Read `AGENTS.md`.
2. Fetch and record the `main` SHA.
3. Check `docs/final-publication/` before stating publication status.
