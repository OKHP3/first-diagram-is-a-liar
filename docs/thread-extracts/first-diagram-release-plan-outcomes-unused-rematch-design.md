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
generated_at: "2026-12-30T05:43:14Z"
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
- **Coverage rule:** plan and outcomes individually, procedure omitted
- **Not carried forward:** capture instruction text and workspace routing
- **Source-independence test:** pass

## Coverage accounting

| Material class | Assessed | Retained | Compressed | Omitted with reason | Missing or unavailable | Notes |
|---|---:|---:|---:|---:|---:|---|
| Turns | 6 | 3 | 1 | 2 | 0 | U2 is procedure, U3 is empty |
| Rich elements | 3 | 1 | 0 | 2 | 0 | Instruction file read in full |
| Decisions and alternatives | 3 | 3 | 0 | 0 | 0 | |
| Reusable assets | 1 | 1 | 0 | 0 | 0 | Model-name check |

## Source synopsis

Jamie named the project hub as the complete plan feeding the website, the article, the slide deck, comments, polls, and posts, and dictated what ships in each version. The assistant played the plan back as a table. On December 24 and 25 the chat was captured and checked against what had happened.

## Turn ledger

| Turn | Date | Role | Content |
| --- | --- | --- | --- |
| U1 | May 17 | Jamie | Dictated release plan, v0.3 status through v1.0 |
| A1 | May 17 | Assistant | Status summary and release table |
| U2 | Dec 24 | Jamie | Attached capture instruction |
| A2 | Dec 24 | Assistant | Acknowledged and started |
| U3 | Dec 25 | Jamie | Empty message |
| A3 | Dec 25 | Assistant | Capture receipt |

## Content element ledger

| Element | Owner | Fidelity | Action |
| --- | --- | --- | --- |
| Capture instruction (text file) | U2 | Full text read | Omit: procedure, not project content |
| Private workspace links | U1, U2, A3 | Present | Omit: private |
| Public repository and news links | A3 | Present | Retain where cited below |

## Normalization exceptions

U3 has no text. "LOM" in U1 reads as LLM (dictation).

## The plan against what happened

| Version | Planned on May 17 | Outcome as recorded December 24 |
| --- | --- | --- |
| v0.4 | Website live; LinkedIn update May 19 | Unresolved, see below |
| v0.5 | Within a week of v0.4, parts 0.5.0 to 0.5.6 | LinkedIn received v0.5 on September 28 |
| v0.6 | Notion focus | Published on that topic |
| v0.7 | Replit focus | Published on that topic, September 28 |
| v0.8 | What Jamie would do differently today: rerun the exercise | Not run. v0.8 shipped as Mermaid Theme Builder |
| v0.9 | Mermaid gaps when creating and publishing diagrams from LLM platforms, plus Jamie's tools | Split: styling became v0.8, BPMN for Mermaid became v0.9 |
| v1.0 | Close the effort | Final Cut published September 29 |

## Value inventory

### Rematch design (stated by Jamie, parked)

Rerun the exercise using:

- MCP connectors.
- Notion as a data source.
- The most advanced model available on each platform, including GPT-5.5, Opus 4.7, and the top Perplexity and Gemini models as of May 2026.

Jamie's words:

> what would I do different if I were to do it today

The repository's [rematch outline](https://github.com/OKHP3/first-diagram-is-a-liar/blob/main/archive/notion-captures/article-v0.8.md) records the idea. This adds the connector and data-source conditions from the dictation.

A rematch is a new test condition. Its results must not be merged into the original ranking.

### Original intent for v0.9 (stated, superseded)

> highlight of the gaps that I have found in the mermaid system when publishing and posting and creating diagrams from the LOM platforms and the tools that I am working on to make that experience better

## Decisions and rationale

- The May schedule is history. It is kept for lineage, not as work to do.
- The December capture recommended leaving the rematch parked: the series is closed, and a rerun only earns its space as its own article with every model and plan recorded (proposal, not a decision by Jamie).

## Actionable handoff

Current state: capture complete, no committed work. Resume point: Jamie's answer on the rematch. Acceptance if it proceeds: models, plans, connectors, and data sources recorded per run.

## Reusable methods and assets

### Model-name check

A1 read the dictated "GPT 55 and Op. 47" as GPT-5 and o4. The intended models were GPT-5.5 and Opus 4.7 (inferred, high confidence; see [Fortune](https://fortune.com/2026/04/23/openai-releases-gpt-5-5/) and [Gigazine](https://gigazine.net/news/20260424-openai-gpt-5-5)).

1. Treat an unfamiliar model name in dictation as possibly newer than your training.
2. Check the vendor's current releases before "correcting" it.
3. If it can't be checked, keep the user's wording and flag it.

## Open questions and limits

- Does the rematch become a new piece or stay a research note? Already listed in the [capture notes](https://github.com/OKHP3/first-diagram-is-a-liar/blob/main/archive/notion-captures/README.md). Owner: Jamie.
- Did the v0.4 LinkedIn update go out on May 19? Jamie later said it was posted; the September 28 record found the article still labeled v0.3. LinkedIn was not checked. Nothing depends on it now.

## Rehydration test

A new reader can recover the plan, what replaced it, the parked idea, its conditions, and the next step without the chat. Checked by the author, so not independent.

## Provenance and retention

Source: one private Claude chat, supplied through the project's history. Publication outcomes come from the December capture and the repository's [publication record](https://github.com/OKHP3/first-diagram-is-a-liar/blob/main/docs/final-publication/publication-record.md); they were not re-verified today. Retention: public-safe. Private links and identifiers removed.
