---
title: "Can you reach the correction?"
primary_topic: "Testing Mermaid diagrams against the claims they make"
source_platform: "GitHub"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "comprehensive"
requested_extraction_depth: "comprehensive"
source_title: "Eight pinned Mermaid repositories and local runtime checks"
source_date: "2026-12-29"
source_time_context: "America/Chicago"
source_locator: "coverage.json"
retention_decision: "public-safe"
source_independence: "pass"
generated_at: "2026-12-30T05:09:15Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# Can you reach the correction?

## Introduction

Both versions draw. Only one tells the reviewer how to get to “Sharpen it.”

Open [Step 3 of the field guide](https://okhp3.github.io/first-diagram-is-a-liar/#step-3) and toggle the revision paths. Then try the exercise below on the archived submissions. The workbench uses a simplified, fixed illustration. The archived diagrams supply the actual evidence.

## Extraction profile

This is a companion to the [eight-repository review](mermaid-ecosystem-source-review-across-eight-repositories.md) for process analysts and the developers who support them. The comprehensive extraction applies to the public Git trees pinned in [coverage.json](coverage.json). The practical question is what a reviewer can establish from the same source on a named runtime. This experiment adds dated evidence to the case study and leaves the original submissions and Final Cut intact.

## Coverage accounting

On December 29, 2026, Central time, the local check read every tracked file ending in `.mmd` at those eight revisions. It used Node 24.11.1, `mermaid@13.0.0` and `@okhp3/mermaid-diagram-bpmn@0.2.0`, with a fresh instance, strict security, automatic startup disabled and the BPMN plugin registered for each path. Each path counts once, even when two paths contain the same bytes.

| Repository | Paths | Parsed | Of those, warned | Refused |
| --- | ---: | ---: | ---: | ---: |
| First Diagram | 22 | 22 | 14 | 0 |
| BPMN for Mermaid | 47 | 45 | 0 | 2 |
| Theme Builder | 88 | 88 | 1 | 0 |
| Skillz | 15 | 14 | 0 | 1 |
| Mermaid | 5,942 | 5,136 | 1,295 | 806 |
| Live Editor, Bot and ZenUML Core | 0 | 0 | 0 | 0 |
| **Total** | **6,114** | **5,305** | **1,310** | **809** |

The [results](diagram-results.tsv.gz) include 5,811 distinct source digests. Each row records the repository, path, SHA-256, parser result, type or error code, and any warning codes returned on success. The uncompressed UTF-8 TSV with LF endings hashes to `7ddacfcd232d023d770ef0b61c6d13530c2b01f3ac254836c6d8725d38af0cf6`. A dash marks no recorded warning codes. Refusals have no successful parse result.

## Source synopsis

The [original Council brief](../../archive/diagramming-shootout/council-brief.md) asks for the messy parts of developing an idea. The [Final Cut](../final-publication/master-article.md) identifies a missing negative path in the author's second-round selection. The local renderer supplies an independent way to locate it. Two purchase examples then show why the same label can carry different routing rules. Upstream examples test what changes when the viewer or its configuration changes.

## Turn ledger

R01 through R08 are the [source batches](mermaid-ecosystem-source-review-across-eight-repositories.md#turn-ledger). The new evidence comes from three operations in order. First, match all 28,118 paths to their pinned Git objects. Second, parse the complete standalone diagram corpus. Third, render all 22 First Diagram paths and run the focused controls below. The package run reused an existing installation with the versions checked in code.

## Content element ledger

| ID | Source | What was checked | Disposition |
| --- | --- | --- | --- |
| T1 | R03 | Claude V1 and V2 decision routes in the source and the SVG | Keep both originals and the counterexample |
| T2 | R01, R04 | Default versus explicit routing, the reconstructed process record and unrecoverable fields | Keep the paired exercise and questions |
| T3 | R02, R05, R06 | Parser limits, plugin registration, styling and delivery | Use a named host with each result |
| T4 | R07 | Pull request closure and contributor notification | Keep as a source-only example of an unproven condition |
| T5 | R05, R08 | ZenUML input provenance, parser oracle and selected renders | Keep compatibility claims case-specific |
| T6 | R01, R02, R04 | Full package file lists, modes and content hashes | Keep the comparison without altering either copy |

## Normalization exceptions

The corpus includes template inputs, intentional fragments and stress cases. Of 809 refusals, 692 report `SYNTAX`, 66 `UNSUPPORTED_DIAGRAM`, 26 `LIMIT` and 25 `SEMANTIC`. Of Mermaid's 806 refusals, 727 are in [language service goldens](https://github.com/mermaid-js/mermaid/tree/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/language-service/goldens), which include editor completion cases. All 3,800 paths under [e2e/diagrams](https://github.com/mermaid-js/mermaid/tree/8816152368322bfe6c617ceeafe4269b9c83e7ee/e2e/diagrams) parsed. The Skillz [map template](https://github.com/OKHP3/skillz/blob/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/mermaid/okhp3-universe-map/assets/map-template.mmd) still has its content placeholder. Counting these outcomes as product bugs would misrepresent the inputs.

## Value inventory

### T1. Can you reach the correction?

Give a reviewer [Claude V1](../../archive/diagramming-shootout/diagrams/v1/etch-ai-sketch-using-a-council-to-design-at-velocity-claude-v1.mmd) and [Claude V2](../../archive/diagramming-shootout/diagrams/v2/etch-ai-sketch-using-a-council-to-design-at-velocity-claude-v2.mmd). Ask them to trace what happens when the framing is too abstract. Ask for the first arrow they would take. Reveal the table afterward.

| Route | V1 | V2 | Why it matters |
| --- | --- | --- | --- |
| D to F | Present | Present | The framing holds and work continues. |
| D to E | Present | Absent | The negative outcome should lead to sharpening. |
| E to C | Present | Present | There is still an arrow out of sharpening. It says nothing about how to get there. |

All 22 archived inputs produced SVG. The check found the three edge identifiers in V1 and only the first and third in V2. Fourteen paths also reported `LOOK_REMOVED`. A styling warning and a missing decision outcome are different findings. The edge is missing in the preserved source itself. Recoloring the picture cannot put it back.

**Reader test.** Ask which decision has a missing outcome and which activity would recover the work. Record the first answer, time to find the missing route and any correction. Keep the historical choice intact. No reader performance was measured here.

### T2. Does “no” mean “everything else”?

Compare [example 02](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/examples/02-gateway-decision.mmd) with [example 08](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/examples/08-purchase-order-approval.mmd). They are separate examples. Scope IDs to the source before comparing them.

- **02** uses `g1 ==> t3`. Its SVG has a default-flow marker. The label reads “no.”
- **08** uses `g1 --> t4`. Its SVG lacks that marker. The label also reads “no.”

Ask what happens when a manager has yet to answer. A pending decision could require waiting, escalation or another route. Mark it unknown until an authorized reviewer supplies the rule. Next ask what proves the requester received the notice. A send task alone supplies no receipt.

The [diagram-derived narrative](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/skills/okhp3-bpmn-to-process-narrative/assets/fixtures/reversed-pns-example.yaml) for 08 leaves ownership unresolved and flags controls, business rules and KPIs as unrecoverable. The [audit](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/skills/okhp3-bpmn-recoverability-audit/assets/fixtures/fidelity-report-example.yaml) and [authored example](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/skills/okhp3-process-narrative-authoring/assets/fixtures/pns-example.yaml) use different process IDs. Never import a spending threshold on the strength of a shared title.

### T3. Keep the source fixed and change one condition

| Control | Local result | Reuse |
| --- | --- | --- |
| Same two-edge flowchart, `maxEdges` set to 1, 10, then 1 | Refusal, SVG, refusal | Record configuration with the source. This adapts the [editor test](https://github.com/mermaid-js/mermaid-live-editor/blob/62b0086b2498c698fd4f88499d08df190e503222/src/lib/util/mermaid.test.ts) to the npm engine. |
| Same purchase examples before and after plugin registration | Neither type detected before registration. Both rendered afterward. | Confirm the plugin is loaded on the exact instance doing the drawing. |
| [Order to cash](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/examples/15-order-to-cash.mmd) and [Levels](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/docs/guide/examples/levels.mmd) on plugin 0.2.0 | Both refused a lane inside a subprocess at lines 9 and 7 respectively. | The [0.3.0 source changelog](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/CHANGELOG.md) introduces that feature. At the check, [the practice run](https://github.com/OKHP3/mermaid-diagram-bpmn/actions/runs/52680856814) skipped npm publication. Use 02 or 08 for 0.2.0. |

For a style comparison, preserve the return edge and class bindings through [Theme Builder's round trip](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/__tests__/style-files.test.ts). Its [document tests](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/__tests__/document-themes.test.ts) leave native BPMN blocks alone. Keep source, configuration, output and text alternative together. Check the actual host before sharing. The editor's encoded state can contain the diagram itself.

### T4. Does closed imply merged?

The [bot handler](https://github.com/mermaid-js/mermaid-bot/blob/1bd73755119d66fb5a3393aff949b796d6241038/src/index.ts) checks for a known author on a closed pull request. It has no merged condition. A closed, unmerged change is a counterexample to a diagram that labels this trigger “merged.” The [test file](https://github.com/mermaid-js/mermaid-bot/blob/1bd73755119d66fb5a3393aff949b796d6241038/test/index.test.ts) uses an issue event. A useful test set would cover a merge, a declined change and a repeated event with mocked responses. No bot was invoked.

### T5. How much of ZenUML travels?

All three [oracle inputs](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-zenuml/src/parser/core-oracle.fixture.json) produced SVG containing the expected participant label strings. This smoke check is weaker than [Mermaid's model test](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-zenuml/src/parser/core-oracle.spec.ts), which compares participants, groups, message kinds, endpoints, labels and depth. Check diagnostics too. [Core's validation tests](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/src/parser/validate.spec.ts) show that a recovered tree can accompany failed validation.

Mermaid's [port manifest](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-zenuml/CORE-SOURCE-PROVENANCE.json) cites Core revision `260ab6e6`. Against the [reviewed Core tree](https://github.com/mermaid-js/zenuml-core/tree/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2), nine of 55 hashes match, 24 paths have different bytes and 22 paths are absent. The other 46 hashes were absent across the tree. This comparison measures provenance. It leaves behavioral compatibility open.

### T6. Which skill would the next reader actually get?

Compare relative paths, modes and SHA-256 within matching package directories. Of 18 shared BPMN and Skillz process packages, ten match. Of nine shared Theme Builder and Skillz Mermaid packages, eight match. The nine differing pairs have 32 changed members and 22 files found only in the project-side directories. Both copies of Mermaid governance report 1.1.0 despite different instruction files. Check [ownership](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/docs/skill-ownership.md) before reusing any package.

[Source comparisons](source-comparisons.json) lists the exact package differences and all 55 ZenUML paths. It also tallies 159,511 stored parse observations across the 32 [v12 capture files](https://github.com/mermaid-js/mermaid/tree/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/conformance/captured/v12). Those historical observations use a different corpus and version. Keep them separate from this run.

## Decisions and rationale

Preserve the first diagram and its counterexample together. Run a parser check, trace the decision path, then ask a reader to use it. Each check answers a different question. Keep the article, static teaching SVG, runtime fixture and plugin release as separate artifacts.

## Actionable handoff

**Copy this review card for one decision.**

| Field | Worked answer |
| --- | --- |
| Source, audience and claim | Claude V2, analyst. A weak framing can be sharpened. |
| Trigger and expected path | Framing is too abstract. D should reach E, then C. |
| Observed evidence | D reaches F. E returns to C. The source and SVG lack D to E. |
| Next question and owner | Ask the author whether weak framing should lead to E or another activity. |
| Acceptance | A reviewer can follow both outcomes and the return path in an approved successor. Preserve the original. |
| Still unknown | Reader accuracy, response time and approval of a revision. |

## Reusable methods and assets

Run [recheck-diagrams.mjs](recheck-diagrams.mjs) with Node 24, Git, a directory containing the two exact installed npm packages above, and local Git stores containing the commits in [coverage.json](coverage.json). The stores may be bare. Use the manifest order shown here. Run outside the tutorial dependency tree. No repository installation or network call is required when the inputs are present.

```sh
node recheck-diagrams.mjs "$DEPS" "$FIRST_DIAGRAM" "$SKILLZ" "$BPMN" "$THEME_BUILDER" \
  "$MERMAID" "$ZENUML_CORE" "$LIVE_EDITOR" "$BOT" > observed.tsv
```

The script checks the versions and all focused assertions before emitting the table. Compare the raw stdout digest with the uncompressed TSV digest above. When checking a newer release, keep the baseline and document changed expectations separately.

## Open questions and limits

The byte inventory includes generated files, archived references and media. The parser test covers standalone `.mmd` paths only. Embedded Markdown fences and inline strings are outside that denominator. Local SVG checks establish selected elements in markup. They leave visual legibility, target-host behavior, assistive technology and reader comprehension unverified. The upstream test suites were read as evidence where cited and were not run here.

## Rehydration test

A reader can use the two tables and the review card to identify the missing route, compare default behavior, and select a compatible purchase fixture without the original conversation. The linked sources and measured results let a maintainer repeat the checks.

## Provenance and retention

The linked review identifies all eight public revisions. The [ledger archive](coverage-ledgers.zip) has SHA-256 `8ee4dbcd5e1117e8f47e8d36c0cee0627bdfb68f40c3a086b27dd4953271bbbc`. Raw artifacts remain with their owners. No release, deployment or acceptance decision follows from this exercise.
