---
title: "V0.4 ROY Diagramming: Council Release Extract"
primary_topic: "v0.4 Council release method, corrections and current status"
source_platform: "Claude"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "balanced"
requested_extraction_depth: "not supplied"
source_title: "V0.4 ROY Diagramming"
source_date: "2026-05-15"
source_time_context: "unknown"
source_locator: "not supplied"
retention_decision: "redacted"
source_independence: "pass"
generated_at: "2026-12-30T05:43:45Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# V0.4 ROY Diagramming: Council Release Extract

## Introduction

This chat produced the v0.4 Council layer of The First Diagram Is Usually a Liar: article sections, post and comment drafts, two website change directives, a three-page draft merge, and a passage on Perplexity's Model Council. The v0.4 and v0.5 releases have since been replaced on the website by the Final Cut. What stays useful is the release method, the verification lessons and a list of claims that were wrong.

## Extraction profile

- **Requested depth:** not specified
- **Selected depth:** balanced
- **Selection basis:** default
- **Profile changes:** none
- **Focus areas:** reusable method, corrections, current status
- **Must preserve:** corrections to claims made in the chat
- **Safe exclusions:** progress notes, repeated sends, option menus, full directive and draft text
- **Coverage rule:** turns are grouped by topic. Drafts and directives are summarized, not reproduced.
- **Not carried forward:** private workspace locators, personal details, unneeded third-party names
- **Source-independence test:** pass for purpose, decisions, corrections and outcomes. Blocked for word-for-word directive text.

## Coverage accounting

| Material class | Assessed | Retained | Compressed | Omitted with reason | Missing or unavailable | Notes |
|---|---:|---:|---:|---:|---:|---|
| Turn groups | 8 | 7 | 7 | 1 | 0 | Group T008 is the December capture run |
| Attachments | 4 | 3 | 3 | 1 | 0 | Opened 2026-12-30 |
| Corrections | 7 | 7 | 0 | 0 | 0 | |
| Reusable methods | 5 | 5 | 5 | 0 | 0 | |

Some long assistant turns were cut off when read. This pass builds on an earlier capture of the same chat made 2026-12-24 to 25, which read all text turns.

## Source synopsis

Jamie asked to move the article from v0.3 to v0.4. v0.3 had been mostly pictures: the slide deck, diagrams and polls. v0.4 returned to prose and explained why a council of AIs was used instead of one model. Claude drafted five sections (why one model is not enough, the manual process, co-opetition and platform features, why each seat existed, what the synthesis produced), a LinkedIn post, a comment, and exact-string directives for Replit covering the article and homepage card. A second directive from another assistant had also been applied, so the page briefly carried two copies of the sections. The duplicate was removed the same evening. Claude then merged three near-duplicate draft pages and added a Model Council passage.

## Turn ledger

| Turn | Role | Role confidence | Boundary evidence | Content elements | Summary |
|---|---|---|---|---|---|
| T001 (messages 0-9) | user / assistant | high | structured roles | E001 | Scope of v0.4 and the release system |
| T002 (10-15) | user / assistant | high | structured roles | E001 | Drafts and working page edits |
| T003 (16-27) | user / assistant | high | structured roles | E002 | Website directives, reading time, poll dates |
| T004 (28-37) | user / assistant | high | structured roles | E002, E001 | Live checks, disagreement between assistants, duplicate removal |
| T005 (38-43) | user / assistant | high | structured roles | E003 | Draft merge and loss check |
| T006 (44-47) | user / assistant | high | structured roles | E004 | Model Council passage |
| T007 (48-49) | user / assistant | high | structured roles | E003 | Post, comment and cross-link fixes |
| T008 (50-53) | user / assistant | high | structured roles | none | Earlier capture of this chat |

## Content element ledger

| Element | Turn | Type | Owner | Fidelity | Source locator | Destination reference | Catalog action |
|---|---|---|---|---|---|---|---|
| E001 | T001 | file | user | text-extracted | pasted copy of the published v0.3 article (message 4) | LinkedIn article linked in `docs/linkedin/catch-up/publication-record.md` | compress |
| E002 | T003 | generated_file | assistant | description-only | directive text in chat | website commits listed below | compress |
| E003 | T005 | generated_file | assistant | description-only | private working drafts | published Final Cut in this repository | omit-with-reason |
| E004 | T006 | citation | assistant | metadata-only | https://www.perplexity.ai/hub/blog/introducing-model-council | value inventory | retain |
| E005 | T002 | file | user | text-extracted | pasted working draft of v0.4 with a covering note (message 10) | decisions, reusable assets and limits below | compress |
| E006 | T004 | file | user | text-extracted | another assistant's recheck of the live site (message 32) | decisions and limits below | compress |
| E007 | T008 | file | user | text-extracted | the December capture instruction (message 50) | none | omit-with-reason: an instruction for the capture run, with private locators |

## Normalization exceptions

Some long assistant turns were truncated in the read used for this pass. Authorship of individual lines in the pre-existing v0.4 draft is unknown because several tools edited it. The four attachments were opened on 2026-12-30.

## Value inventory

| Area | Extracted value | Claim class | Source support |
|---|---|---|---|
| Purpose | Ship v0.4: the story of why a council | stated | T001 |
| Release system | Article grows 500 to 800 words per version; post about 1,200 characters covering only the change; comment 400 to 800 characters | stated | T001 |
| v0.4 scope | Introduce the council and co-opetition: why more than one model, not how the members scored | stated | E005 |
| Authority | The website is the public source and the place to send readers | stated | T003 |
| Reusable assets | Release system, directive structure, live-page check, merge check, reading-time check | stated / inferred | T003 to T005 |

## Decisions and rationale

- The LinkedIn article is the main artifact. Posts, comments and polls serve it.
- v0.4 returns to prose.
- v0.4 introduces the council. Council scoring and member interviews belong to v0.5 (stated in E005 and repeated in E006).
- Website directives must be long, step by step and self-checking. A short brief left too much room to wander.
- Poll dates run to the last close (May 7), not the last launch (April 30).
- One working v0.4 draft, with duplicates removed.

## Actionable handoff

- **Current state:** v0.4 work is complete and superseded. LinkedIn v0.4 and v0.5 were published 2026-09-28 with different, more careful copy (see `docs/linkedin/catch-up/publication-record.md`). The website moved to the Final Cut on 2026-09-29 (see `docs/final-publication/publication-record.md`).
- **Resume point:** start from the Final Cut, not from v0.4.
- **Required context:** the corrections under Open questions and limits.

| Action | Owner | Status | Dependencies | Evidence or acceptance condition |
|---|---|---|---|---|
| none | | | | |

## Reusable methods and assets

**Exact-string website directive.** Control block, scope, preflight strings, numbered find and replace changes with a check each, live checks, do-not-touch list, commit message, escalation rule. Name one owner for the change. In preflight, list current headings and look for the same topic under another name, and record the starting commit.

**Live-page check.** Request the served page and search for exact strings, confirm the commit and its time, test that old text is gone, and list every heading in order. If a result says nothing changed, suspect the fetched copy first.

**Draft merge check.** Compare sentence by sentence by script, mark each unmatched sentence keep, replaced or drop, and show the list before deleting.

**Reading time.** Count visible words from the real HTML and divide by 200. Stop if the count is zero. Recount each version.

**Council wording worth keeping.** "A council is the body. Counsel is the output." Also the cut opening: "That was not the plan. It started as impatience." It comes from a shared working draft, so line authorship is unknown.

## Open questions and limits

Claims made in the chat that were wrong:

| Claim | What the evidence shows |
|---|---|
| Model Council did not exist when the experiment ran | It launched 2026-02-05. The diagram exports are dated 2026-03-18. |
| Perplexity hides the disagreement | Its announcement describes showing where models agree and differ. |
| "Surface blind spots any single model might have" is Perplexity's wording | It came from a third-party article. Do not quote it. |
| About 7,380 visible words and a 35-minute read | Typed guesses. A later git count gave about 8,400 words, 42 minutes. |
| None of the 17 website changes were made | They had been committed more than an hour earlier. |
| The repository lagged the live site | The commits were already there. |
| The merged draft lost nothing | It dropped the council opening and, until restored, other lines. |

Two points from the attachments:

- The supplied v0.4 draft said no single submission beat the synthesized result and that the winning diagram came out of the comparison. Treat that as unverified. The publication record bounds the synthesis language and asserts no overall Council winner.
- The other assistant's recheck (E006) listed a different set of v0.4 section headings as required fixes. That fits how two sets of sections came to sit on the page (inferred). It also flagged a real contradiction about whether scoring belonged to v0.4 or v0.5.

Safe wording for the Model Council point: the work was done by hand. Do not say first, before, or did not exist.

Website commits in `OKHP3/overkill-hill`, confirmed present 2026-12-29: `f509590e`, `3ca99b4d`, `1751ae98`, `c63bcd19`, `44815d94`, and `1ed17e9a` (Final Cut).

The word counts and the Model Council dates come from the earlier capture and were not rechecked in this pass.

## Rehydration test

| Test | Result | Evidence or gap |
|---|---|---|
| A reader can explain the objective without the source platform | pass | Introduction and synopsis |
| Decisions and consequential rationale are recoverable | pass | Decisions section |
| Current state and next action are unambiguous | pass | Actionable handoff |
| Retained assets are available or missing assets are explicitly cataloged | pass | E001 to E007 |
| No source account, thread, project, canvas, or connector is a runtime dependency | pass | Methods are written out here |

- **Overall source-independence result:** pass
- **Blocked capability, if any:** the word-for-word website directives cannot be reconstructed. Their effect is in the listed commits.

## Provenance and retention

- **Capture boundary:** the V0.4 ROY Diagramming chat, 2026-05-15 to 2026-05-18, plus the December capture turns and its four attachments
- **Completeness:** partial
- **Source time context:** 2026-05-15 to 2026-05-18, Central
- **Retention decision:** redacted
- **Source caveats:** truncated long turns, older tool results cleared from the source chat
