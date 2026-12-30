---
title: "v0.3 Visual Edition: Public Polls and the Funnel Lesson"
primary_topic: "ROY v0.3 visual edition, public polls and funnel lesson"
source_platform: "Claude"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "balanced"
requested_extraction_depth: "not supplied"
source_title: "v0.3 ROY Diagramming"
source_date: "2026-04-20"
source_time_context: "unknown"
source_locator: "not supplied"
retention_decision: "redacted"
source_independence: "pass"
generated_at: "2026-12-30T05:43:28Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# v0.3 Visual Edition: Public Polls and the Funnel Lesson

## Introduction

This chat planned, ran and closed the v0.3 cycle of "The First Diagram Is Usually a Liar": the Visual Edition. It turned a written argument about Return on Your Words (ROY) into an 18-slide diagram comparison deck, four LinkedIn polls and a tie-off post. The durable lesson is that the polls drew views but almost no votes, and that a scoring step that asks a reader to leave the feed is too expensive.

## Extraction profile

- **Requested depth:** not specified
- **Selected depth:** balanced
- **Selection basis:** default
- **Profile changes:** none
- **Focus areas:** decisions, measured results, reusable methods
- **Must preserve:** poll figures and the release sequence
- **Safe exclusions:** none supplied
- **Coverage rule:** turns grouped by work stage; draft copy and site directives compressed to their decisions
- **Not carried forward:** full post, comment and directive drafts (repetitive versions); CSS and HTML snippets (superseded by the live site source); profile links, third-party commenter identity, private workspace links, preview-server and referral links, and employer references (public repository)
- **Source-independence test:** pass

## Coverage accounting

| Material class | Assessed | Retained | Compressed | Omitted with reason | Missing or unavailable | Notes |
|---|---:|---:|---:|---:|---:|---|
| Turns or turn groups | 69 turns | 8 groups | 8 groups | private and third-party details | 12 reply tails | Long assistant replies arrived cut off |
| Rich elements | 9 attachments, links | 0 files | 8 opened and summarized | analytics totals | 1 attachment | Opened in a second pass on December 30, 2026 |
| Decisions and alternatives | all visible | 9 | rest | draft-level wording choices | 0 | |
| Reusable assets | all visible | 4 | directives | code snippets | 0 | |

## Source synopsis

The work ran from April 20 to May 18, 2026. The author wanted a path from v0.2 toward a v1.0 capstone and chose to make v0.3 the existing comparison deck, with reader polls after it. Early in the chat the author caught that a version number needs an article revision, not only a companion artifact. The plan then paired the deck with a site update that added the visual edition, the bracket, a poll schedule and a three-lane scoring model: audience votes, the author's architect assessment, and Council peer review.

The deck was first described as 38 slides. Reading the actual file showed 18 slides: 7 first-pass (V1) diagrams, 8 revised (V2) diagrams and title or transition cards. All copy was corrected to 18.

Four polls ran April 22, 23, 29 and 30. They drew 1,735 impressions and 5 votes (0.29%). The first comments on those polls drew 247 impressions, 14.2% of poll reach. The tie-off framed this as a funnel problem rather than a reach problem. It held Council self-scoring until after the audience had been introduced to the Council (v0.4), so the payoff could land in v0.5.

## Turn ledger

| Turn | Role | Role confidence | Boundary evidence | Content elements | Summary |
|---|---|---|---|---|---|
| T000-T007 | user / assistant | high | role labels | links, attachments | v0.2 traction, roadmap options, deck chosen as v0.3, poll structure, later topic pillars |
| T008-T013 | user / assistant | high | role labels | attachment | Launch schedule; versioning gap found; directives drafted |
| T014-T025 | user / assistant | high | role labels | slide deck | Slide count corrected; content and site directives; deep-linked diagram galleries; per-poll comments |
| T026-T031 | user / assistant | high | role labels | none | Deck first comment under 1,250 characters; poll weekdays corrected; final site directive |
| T032-T039 | user / assistant | high | role labels | links | Cross-surface alignment reviews; private workspace and LinkedIn article could not be verified |
| T040-T048 | user / assistant | high | role labels | analytics screenshot, peer-model text | Poll results, tie-off synthesis with a second model, release sequence |
| T049-T065 | user / assistant | high | role labels | links | Stale "polls are open" copy fixed; private workspace links ordered off the public site |
| T066-T071 | user / assistant | high | role labels | third-party comment | Reply to a reader comment, with a hook into the new v0.4 article section |

## Content element ledger

| Element | Turn | Type | Owner | Fidelity | Source locator | Destination reference | Catalog action |
|---|---|---|---|---|---|---|---|
| E001 | T014 | generated_file | user | metadata-only | 18-slide deck | archive/diagramming-shootout/ in this repository (inferred) | compress |
| E002 | T040 | image | user | referenced-not-supplied | analytics screenshot | figures restated by the user in T043 | retain |
| E003 | T041 | citation | user | text-extracted | second model's tie-off advice | Decisions below | compress |
| E004 | T063 | citation | unknown | text-extracted | reader comment | none | omit-with-reason |
| E005 | T000, T042 | image | user | visually-reviewed | two account analytics screenshots | account-wide totals, not poll results | omit-with-reason |
| E006 | T004, T008 | image | user | visually-reviewed | poll and document upload dialogs | platform limits below | compress |
| E007 | T014 | generated_file | user | hash-matched | attached slide PDF, 18 pages | archive/diagramming-shootout/slides/etch-ai-sketch-using-a-council-to-design-at-velocity-square.pdf | retain |
| E008 | T014 | generated_file | user | text-extracted | three copy-and-paste directives (alignment, social package, site update) | release plan and rubric below | compress |
| E009 | T020 | image | user | visually-reviewed | two marked-up screenshots of the article sidebar (repository and diagram links) | site changes, superseded | omit-with-reason |
| E010 | T014 | unknown | user | unavailable | one image the source no longer provides | none | missing |

## Normalization exceptions

Twelve long assistant replies were cut off by the chat reader, so their endings were not assessed (the first is T007). Eight of nine attached files were opened on December 30, 2026; the ninth is no longer available from the source. Turn numbers follow the source message index, which skips three values.

## Value inventory

| Area | Extracted value | Claim class | Source support |
|---|---|---|---|
| Purpose | Make visual communication inspectable and let readers score it | stated | T016, T041 |
| Context and constraints | LinkedIn poll: 140-character question, 4 options of 30 characters; comment limit 1,250 characters | stated, needs verification | T004, T022 |
| Result | V1 Heat A 602 impressions, 2 votes; V1 Heat B 422, 1; V2 Heat A 346, 1; V2 Heat B 365, 1 | stated | T043 |
| Result | First-comment impressions 78, 79, 58, 32, read as fatigue across the series | stated / inferred | T043, T044 |
| Reasoning | The poll asked for a multi-step evaluation before a one-tap vote | inferred | T040, T041 |
| Architect verdict | Copilot V1 took Round 1 for renderer-level configuration; Claude V2 took Round 2 for keeping revision loops visible | stated | T040, T044 |

The poll figures are the author's own platform readings as typed into the chat. Do not mix them with other test conditions.

### From the attached files

- **Platform limits seen on screen:** poll question 140 characters, 4 options of 30 characters each, 1-week duration selectable; document title 58 characters.
- **Deck identity:** the attached 18-page PDF is byte-identical to the archived square PDF (SHA-256 23a800a1a9d87a8f0f01cf505d90aadeee098b1e254cd0a508241def7ca8c25d).
- **Planned schedule (directive, April 2026):** April 21 deck post; April 22 and 23 V1 heats; April 28 V2 bridge post; April 29 and 30 V2 heats; then the scoring debrief.
- **Planned heats:** V1 A: ChatGPT, Claude, Gemini, Perplexity. V1 B: Copilot, Notion, Replit. V2 A: ChatGPT, Copilot, Gemini, Notion. V2 B: ChatGPT Pro, Claude, Replit, Perplexity. V1 and V2 are separate test conditions.
- **Planned rubric, seven criteria:** first-glance comprehension, semantic fidelity, diagram structure, visual hierarchy, theming discipline, iteration improvement, usefulness as a thinking artifact. No weights were given in the directive.

## Decisions and rationale

1. Ship the deck as v0.3, with polls as the engagement loop. The ROY scorecard moved to a later version.
2. A version bump needs an article revision. A companion deck alone does not earn one.
3. Publish revisions on the website and leave the original LinkedIn article as a historical record. Rationale given: LinkedIn articles could not be edited. That rationale is unverified and the author later updated the LinkedIn article for v0.4 (T070).
4. Route poll readers through deep links on the author's site, then to full-resolution diagrams, so traffic is attributed to the article.
5. Report weak turnout plainly, without apology: the field of diagrams is the durable output and the poll was one lane.
6. Keep the architect verdicts in the tie-off, because earlier posts promised them.
7. Hold Council self-scoring for v0.5. Readers need to meet the Council first.
8. No private workspace links, and no suggestion of access to private material, on the public site.
9. A second model's tie-off draft was merged in. Kept: "The field got attention. The vote did not scale."

Rejected: a 38-slide description (wrong), a weekly all-major-release cadence (quality risk), and posting the pre-results tie-off draft unchanged (it addressed readers who had voted).

## Actionable handoff

- **Current state:** v0.3 was closed and the v0.4 article update had been published when the chat ended on May 18, 2026. Later versions have since shipped; treat this as history.
- **Resume point:** use it as the source record for v0.3 claims.
- **Required context:** the repository publication records under docs/.

| Action | Owner | Status | Dependencies | Evidence or acceptance condition |
|---|---|---|---|---|
| Confirm the scoring-model wording and poll figures on the live article | agent / user | proposed | live site | figures match the table above |

## Reusable methods and assets

- **Three-lane scoring:** audience vote, architect judgment, model peer review. The gap between lanes is the finding.
- **Cross-model drafting:** get a second model's take, contrast the two in a table, merge with stated reasons.
- **Stale-copy sweep after a time-boxed campaign:** search metadata, banners, homepage cards, future-tense paragraphs, tables, calls to action and changelog.
- **Instrument design rule:** put the thing to be judged where the vote is cast.

Lines worth keeping: "The first poll design was a liar too." "Reasons compound. Votes don't."

## Open questions and limits

- Endings of the cut-off replies are unknown.
- One attached image could not be recovered.
- Whether the homepage copy was corrected after T065 is not shown.
- The chat states platform behaviors (poll reach, comment limits, article editing) that need checking before reuse.

## Rehydration test

| Test | Result | Evidence or gap |
|---|---|---|
| A reader can explain the objective without the source platform | pass | Introduction and synopsis |
| Decisions and consequential rationale are recoverable | pass | Decisions 1-9 |
| Current state and next action are unambiguous | pass | Actionable handoff |
| Retained assets are available or missing assets are explicitly cataloged | pass | Element ledger |
| No source account, thread, project, canvas, or connector is a runtime dependency | pass | Self-contained |

- **Overall source-independence result:** pass
- **Blocked capability, if any:** none for history; exact draft wording is not preserved

## Provenance and retention

- **Capture boundary:** 69 messages of an earlier Claude project chat, read through its chat history tool. Project instructions and attachments not supplied.
- **Completeness:** partial
- **Source time context:** April 20 to May 18, 2026
- **Retention decision:** redacted
- **Source caveats:** long replies truncated; assistant statements about live sites were not re-verified
