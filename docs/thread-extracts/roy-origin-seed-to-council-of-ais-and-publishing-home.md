---
title: "ROY Origin: From the ROI Question to the Council of AIs"
primary_topic: "ROY origin chat, council method and publishing home decision"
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
generated_at: "2026-12-30T05:50:00Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# ROY Origin: From the ROI Question to the Council of AIs

Status: short provenance note, approved by the author for this repository on 2026-12-29 (US Central). Written by hand in the extraction skill's format because the skill's writer script was not available.

## Introduction

This is the chat where "The First Diagram Is Usually a Liar" began. It opened as a question about realistic return on investment, turned that into Return on Your Words (ROY), ran several rounds of model-generated posts and diagrams, named the method a Council of AIs, and settled that the author's website is the canonical home and LinkedIn is distribution.

## Already in the repository

Checked against `archive/` and `docs/` on the default branch by matching lines over 40 characters.

| Source material | Lines already present |
|---|---|
| Five of the six attached files | all |
| The sixth attached file (the post brief with style samples) | 79 of 82 |
| The chat turns themselves (replies and short prompts) | almost none verbatim |

The seed question is also preserved in polished form as `archive/diagramming-shootout/prompts/01-the-seed.md`. Treat the raw drafts and Mermaid sources as already landed.

## Source synopsis

The opening question asked what return is realistic, and what ratio of words to understanding makes a generated picture worth it. The first answer proposed value = (clarity x universality) / words to generate, and a rule that an image fails if it still needs the words to be understood. A linear first diagram was rejected because ideation loops, which produced the "first diagram is usually a liar" line in a later peer draft. The author then compared outputs across several assistants, moved from one post to a short article plus a long "Snyder Cut", and wrote per-model interview sections. In May the chat reviewed and rewrote Claude's own council page in a private workspace.

## Turn ledger

Roles are explicit in the source. Indexes are the source message indexes.

| Turns | Summary |
|---|---|
| 0-1 | Investment framing of the words-to-picture question |
| 2-7 | First post and diagram; author rejects the happy path |
| 8-17 | Peer posts and diagrams judged; hybrid post; origin-story comment |
| 18-23 | Post outgrows its format; v0.1 article now, long cut later |
| 24-27 | Council of AIs named; protoform article brief |
| 29-34 | Claude interview section; council ranking and v0.2 synthesis |
| 35-36 | The seed question asked again |
| 37, 211 | Where to publish |
| 212-215 | Review and first-person rewrite of Claude's council page |

## Content element ledger

| Element | Turn | Type | Fidelity | Catalog action |
|---|---|---|---|---|
| E001-E006 | 8, 10, 12, 16, 31, 33 | attached text files | text-extracted, all read | omit: already archived |
| E007 | 29 | two hosted diagram links | referenced only | omit: see `mermaid-public-links.md` |
| E008 | 212 | private workspace page | referenced only | omit: private |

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
- **Possible repository use:** a short provenance note on how the council method and the publishing-home decision arose. No raw transcript.
- **Next action:** none. The note is the landed form; no raw transcript is kept.

## Claims to check before reuse

- "30 minutes writing, 30 seconds diagramming" is a hook written by a model, not a measurement.
- "60x" and "90% of viewers" are illustrative numbers with no source.
- AutoCAD version and date: the repository uses "early 1990s" because drafts disagree. This chat says AutoCAD 10, about 1991.

## Open questions and limits

- Replies that only linked to rendered artifacts do not include those artifacts.
- The May page rewrite happened in a private workspace and was not re-read.

## Rehydration test

Objective, decisions, current state and next action are recoverable from this file without the source platform. Exact reply wording is not preserved. Result: pass.

## Provenance and retention

- **Capture boundary:** one earlier Claude project chat (42 messages) read through its history tool, plus its six text attachments.
- **Completeness:** partial
- **Retention decision:** redacted. Left out: personal details, private workspace links, third-party profile text and links.
