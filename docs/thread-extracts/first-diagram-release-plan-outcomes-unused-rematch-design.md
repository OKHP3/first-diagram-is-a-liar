---
title: "First Diagram Release Plan and Rematch Design"
primary_topic: "First Diagram release plan, outcomes, and unused rematch design"
source_platform: "Claude"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "balanced"
requested_extraction_depth: "balanced"
source_title: "V1.0 ROY Diagramming Roadmap"
source_date: "2026-05-17 to 2026-12-25"
source_time_context: "America/Chicago"
source_locator: "withheld (private chat)"
retention_decision: "public-safe"
source_independence: "pass"
generated_at: "2026-12-30T07:28:27Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# First Diagram Release Plan and Rematch Design

## Introduction

On May 17, 2026 Jamie dictated the release plan for the First Diagram series, from v0.4 through the v1.0 close. The series finished on September 29 with a different v0.8 and v0.9. One idea was never used: rerun the experiment the way Jamie would run it today.

## Extraction profile

- **Requested depth:** balanced, to match the sibling extracts
- **Selected depth:** balanced
- **Selection basis:** explicit request
- **Profile changes:** none
- **Focus areas:** the plan, its outcome, the unused idea
- **Must preserve:** Jamie's rematch conditions
- **Safe exclusions:** filing procedure and private links
- **Coverage rule:** plan, outcomes and corrections individually; filing procedure omitted
- **Not carried forward:** capture instruction text, workspace routing, private links
- **Source-independence test:** pass

## Coverage accounting

| Material class | Assessed | Retained | Compressed | Omitted with reason | Missing or unavailable | Notes |
|---|---:|---:|---:|---:|---:|---|
| Turns | 6 | 3 | 1 | 2 | 0 | T003 is procedure, T005 is empty |
| Rich elements | 5 | 1 | 1 | 3 | 0 | See E001 to E005 |
| Decisions and alternatives | 4 | 4 | 0 | 0 | 0 | |
| Reusable assets | 2 | 2 | 0 | 0 | 0 | Model-name check, rematch questions |

## Source synopsis

Jamie named the project hub as the complete plan feeding the website, the article, the slide deck, comments, polls and posts, and dictated what ships in each version. The assistant read the hub and two article pages and played the plan back as a table. On December 24 and 25 the chat was captured and checked against what had happened.

## Turn ledger

| Turn | Role | Role confidence | Boundary evidence | Content elements | Summary |
|---|---|---|---|---|---|
| T001 | user | high | structured sender field | E001 | May 17: dictated release plan, v0.3 status through v1.0 |
| T002 | assistant | high | structured sender field | E002 | May 17: status summary and release table |
| T003 | user | high | structured sender field | E003 | Dec 24: attached capture instruction |
| T004 | assistant | high | structured sender field | none | Dec 24: acknowledged and started |
| T005 | user | high | structured sender field | none | Dec 25: empty message |
| T006 | assistant | high | structured sender field | E004, E005 | Dec 25: capture receipt |

## Content element ledger

| Element | Turn | Type | Owner | Fidelity | Source locator | Destination reference | Catalog action |
|---|---|---|---|---|---|---|---|
| E001 | T001 | citation | user | referenced-not-supplied | private project hub link | withheld | omit-with-reason |
| E002 | T002 | tool_event | assistant | description-only | page reads narrated in the reply; results not exported | Source synopsis | compress |
| E003 | T003 | file | user | verbatim | text attachment, 148 lines, read in full | none: filing procedure | omit-with-reason |
| E004 | T006 | citation | assistant | referenced-not-supplied | private workspace links | withheld | omit-with-reason |
| E005 | T006 | citation | assistant | text-extracted | public repository and news links | cited below | retain |

## Normalization exceptions

T005 has no text. "LOM" in T001 reads as LLM (dictation). The export does not show tool results, so completeness is partial. No reply was cut off.

## The plan against what happened

| Version | Planned on May 17 | Outcome as recorded December 24 |
|---|---|---|
| v0.3 | Finished and current everywhere (stated) | No later work found |
| v0.4 | Website live; LinkedIn update May 19 | Unresolved, see below |
| v0.5 | Within a week of v0.4, parts 0.5.0 to 0.5.6 | LinkedIn received v0.5 on September 28 |
| v0.6 | Notion focus | Published on that topic |
| v0.7 | Replit focus | Published on that topic, September 28 |
| v0.8 | What Jamie would do differently today: rerun the exercise | Not run. v0.8 shipped as Mermaid Theme Builder |
| v0.9 | Mermaid gaps when creating and publishing diagrams from LLM platforms, plus Jamie's tools | Split: styling became v0.8, BPMN for Mermaid became v0.9 |
| v1.0 | Close the effort | Final Cut published September 29 |

## Value inventory

| Area | Extracted value | Claim class | Source support |
|---|---|---|---|
| Purpose | Set out the release plan for the whole series | stated | T001 |
| Context and constraints | One project hub feeds every public surface | stated | T001 |
| Reasoning and alternatives | A rematch under today's conditions, never run | stated | T001 |
| Decisions and outcomes | Series closed with a different v0.8 and v0.9 | inferred | T006 and the publication record |
| Reusable assets | Model-name check, rematch design questions | proposal | T002, T006 |

### Rematch design (stated by Jamie, parked)

Rerun the exercise using:

- MCP connectors.
- Notion as a data source.
- The most advanced model available on each platform. In May 2026 that meant GPT-5.5, Opus 4.7, and the top Perplexity and Gemini models.

Jamie's words:

> what would I do different if I were to do it today

The repository's [rematch outline](../../archive/notion-captures/article-v0.8.md) records the idea: the same eight prompts under cleaner conditions. The dictation adds the connector and data-source conditions.

A rematch is a new test condition. Its results must not be merged into the original ranking.

### Original intent for v0.9 (stated, superseded)

> highlight of the gaps that I have found in the mermaid system when publishing and posting and creating diagrams from the LOM platforms and the tools that I am working on to make that experience better

## Decisions and rationale

- The May schedule is history. It is kept for lineage, not as work to do.
- The December capture recommended leaving the rematch parked: the series is closed, and a rerun only earns its space as its own article with every model and plan recorded (proposal, not a decision by Jamie).
- The assistant's May reply also said v0.3 had no open items, which only repeated Jamie's statement, and that no v0.6 to v1.0 pages existed, which the December check found wrong. Do not reuse either.

## Actionable handoff

- **Current state:** capture complete, no committed work
- **Resume point:** Jamie's answer on the rematch
- **Required context:** this file and the publication record

| Action | Owner | Status | Dependencies | Evidence or acceptance condition |
|---|---|---|---|---|
| Decide whether the rematch is a new piece or a research note | user | proposed | none | A recorded decision |
| If it runs, record model, plan, connectors and data sources per run | unknown | proposed | decision above | Each entry carries all four |

## Reusable methods and assets

### Model-name check

T002 read the dictated "GPT 55 and Op. 47" as GPT-5 and o4. The intended models were GPT-5.5 and Opus 4.7 (inferred, high confidence; see [Fortune](https://fortune.com/2026/04/23/openai-releases-gpt-5-5/) and [Gigazine](https://gigazine.net/news/20260424-openai-gpt-5-5)).

1. Treat an unfamiliar model name in dictation as possibly newer than your training.
2. Check the vendor's current releases before "correcting" it.
3. If it can't be checked, keep the user's wording and flag it.

### Settle before any rematch (proposals from December 25, not accepted)

| Issue | Why it matters | Proposal |
|---|---|---|
| The older outline says auto mode; the dictation says most advanced model | Auto lets the platform pick | Name and record the exact model on every run |
| New models and new tooling change together | Improvement cannot be attributed | Two passes: same prompts on new models, then add connectors and Notion |
| Access differed in the first run: Gemini was on a free tier, the other four core platforms paid | Unequal conditions | Record plan, model, connectors and date for each entry |

## Open questions and limits

- Does the rematch become a new piece or stay a research note? Already listed in the [capture notes](../../archive/notion-captures/README.md). Owner: Jamie.
- Did the v0.4 LinkedIn update go out on May 19? Jamie later said it was posted; the September 28 record found the article still labeled v0.3. LinkedIn was not checked. Nothing depends on it now.
- An early hub draft said AutoCAD 12; the locked version is R10. Do not reuse the early line.

## Rehydration test

| Test | Result | Evidence or gap |
|---|---|---|
| A reader can explain the objective without the source platform | pass | Introduction, synopsis |
| Decisions and consequential rationale are recoverable | pass | Decisions section |
| Current state and next action are unambiguous | pass | Actionable handoff |
| Retained assets are available or missing assets are explicitly cataloged | pass | E001 to E005 |
| No source account, thread, project, canvas, or connector is a runtime dependency | pass | Content is inline or in this repository |

- **Overall source-independence result:** pass, checked by the author, so not independent
- **Blocked capability, if any:** none

## Provenance and retention

- **Capture boundary:** one private Claude chat, six messages and one attachment, supplied through the project's history; tool results not exported
- **Completeness:** partial
- **Source time context:** 2026-05-17 to 2026-12-25, America/Chicago
- **Retention decision:** public-safe
- **Source caveats:** publication outcomes come from the December capture and the [publication record](../final-publication/publication-record.md); they were not re-verified
