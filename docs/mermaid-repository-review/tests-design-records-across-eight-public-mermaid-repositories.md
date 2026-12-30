---
title: "Third reading: Mermaid tests and v13 design records"
primary_topic: "Tests and design records across eight public Mermaid repositories"
source_platform: "GitHub"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "comprehensive"
requested_extraction_depth: "comprehensive"
source_title: "Eight public Mermaid ecosystem repository snapshots"
source_date: "2026-12-30"
source_time_context: "America/Chicago"
source_locator: "Commit-pinned links in this file"
retention_decision: "public-safe"
source_independence: "pass"
generated_at: "2026-12-30T07:46:30Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# Third reading: Mermaid tests and v13 design records

## Introduction

This extract records a second-pass source review of eight public repositories in the Mermaid space. The first reading left test files and the Mermaid v13 design records unread. This pass read them, with old skill drafts. It adds findings that the two earlier public reports do not record: the [second reading findings](https://github.com/OKHP3/first-diagram-is-a-liar/blob/e8843008cf766fe82fcf47cc37eade6c6c00e3b9/docs/mermaid-repository-review/second-reading-findings.md) and the [eight-repository review](https://github.com/OKHP3/first-diagram-is-a-liar/blob/e8843008cf766fe82fcf47cc37eade6c6c00e3b9/docs/mermaid-repository-review/mermaid-ecosystem-source-review-across-eight-repositories.md).

It serves two readers: someone teaching that a tidy diagram can say something false, and someone maintaining these projects.

The source is a set of repository snapshots, not a chat. Where the extraction template speaks of turns, this document uses reading batches.

Repositories and commits:

| Repository | Commit |
|---|---|
| [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | 8816152368322bfe6c617ceeafe4269b9c83e7ee |
| [mermaid-js/mermaid-live-editor](https://github.com/mermaid-js/mermaid-live-editor) | 62b0086b2498c698fd4f88499d08df190e503222 |
| [mermaid-js/mermaid-bot](https://github.com/mermaid-js/mermaid-bot) | 1bd73755119d66fb5a3393aff949b796d6241038 |
| [mermaid-js/zenuml-core](https://github.com/mermaid-js/zenuml-core) | 14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2 |
| [OKHP3/mermaid-diagram-bpmn](https://github.com/OKHP3/mermaid-diagram-bpmn) | 1bec81ca41e1f5cd213bff99ce553129242828a9 |
| [OKHP3/mermaid-theme-builder](https://github.com/OKHP3/mermaid-theme-builder) | 5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a |
| [OKHP3/skillz](https://github.com/OKHP3/skillz) | 11416c4355c2aaf77aa586fbbbdc8a5789c670ff |
| [OKHP3/first-diagram-is-a-liar](https://github.com/OKHP3/first-diagram-is-a-liar) | e8843008cf766fe82fcf47cc37eade6c6c00e3b9 |

## Extraction profile

- **Requested depth:** comprehensive
- **Selected depth:** comprehensive for findings, compact for presentation
- **Selection basis:** a later reader needs checkable claims with pinned sources
- **Profile changes:** reading batches replace turns; rich elements are tables and links
- **Focus areas:** drawing and source mismatches, weak tests, conflicting records, maintenance items
- **Must preserve:** claim basis (read, not observed), commit pins, line ranges
- **Safe exclusions:** repeats of the two earlier reports, topics outside diagram honesty and maintenance
- **Coverage rule:** a finding appears only after its cited file was opened again for this extract
- **Not carried forward:** candidates that could not be confirmed
- **Source-independence test:** pass, with the limits listed below

## Coverage accounting

| Material class | Assessed | Retained | Compressed | Omitted with reason | Missing or unavailable | Notes |
|---|---:|---:|---:|---|---|---|
| Turns or turn groups (reading batches) | 36 batches, plus notes on 14 archived skill drafts | 33 finding rows | All batch notes | Repeats, unconfirmed candidates, out-of-scope topics | Snapshot files not read where batch notes say so | 9 design record batches, 19 Mermaid test batches, 6 batches of tests from the OKHP3 repositories, 2 ZenUML test batches |
| Rich elements | Cited code, tests and records | Links with line ranges | Code paraphrased | Code blocks not copied | Rendered output: none produced | Sample diagrams, data, generated output, vendored files and binaries were inventoried only |
| Decisions and alternatives | Mermaid v13 design records | Those behind retained rows | Yes | Records with no bearing on a row | External discussions not opened | Decision ids kept where useful |
| Reusable assets | Old skill drafts and test methods | Review methods below | Yes | Draft findings, outside this extract's scope | None identified | Drafts were decoded from archived copies |

Nothing was run, built, installed or rendered. No test was executed.

## Source synopsis

The Mermaid v13 records and tests show many places where the drawing departs from the text by design, often with a warning that a reader of the picture never sees. Several tests in the reviewed projects pass without checking what their names say. A few records disagree with later decisions. The lesson for honest diagrams is the same in each case: check the source, the warnings and the drawing together.

All rows below were read from code, tests or records. None was observed by running or rendering anything. A test that asserts little does not show that the product is wrong. A warning is a signal, so rows that warn are weaker cases than silent ones. The tables group different kinds of evidence and are not a ranking.

### Drawing differs from source, silently or with only a warning

| ID | Where | What the reader gets | Source |
|---|---|---|---|
| D1 | Mermaid flowchart | Subgraphs that list each other lose one membership, with no warning. The test expects an empty warning list. | [flowchart-containment-cycle.spec.ts:91-103](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/conformance/src/flowchart-containment-cycle.spec.ts#L91-L103), [D874.md:5](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/decisions/D874.md#L5) |
| D2 | Mermaid requirement | A relation to an undefined name is left out of the drawing. One warning says so. | [prepare.ts:443-444](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-requirement/src/layout/prepare.ts#L443-L444) |
| D3 | Mermaid Gantt | An unknown `after` or `until` id is replaced by midnight of the current day. The chart still draws, with a warning. | [schedule.ts:256-257](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-gantt/src/schedule/schedule.ts#L256-L257), [layout.ts:184-187](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-gantt/src/layout/layout.ts#L184-L187) |
| D4 | Mermaid gitGraph | A repeated commit id replaces the earlier commit, which is no longer drawn. Warning only. | [build.ts:115-122](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-gitgraph/src/parser/build.ts#L115-L122) |
| D5 | Mermaid state | Some `state X` declaration and description lines draw nothing. A notice reports it. | [notices.ts:83-95](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-state/src/parser/notices.ts#L83-L95) |
| D6 | Mermaid event modeling | Notes, given/when/then blocks and entities are kept in the model and not drawn. | [model.ts:58](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-eventmodeling/src/model.ts#L58), [model.ts:74](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-eventmodeling/src/model.ts#L74), [model.ts:92](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-eventmodeling/src/model.ts#L92) |
| D7 | Mermaid Cynefin | When a domain has two blocks, only the last is drawn. Earlier items vanish, with a warning. | [parser.ts:527-531](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-cynefin/src/parser/parser.ts#L527-L531) |
| D8 | Mermaid Cynefin | Repeated transitions between one pair of domains are drawn on top of each other, so several can look like one. | [layout.spec.ts:322-331](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-cynefin/src/layout/layout.spec.ts#L322-L331) |
| D9 | Mermaid Sankey | A negative, non-numeric or infinite value is drawn as 0. One warning covers all such rows. | [model.ts:42-46](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-sankey/src/model.ts#L42-L46) |
| D10 | Mermaid agentflow | After the header, `%% direction LR` is read as a direction statement although it looks like a comment. This follows v12 rules. | [lexer.spec.ts:93-94](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-agentflow/src/parser/lexer.spec.ts#L93-L94), [lexer.spec.ts:137-150](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-agentflow/src/parser/lexer.spec.ts#L137-L150) |
| D11 | Mermaid layered layout | Given a width budget under 640 px that LR does not fit, the layout can turn LR or RL into top-to-bottom. This code path emits no warning. | [index.ts:93-99](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/core/src/layout/layered/index.ts#L93-L99), [available-width.spec.ts:61-67](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/core/src/layout/layered/available-width.spec.ts#L61-L67) |

### Tests that pass without protecting the behavior

| ID | Where | What the test does | Source |
|---|---|---|---|
| T1 | ZenUML interaction probes | Three probe specs contain no `expect` call. They report by logging. | [conflicts.spec.ts:1-40](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/e2e/probes/interaction-conflicts/conflicts.spec.ts#L1-L40) |
| T2 | ZenUML CLI PNG snapshots | A missing baseline is written and the check returns as passed. | [zenuml.spec.ts:1242-1246](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/cli/src/zenuml.spec.ts#L1242-L1246) |
| T3 | ZenUML parser performance | The timing test only logs the elapsed time. | [performance.spec.js:17-24](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/test/unit/parser/performance.spec.js#L17-L24) |
| T4 | ZenUML width comparison | The test inlines its own measuring functions, so it does not exercise the product width provider. | [width-provider-comparison.spec.ts:21-30](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/tests/measurement/width-provider-comparison.spec.ts#L21-L30) |
| T5 | Mermaid flowchart `linkStyle` | The out-of-bounds test chains `.toThrow` inside the arrow function. The outer `expect` has no matcher, so nothing is asserted. | [flow-style.spec.ts:293-305](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-flowchart/src/v12-specs/flow-style.spec.ts#L293-L305) |
| T6 | Mermaid event modeling | The parser test calls `expect(result !== undefined)` with no matcher. | [parser.spec.ts:10-16](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-eventmodeling/src/v12-specs/parser.spec.ts#L10-L16) |
| T7 | Mermaid ER names | "Cannot start with the character" tests wrap an inner `expect(false)` whose throw satisfies the outer `toThrow`. Sibling tests accept quoted names. The `%` and `\` cases also refer to a variable the test never declares. | [erDiagram.spec.ts:81-88](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-er/src/v12-specs/erDiagram.spec.ts#L81-L88), [erDiagram.spec.ts:101-114](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-er/src/v12-specs/erDiagram.spec.ts#L101-L114) |
| T8 | Mermaid use case | Two tests compute source offsets after parsing and assert nothing about them. | [usecase.parser.spec.ts:807-817](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-usecase/src/v12-specs/usecase.parser.spec.ts#L807-L817), [usecase.parser.spec.ts:997-1005](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-usecase/src/v12-specs/usecase.parser.spec.ts#L997-L1005) |
| T9 | Mermaid swimlane router | The obstacle detour test only requires two or more points. Its comment allows that the route may not avoid the obstacle. | [raykov.router.spec.ts:222-240](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/core/src/layout/swimlane/orthogonalRouter/__tests__/raykov.router.spec.ts#L222-L240) |
| T10 | Theme Builder diagram index | The clamp test repeats the component's formula inline instead of calling the component code. | [applyTab.test.ts:283-290](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/__tests__/applyTab.test.ts#L283-L290), [ApplyTab.tsx:192](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/pages/tabs/ApplyTab.tsx#L192) |
| T11 | Theme Builder contrast | `passesContrast` returns true for a color it cannot judge, and a test pins that. A pass is not a measurement. | [contrast.ts:185-186](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/lib/contrast.ts#L185-L186), [contrast.test.ts:155-157](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/__tests__/contrast.test.ts#L155-L157) |
| T12 | Theme Builder contrast | The either-page ink test requires more than 4.25:1, below the 4.5:1 AA threshold for normal text. | [contrast.test.ts:205-213](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/__tests__/contrast.test.ts#L205-L213) |
| T13 | Skillz translation validators | The de-DE and es-ES passing fixtures use French text as the target and expect success. These cases cannot show that the language is checked. | [test_en_us_to_de_de.py:63-69](https://github.com/OKHP3/skillz/blob/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/language-mediation/locale-translate-de-de/tests/test_en_us_to_de_de.py#L63-L69), [test_en_us_to_es_es.py:64](https://github.com/OKHP3/skillz/blob/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/language-mediation/locale-translate-es-es/tests/test_en_us_to_es_es.py#L64) |
| T14 | Skillz question planner | The result-shape test feeds empty lists and checks only that the fields are a boolean and arrays. It does not check the plan. | [validate-skill.test.mjs:53-59](https://github.com/OKHP3/skillz/blob/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/process-capture/okhp3-elicitation-interviews/tests/validate-skill.test.mjs#L53-L59) |

### Records that contradict each other

| ID | Topic | Conflict | Source |
|---|---|---|---|
| C1 | Root SVG id | The migration table for state diagrams says there is no root `id`. D922, and another row of the same guide, say an explicit render id is written on the root. | [MIGRATION.md:1405](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/MIGRATION.md#L1405) vs [D922.md:3-5](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/decisions/D922.md#L3-L5), [MIGRATION.md:234](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/MIGRATION.md#L234) |
| C2 | Beta releases | D951 says v13 publishes no more betas. The icons guide still installs `@v13-beta`, and the migration guide says betas are the release channel. The package version read is 13.0.0. | [D951.md:1-3](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/decisions/D951.md#L1-L3) vs [icons.md:26](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/icons.md#L26), [MIGRATION.md:101](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/MIGRATION.md#L101) |
| C3 | Text output for pie, Venn, timeline | Label-syntax spec headers say these have no text output and that `format: 'ascii'` throws. Sibling specs render that format. Read the headers as stale (inferred). | [label-syntax.spec.ts:12-13](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/conformance/src/pie/label-syntax.spec.ts#L12-L13) vs [ascii.spec.ts:10-13](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/conformance/src/pie/ascii.spec.ts#L10-L13); [label-syntax.spec.ts:13](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/conformance/src/venn/label-syntax.spec.ts#L13); [label-syntax.spec.ts:12](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/conformance/src/timeline/label-syntax.spec.ts#L12) |
| C4 | Grid layout location | One part of the design record says `grid` moved out of core to its own package. A later part places it at a core subpath. No `grid` folder was seen under core's layout source. | [DESIGN.md:76](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/DESIGN.md#L76) vs [DESIGN.md:449](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/v13/docs/DESIGN.md#L449) |
| C5 | BPMN example count | A test file header says 10 shipped examples. The example folder at this commit holds 15 `.mmd` files. The test reads the folder, so only the comment is stale. | [bpmn-validate.test.ts:10](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/src/lib/__tests__/bpmn-validate.test.ts#L10) |

### Other per-repository items

| ID | Repository | Finding | Source |
|---|---|---|---|
| P1 | ZenUML core | In a single-line `if(x) { A -> B: msg }`, the message text swallows `}`, so the message escapes the fragment. A test comment records the quirk and the tests use the multiline form. | [geometry.spec.ts:86-89](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/src/svg/geometry.spec.ts#L86-L89) |
| P2 | BPMN for Mermaid | The gateway balance rule flags only a gateway that both joins and splits. No rule read in the validator or linter matches split type to join type, so an exclusive split closed by a parallel join passes, although the join would wait for a path never taken. | [bpmn-validate.ts:213-231](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/src/lib/bpmn-validate.ts#L213-L231), [validator rules:353-353](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/src/lib/bpmn-validate.ts#L353-L353) |
| P3 | Mermaid Theme Builder | The class scan reads `:::my-class` as `my`. The source comment calls this intentional, and a test pins it. | [used-classes.ts:9-16](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/lib/used-classes.ts#L9-L16), [usedClasses.test.ts:56-60](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/__tests__/usedClasses.test.ts#L56-L60) |

## Turn ledger

The source has no turns, speakers or order of conversation. Each row is a group of reading batches.

| Turn | Role | Role confidence | Boundary evidence | Content elements | Summary |
|---|---|---|---|---|---|
| S1 | source: repository records | confirmed | 9 design batches | Mermaid v13 design and decision records | Intended behavior and its changes |
| S2 | source: repository tests | confirmed | 19 batches | Mermaid test files | Asserted behavior and gaps |
| S3 | source: repository tests | confirmed | 6 batches | Tests from the OKHP3 repositories | Skill, app and tooling checks |
| S4 | source: repository tests | confirmed | 2 batches | ZenUML test files | Parser, renderer and tool checks |
| S5 | source: archived drafts | confirmed | 14 decoded drafts | Old skill drafts | Read; no finding carried forward |

## Content element ledger

| Element | Turn | Type | Owner | Fidelity | Source locator | Destination reference | Catalog action |
|---|---|---|---|---|---|---|---|
| E1 | S1, S2 | finding table | respective repository | paraphrased | Links in D rows | Drawing differs from source | catalog |
| E2 | S2, S3, S4 | finding table | respective repository | paraphrased | Links in T rows | Tests that pass without protecting | catalog |
| E3 | S1, S2, S3 | finding table | respective repository | paraphrased | Links in C rows | Records that contradict | catalog |
| E4 | S2, S3, S4 | finding table | respective repository | paraphrased | Links in P rows | Other per-repository items | catalog |
| E5 | S5 | archived drafts | unknown | summarized | Coverage accounting | Not reproduced | omit |

## Normalization exceptions

- Reading batches stand in for turns. No speaker, timestamp or exchange order exists.
- Code and records are paraphrased. The linked lines are the exact wording.
- A link labeled with a single line or short range may depend on nearby setup in the same file.
- Claims marked inferred rest on comparing files, not on behavior seen.

## Value inventory

| Area | Extracted value | Claim class | Source support |
|---|---|---|---|
| Purpose | Teach and maintain diagram honesty | stated | Review brief |
| Context and constraints | Pinned snapshots; nothing run or rendered | stated | Coverage accounting |
| Reasoning and alternatives | Some departures are deliberate, for v12 parity or documented design | inferred | D10, P3 |
| Decisions and outcomes | Keep only rechecked findings; do not rank unlike evidence | stated | Extraction profile |
| Reusable assets | Review methods below | proposal | Methods section |

## Decisions and rationale

- Report drawing, test and record problems separately, because each needs a different kind of proof.
- Mark warned cases as warned. A tool that reports a change is not silent, even when the picture alone misleads.
- Leave out repeats of the earlier reports.
- Treat an absent check as a gap in the code read, not as proof of a user-visible failure.

## Actionable handoff

**Current state:** 33 findings are recorded from source reading. None is reproduced.

**Resume point:** reproduce the D rows with small inputs on the pinned commits, then decide which to report or teach.

**Required context:**
- Use the commits in the introduction. Line numbers change on later commits.
- A renderer result and its warnings must be checked together.

| Action | Owner | Status | Dependencies | Evidence or acceptance condition |
|---|---|---|---|---|
| Reproduce D rows | unassigned | proposed | Pinned checkouts and permission to run code | Input, warnings and drawing saved for each row |
| Strengthen weak assertions (T rows) | project maintainers | proposed | Maintainer agreement | A deliberate defect makes the test fail |
| Reconcile C rows | project maintainers | proposed | Confirm which record is current | Records agree at a new commit |
| Pick teaching examples | unassigned | proposed | Reproduction | Each example has source, drawing and warning text |

## Reusable methods and assets

- **Three-way check:** compare the source, the diagnostics and the drawing. Count items in each.
- **Break it on purpose:** before trusting a test, change the behavior it names and see whether it fails.
- **Read the assertion, not the title:** look for `expect` calls with no matcher, inline copies of product formulas and baselines written on first run.
- **Trace the newest decision:** when two records differ, find the later decision that amends the earlier one.
- **Keep kinds apart:** code reading, test reading and record reading answer different questions.

## Open questions and limits

- Which departures are visible in a rendered diagram was not tested.
- A rule or assertion elsewhere in a repository could cover a gap noted here. Only the files and rule lists cited were rechecked.
- Whether the public default branches still match these commits was not checked.
- The batch notes summarize their sources. Claims outside the finding tables rest on those notes.
- Snapshot files, sample diagrams, data, generated output, vendored files and binaries were not reviewed for content.

## Rehydration test

| Test | Result | Evidence or gap |
|---|---|---|
| Objective explainable | pass | Introduction |
| Decisions recoverable | pass | Decisions and rationale |
| Current state and next action unambiguous | pass | Actionable handoff |
| Retained assets available or missing cataloged | pass | Public links; archived drafts are not reproduced |
| No source account, thread or connector runtime dependency | pass | All cited material is in public repositories |

**Overall source-independence result:** pass for reading and checking the findings.

**Blocked capability:** confirming rendered behavior needs running the pinned code.

## Provenance and retention

- **Capture boundary:** the commits listed in the introduction
- **Completeness:** partial by design; see coverage accounting
- **Source time context:** snapshots as checked out for this review
- **Retention decision:** keep this extract; sources remain in their public repositories
- **Source caveats:** read from code and records, not observed; batch reading is not a claim that every file in each repository was read
