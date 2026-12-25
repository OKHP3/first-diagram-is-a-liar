# Addendum: second run of the July 24 audit

Added December 25, 2026. The closeout beside this file covers a different run of the same audit prompt. This note records a second run and what it got wrong. Both describe July 2026, not the current project.

## What the second run reported

Purpose CLEAR, `AGENTS.md` and `CLAUDE.md` solid, no files changed.

## Corrections

- It read the `AGENTS.md` patch before that patch was committed. The file it read was 9,965 bytes, the size committed as `def8e9e`. The run started about 55 minutes before the commit (run time inferred from a tool output filename). It did not run `git status`.
- It reported no contradictions. The closeout beside this file records two.
- It attributed a "reviewed 2026-07-20" date to `AGENTS.md`. The date belongs to the technology inventory.
- It did not read git history, so its lifecycle statement rested on the changelog.

## For the next audit

Update the checkout, run `git status` and `git log`, and record the commit SHA audited.

## Still open

`archive/diagramming-shootout/council-brief.md` says the Core Five had the same paid-tier access, while its own table lists Gemini as free tier. The maintainer decides whether to annotate the preserved brief.
