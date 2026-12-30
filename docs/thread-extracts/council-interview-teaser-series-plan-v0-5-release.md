---
title: "v0.5 ROY Diagramming: the Council interview teaser series"
primary_topic: "Council interview teaser series plan for the v0.5 release"
source_platform: "Claude"
capture_mode: "export-excerpt"
completeness: "complete"
extraction_depth: "balanced"
requested_extraction_depth: "not supplied"
source_title: "v0.5 ROY Diagramming"
source_date: "2026-05-16"
source_time_context: "unknown"
source_locator: "not supplied"
retention_decision: "redacted"
source_independence: "pass"
generated_at: "2026-12-30T05:43:48Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# v0.5 ROY Diagramming: the Council interview teaser series

## Introduction

This May 2026 conversation turned the v0.5 release of The First Diagram Is Usually a Liar into a plan for a short LinkedIn series: one compressed "interview teaser" per model, each sending readers to the full interview on overkillhill.com. It also set the post anatomy, length targets and candidate hooks. The series as planned has no publication record. One combined v0.5 post was published on 2026-09-28 instead.

## Extraction profile

- **Selected depth:** balanced
- **Selection basis:** default, matched across the sibling ROY extracts
- **Not carried forward:** tool-progress chatter, repeated page lists, private workspace links, and personal details
- **Source-independence test:** pass

## Coverage accounting

| Material class | Assessed | Retained | Compressed | Omitted with reason | Missing or unavailable | Notes |
|---|---:|---:|---:|---:|---:|---|
| Messages | 14 | 13 | 0 | 0 | 0 | The other message carried only an attached filing prompt, which is instruction, not content |
| Rich elements | 1 attachment | 0 | 0 | 1 | 0 | The filing prompt holds private workspace links |

## Source synopsis

Jamie opened with v0.4 done and v0.5 next, and raised whether to acknowledge Mermaid in it (stated). The assistant judged the v0.5 draft ready and recommended a one-sentence acknowledgment. Jamie rejected it: Mermaid had already had its feature in v0.2, Notion would get v0.6 and Replit v0.7, and v0.5 would be about the individual council members, adding 500 to 800 words to the article (stated).

The assistant found that the v0.5.1 to v0.5.5 pages were thread records with interview answers, not finished posts. At Jamie's request it then moved older v1.0 material into the v0.5.x, v0.6 and v0.7 planning pages (assistant-reported; the edits were not re-verified for this extract). Jamie expected the series to run two to three weeks and to draw more engagement than any other part of the campaign (stated, a forecast, never measured here).

Jamie then set the format: posts kept well under the 3,000-character cap, a hook up front, what came before and what comes next, and a deep link to that model's full interview on the website, like a broadcaster teasing a long sit-down interview.

## Turn ledger

| Turn | Role | Role confidence | Summary |
|---|---|---|---|
| 0-1 | user, assistant | high | v0.5 readiness review and the Mermaid acknowledgment question |
| 2-3 | user, assistant | high | v0.5 scoped to the council members; status of the v0.5.x pages |
| 4-5 | user, assistant | high | Cadence and model order |
| 6-7 | user, assistant | high | Migration of older v1.0 material into the planning pages |
| 8-9 | user, assistant | high | Engagement forecast and series attrition risk |
| 10-11 | user, assistant | high | Teaser format, length, deep links, hooks |
| 12-13 | user, assistant | high | A filing request; the assistant began it, and no record for this conversation was found afterwards |

## Content element ledger

| Element | Turn | Type | Owner | Fidelity | Destination reference | Catalog action |
|---|---|---|---|---|---|---|
| E001 | 12 | file | user | verbatim | not carried (private links) | omit-with-reason |
| E002 | 1-7 | tool_event | assistant | description-only | summarized above | compress |
| E003 | 11 | citation | assistant | text-extracted | Length figures, below | retain |

## Normalization exceptions

The export carries no tool results, so what the assistant read or changed is reported, not verified. The last message stops partway through the filing work.

## Value inventory

| Area | Extracted value | Claim class | Source support |
|---|---|---|---|
| Purpose | Make the model interviews the readable, shareable layer of v0.5 | stated | turns 2, 10 |
| Reusable asset | Teaser post anatomy (below) | proposal | turn 11 |
| Reusable asset | Order: ChatGPT, Perplexity, Copilot, Gemini, Claude, outro | proposal, never confirmed | turn 5 |
| Constraint | Keep the comparison unbiased; do not stack or play favorites | stated | turn 8 |
| Risk | Readers who do not know a series is running drop off between posts | proposal | turn 9 |

### Teaser post anatomy (proposed by the assistant)

1. Hook: the model's sharpest line, readable before the "see more" cut.
2. Series signal: which post this is, out of how many.
3. Teaser body: what the model tried to solve, one surprise, one open question.
4. Redirect: the full interview, linked to that model's section.
5. Breadcrumb: previous post and next post.

Target length: 1,300 to 1,800 characters.

### Length figures, rechecked 2026-12-30

- [AuthoredUp](https://authoredup.com/blog/linkedin-character-limit) reports, from 372,126 personal-profile posts (September 2025 to February 2026), a sweet spot of 1,301 to 2,500 characters with 27% higher engagement than posts under 400 characters, and a cut of about 210 characters on desktop and 140 on mobile. The same page says a second check against each author's usual reach shrank the gaps between lengths to a few percent. The original conversation did not mention that caveat.
- The 3,000-character cap was attributed in the conversation to LinkedIn Help. That page could not be fetched on this pass, so treat the citation as unre-verified.

### Hook candidates checked against the public archive

The conversation called all five "verbatim". They are not all exact.

| Model | Proposed hook | Check |
|---|---|---|
| ChatGPT | "It was solid. But Copilot's entry was cleaner as a contest piece." | Punctuation changed: the source reads "It was solid, but ..." |
| Claude | "The group evaluated Round 1. V2 is Round 2. Those are different competitions." | Matches |
| Perplexity | "The best-of is the most complete artifact. It is not the most useful one." | **Altered meaning.** The interview says "It is not necessarily the most useful one for someone who just wants to understand how to evaluate whether a diagram earns its space." |
| Copilot | "I don't think mine are better. I think they are less polite." | Contraction added: the source reads "I do not think" |
| Gemini | "Claude built a masterpiece. I built a machine." | Punctuation changed: the source uses a semicolon |

The [v0.5 catch-up release packet](https://github.com/OKHP3/first-diagram-is-a-liar/blob/main/docs/linkedin/catch-up/v0.5-release.md) states that the published interview summaries are paraphrased composites, not verbatim transcripts. Do not publish these hooks as quotes without that framing.

## Decisions and rationale

| Decision | Rationale | Status |
|---|---|---|
| No Mermaid acknowledgment in v0.5 | Mermaid already had its feature | Decided by Jamie |
| Notion is v0.6, Replit is v0.7 | Notion was not in the direct comparison; Replit joined late and outgrew the exercise | Decided by Jamie |
| v0.5 posts feature individual members | v0.4 already explained the council | Decided by Jamie |
| Teasers link to full interviews on the website | Keeps posts short and sends traffic to the site | Decided by Jamie |

## Reusable methods and assets

The teaser post anatomy, the length target and the hook check above. The method worth keeping: check every pull quote against its source before calling it verbatim.

## Actionable handoff

- **Current state:** The [publication record](https://github.com/OKHP3/first-diagram-is-a-liar/blob/main/docs/linkedin/catch-up/publication-record.md) shows one v0.5 post and first comment on 2026-09-28. No record of a 0.5.0 to 0.5.6 series was found. The current article page keeps a `#model-interviews` anchor, has no per-model anchors, and none of the five hook lines appears in it.
- **Resume point:** Treat the series as unrun. Reviving it is a new content decision, not leftover work.

| Action | Owner | Status | Dependencies | Evidence or acceptance condition |
|---|---|---|---|---|
| Decide whether to run the teaser series after the Final Cut | user | proposed | none | Yes or no recorded |
| If yes, choose where full interviews live and add per-model anchors | agent | blocked | the decision above | Each link lands on its interview |

## Open questions and limits

- Which interviews would be the long form now that the Final Cut replaced the v0.5 article (unresolved).
- Post order and cadence were never confirmed (unresolved).
- Engagement expectations were never tested (unknown).

## Rehydration test

| Test | Result | Evidence or gap |
|---|---|---|
| Objective explainable without the source | pass | Introduction and synopsis |
| Decisions and rationale recoverable | pass | Decisions table |
| Current state and next action unambiguous | pass | Actionable handoff |
| Assets available or missing ones cataloged | pass | Element ledger |
| No source account or connector needed | pass | Public links only |

- **Overall source-independence result:** pass, self-checked by the author of this extract

## Provenance and retention

- **Capture boundary:** all 14 messages of one Claude conversation, plus checks against the public repositories and the cited web page on 2026-12-30.
- **Completeness:** complete for the messages; tool results from the original run were not available.
- **Source time context:** 2026-05-16 to 2026-05-17, with a filing request on 2026-12-24.
- **Retention decision:** public-safe after redaction.
