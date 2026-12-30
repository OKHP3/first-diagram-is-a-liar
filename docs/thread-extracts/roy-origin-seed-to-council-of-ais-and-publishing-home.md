---
title: "ROY Origin: From the ROI Question to the Council of AIs"
primary_topic: "ROY origin seed to Council of AIs and publishing home"
source_platform: "Claude"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "balanced"
requested_extraction_depth: "not supplied"
source_title: "Realistic investment returns and ROI expectations"
source_date: "2026-03-10"
source_time_context: "2026-03-10 to 2026-05-20"
source_locator: "not supplied"
retention_decision: "redacted"
source_independence: "pass"
generated_at: "2026-12-30T07:26:32Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# ROY Origin: From the ROI Question to the Council of AIs

## Introduction

This is the chat where "The First Diagram Is Usually a Liar" began. It opened as a question about realistic return on investment, turned that into Return on Your Words (ROY), ran several rounds of model-generated posts and diagrams, named the method a Council of AIs, and settled that the author's website is the canonical home and LinkedIn is distribution.

## Extraction profile

- **Requested depth:** not specified
- **Selected depth:** balanced
- **Selection basis:** default
- **Profile changes:** none
- **Focus areas:** origin of ROY, the council method, the publishing home
- **Must preserve:** decisions and unverified-claim warnings
- **Safe exclusions:** raw transcript
- **Coverage rule:** turns grouped by work stage; drafts already in the archive are not repeated
- **Not carried forward:** raw transcript, repeated draft text, personal details, private workspace links, third-party profile text
- **Source-independence test:** pass

Extractor: `okhp3-thread-extract-claude` 2.1.0. Project context: not supplied. Artifact versions: referenced only.

## Coverage accounting

| Material class | Assessed | Retained | Compressed | Omitted with reason | Missing or unavailable | Notes |
|---|---:|---:|---:|---:|---:|---|
| Turns or turn groups | 42 messages | 0 verbatim | 9 groups | raw text | rendered artifacts | Grouped in the turn ledger |
| Rich elements | 9 | 0 | 0 | 8 | 1 | See the element ledger |
| Decisions and alternatives | all visible | 3 | rest | draft wording | 0 | |
| Reusable assets | all visible | 4 | 0 | draft text | 0 | |

## Source synopsis

The opening question asked what return is realistic, and what ratio of words to understanding makes a generated picture worth it. The first answer proposed value = (clarity x universality) / words to generate, and a rule that an image fails if it still needs the words to be understood. A linear first diagram was rejected because ideation loops, which produced the "first diagram is usually a liar" line in a later peer draft. The author then compared outputs across several assistants, moved from one post to a short article plus a long "Snyder Cut", and wrote per-model interview sections. In May the chat reviewed and rewrote Claude's own council page in a private workspace.

### Already in the repository

Checked against `archive/` and `docs/` on the default branch by matching lines over 40 characters.

| Source material | Lines already present |
|---|---|
| Five of the six attached files | all |
| The sixth attached file (the post brief with style samples) | 79 of 82 |
| The chat turns themselves (replies and short prompts) | almost none verbatim |

The seed question is also preserved in polished form as `archive/diagramming-shootout/prompts/01-the-seed.md`. Treat the raw drafts and Mermaid sources as already landed.

## Turn ledger

Indexes are the source message indexes.

| Turn | Role | Role confidence | Boundary evidence | Content elements | Summary |
|---|---|---|---|---|---|
| 0-1 | user / assistant | high | role labels | none | Investment framing of the words-to-picture question |
| 2-7 | user / assistant | high | role labels | none | First post and diagram; author rejects the happy path |
| 8-17 | user / assistant | high | role labels | E001-E004 | Peer posts and diagrams judged; hybrid post; origin-story comment |
| 18-23 | user / assistant | high | role labels | none | Post outgrows its format; v0.1 article now, long cut later |
| 24-27 | user / assistant | high | role labels | none | Council of AIs named; protoform article brief |
| 29-34 | user / assistant | high | role labels | E005-E007 | Claude interview section; council ranking and v0.2 synthesis |
| 35-36 | user / assistant | high | role labels | none | The seed question asked again |
| 37, 211 | user / assistant | high | role labels | none | Where to publish |
| 212-215 | user / assistant | high | role labels | E008-E009 | Review and first-person rewrite of Claude's council page |

## Content element ledger

| Element | Turn | Type | Owner | Fidelity | Source locator | Destination reference | Catalog action |
|---|---|---|---|---|---|---|---|
| E001-E004 | 8, 10, 12, 16 | file | user | text-extracted | attached text files | `archive/` | omit-with-reason |
| E005-E006 | 31, 33 | file | user | text-extracted | attached text files | `archive/` | omit-with-reason |
| E007 | 29 | citation | user | referenced-not-supplied | two hosted diagram links | `archive/diagramming-shootout/mermaid-public-links.md` | omit-with-reason |
| E008 | 212 | citation | user | referenced-not-supplied | private workspace page | none, private | omit-with-reason |
| E009 | 7, 13, 17 | artifact | assistant | unavailable | rendered diagrams | none | flag-missing |

## Normalization exceptions

Some replies only linked to rendered artifacts, which the history read did not include (E009). Message indexes are not contiguous.

## Value inventory

| Value | Claim class |
|---|---|
| Fit test: if the viewer still needs the words to decode the image, the image was overhead | proposal |
| The form of a diagram must match its argument: a clean path cannot illustrate messy iteration | stated |
| Three deliverables have three jobs: article carries narrative, post carries velocity, comment carries identity and replies. Do not score them as one | stated (assistant), accepted in later work |
| Role split: council is the body, counsel is what it gives, the human convenes and decides | stated |
| Interview method: each model explains its own diagrams, then is pushed to say whether it would break from the group's pick | stated |
| Figures of speech from this author are load-bearing: "Snyder Cut" means complete, not padded | stated |

## Decisions and rationale

1. Publish short first, then the full cut at the same address, so the link keeps working and the revision is its own post.
2. The website is the canonical copy and LinkedIn is distribution, because the author controls the website. Proposed in the chat; later releases followed it.
3. Proposed linking rule: the site links only to LinkedIn profile or company pages, never back to LinkedIn articles. Whether it still applies is unknown.

## Actionable handoff

- **Current state:** history. The Final Cut was published on 2026-09-29.
- **Resume point:** read the final publication record before reusing anything here.
- **Next action:** none. The note is the landed form; no raw transcript is kept.
- **Required context:** `docs/final-publication/publication-record.md`.

| Action | Owner | Status | Dependencies | Evidence or acceptance condition |
|---|---|---|---|---|
| Check the site-to-LinkedIn linking rule before reusing it | user | proposed | none | the author confirms or drops it |

## Reusable methods and assets

- **Fit test:** if the viewer still needs the words to decode the image, the image was overhead.
- **Form matches argument:** check that the diagram's shape shows what the text claims.
- **Three jobs:** score article, post and comment separately.
- **Council interview:** each model explains its own diagrams, then says whether it would break from the group's pick.

## Open questions and limits

- Replies that only linked to rendered artifacts do not include those artifacts.
- The May page rewrite happened in a private workspace and was not re-read.

### Claims to check before reuse

- "30 minutes writing, 30 seconds diagramming" is a hook written by a model, not a measurement.
- "60x" and "90% of viewers" are illustrative numbers with no source.
- AutoCAD version and date: the repository uses "early 1990s" because drafts disagree. This chat says AutoCAD 10, about 1991.

## Rehydration test

| Test | Result | Evidence or gap |
|---|---|---|
| A reader can explain the objective without the source platform | pass | Introduction and synopsis |
| Decisions and consequential rationale are recoverable | pass | Decisions 1-3 |
| Current state and next action are unambiguous | pass | Actionable handoff |
| Retained assets are available or missing assets are explicitly cataloged | pass | Element ledger |
| No source account, thread, project, canvas, or connector is a runtime dependency | pass | Self-contained |

- **Overall source-independence result:** pass
- **Blocked capability, if any:** none for history; exact reply wording is not preserved

## Provenance and retention

- **Capture boundary:** one earlier Claude project chat (42 messages) read through its history tool, plus its six text attachments.
- **Completeness:** partial
- **Retention decision:** redacted. Left out: personal details, private workspace links, third-party profile text and links.
- **Approval:** short provenance note, approved by the author for this repository on 2026-12-29 (US Central).
- **Source time context:** 2026-03-09 to 2026-05-20 (US Central)
- **Source caveats:** history read, not an export; assistant statements were not re-verified
