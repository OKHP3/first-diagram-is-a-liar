---
title: "Second reading of the eight Mermaid repositories: findings"
primary_topic: "Defects and teaching cases not recorded in the first source review"
source_platform: "GitHub"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "comprehensive"
requested_extraction_depth: "comprehensive"
source_title: "Eight public Mermaid ecosystem repository snapshots"
source_date: "2026-12-29"
source_time_context: "America/Chicago"
source_locator: "Commit-pinned links in this file"
retention_decision: "public-safe"
generated_at: "2026-12-30T06:00:00Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# Second reading: what the first review did not record

This file adds to the [Mermaid ecosystem source review](mermaid-ecosystem-source-review-across-eight-repositories.md). It does not replace it.

**Evidence class.** Every finding below was checked against the cited source. Nothing was run or rendered, so each statement about behavior is inferred from code.

## Scope of the second reading

The hand-written documentation and source of the same repositories were read in 66 batches. Test files were indexed by title only. Sample diagrams, data files, generated output, vendored files and binaries were inventoried, not read. Mermaid's `v13/docs` design and decision records were not read, apart from parts of the migration guide. A few hand-written files with "generated" in their path or header were skipped by the batch filter. Other repositories are pinned to the first review's commits, except this one and `overkill-hill`, which are pinned to the commits linked below.

The extraction used the Skillz `okhp3-thread-context-extraction` contract: declared boundary, source treated as data, evidence class per finding, and coverage accounting.

## This repository

| Finding | Evidence | Suggested change |
| --- | --- | --- |
| Unchecking a checklist item can discard the saved session on reload. The toggle stores `false`, and the validator accepts only `true`. | [App.tsx:151](https://github.com/OKHP3/first-diagram-is-a-liar/blob/1ebcc8f9d19edd43eff2715e995df942967cc5f4/src/App.tsx#L151), [session.ts:55](https://github.com/OKHP3/first-diagram-is-a-liar/blob/1ebcc8f9d19edd43eff2715e995df942967cc5f4/src/session.ts#L55-L58) | Accept any boolean. Add an uncheck-then-reload test. |
| The V2 "honest revision" drawing does not match its source. The source returns "missing exception" from C to A. The drawn path runs from C's neighbor back to the start, which reads as B to A. | [workbench.ts:24](https://github.com/OKHP3/first-diagram-is-a-liar/blob/1ebcc8f9d19edd43eff2715e995df942967cc5f4/src/workbench.ts#L24), [App.tsx:58](https://github.com/OKHP3/first-diagram-is-a-liar/blob/1ebcc8f9d19edd43eff2715e995df942967cc5f4/src/App.tsx#L58) | Redraw the second loop from C to A. |
| With loops hidden, the text alternative still says two return paths are visible. | [App.tsx:56](https://github.com/OKHP3/first-diagram-is-a-liar/blob/1ebcc8f9d19edd43eff2715e995df942967cc5f4/src/App.tsx#L56-L62), [workbench.ts:26](https://github.com/OKHP3/first-diagram-is-a-liar/blob/1ebcc8f9d19edd43eff2715e995df942967cc5f4/src/workbench.ts#L26) | Make the description follow the toggle. |
| The local gap-analysis script passes an empty step list, so it analyzes nothing from the file it was given. | [analyze-gaps.mjs:151](https://github.com/OKHP3/first-diagram-is-a-liar/blob/1ebcc8f9d19edd43eff2715e995df942967cc5f4/.agents/skills/okhp3-process-gap-analysis/scripts/analyze-gaps.mjs#L151) | Re-sync the skill copies from their owning repository before use. |
| The installed Vite deployment skill describes a different application. | [SKILL.md](https://github.com/OKHP3/first-diagram-is-a-liar/blob/1ebcc8f9d19edd43eff2715e995df942967cc5f4/.agents/skills/okhp3-vite-github-pages/SKILL.md) | Replace or remove it, after approval. |

The second row is a tidy lie in the tutorial about tidy lies. It is worth fixing first, along with the first row.

## Teaching cases: it draws, and it says something else

All are read from source. Render each one before publishing it as an example.

| Case | What the reader sees | Evidence |
| --- | --- | --- |
| A state transition label containing `direction LR` | The line is read as a direction statement, so the transition is lost | [lexer.ts:325](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-state/src/parser/lexer.ts#L325-L339) |
| A C4 `Rel` with two arguments instead of three | No relationship, no error | [build.ts:508](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-c4/src/parser/build.ts#L508-L510) |
| A misspelled use case name | A second, invented oval | [build.ts:548](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-usecase/src/parser/build.ts#L548-L567) |
| A pie value under 1% | No slice; the others fill the circle | [layout.ts:100](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-pie/src/layout/layout.ts#L100-L106) |
| A bar chart with no y range | The axis starts at the data minimum, which exaggerates differences | [build.ts:156](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-xychart/src/parser/build.ts#L156-L165) |
| One node listed in two subgraphs | It stays in the first | [model.ts:391](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-flowchart/src/parser/model.ts#L391-L395) |
| `return B->A: msg` in ZenUML | Core and the Mermaid 13 port parse it differently | [0007-return-with-an-arrow.md:25](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/docs/adr/0007-return-with-an-arrow.md#L25), [parser.ts:575](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/diagram-zenuml/src/parser/parser.ts#L575-L597) |
| A process diagram with the right task names wired in the wrong order | Validation rule V9 compares names, not order | [run-validation-suite.mjs:56](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/skills/okhp3-process-validation-scoring/scripts/run-validation-suite.mjs#L56-L71) |

## Sibling projects

| Project | Finding | Evidence |
| --- | --- | --- |
| BPMN for Mermaid | The offboarding example can reach "complete" without waiting for access removal. | [EmployeeOffboardingExample.tsx:38](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/src/pages/EmployeeOffboardingExample.tsx#L38-L73) |
| BPMN for Mermaid | A validation or lint rule that throws is swallowed, so a broken check reads as clean. | [bpmn-validate.ts:378](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/src/lib/bpmn-validate.ts#L378-L382), [bpmn-lint.ts:257](https://github.com/OKHP3/mermaid-diagram-bpmn/blob/1bec81ca41e1f5cd213bff99ce553129242828a9/app/src/lib/bpmn-lint.ts#L257-L264) |
| Theme Builder | Manual edits to the themed code do not reach Live Editor, SVG or PNG output. | [ExportToolbar.tsx:472](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/pages/tabs/apply/ExportToolbar.tsx#L472), [ApplyTab.tsx:311](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/pages/tabs/ApplyTab.tsx#L311-L321) |
| Theme Builder | A branch cleanup script force-deletes `subrepl-*` and `agent/*` branches after one confirmation, merged or not. | [git-decrapify.sh:55](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/.agents/skills/okhp3-repl-repo-janitor/scripts/git-decrapify.sh#L55-L57), line 119 |
| Theme Builder | Extracted themes default the badge to on and record tool version 0.3.0. | [ExtractTab.tsx:165](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/pages/tabs/ExtractTab.tsx#L165-L170) |
| Theme Builder | Markdown export says the `%%{init}%%` directive applies the theme even when the output uses frontmatter. | [theme-engine.ts:517](https://github.com/OKHP3/mermaid-theme-builder/blob/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a/src/lib/theme-engine.ts#L517) |
| Skillz | The community Mermaid guide reverses the ER identifying and non-identifying lines and lists an invalid `}{` marker. | [erd-diagrams.md:51](https://github.com/OKHP3/skillz/blob/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/community/mermaid-diagrams/references/erd-diagrams.md#L51-L56) |
| Skillz | The database cartographer draws every parent as exactly one, even for a nullable key. | [schema_to_mermaid.py:56](https://github.com/OKHP3/skillz/blob/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/universal/okhp3-database-cartographer/scripts/schema_to_mermaid.py#L56-L60) |
| Skillz | Forge and Review Desk announce "live evidence" after a timer. Nothing runs. | [SkillDetail.tsx:163](https://github.com/OKHP3/skillz/blob/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/artifacts/forge/src/pages/SkillDetail.tsx#L163-L171), [App.tsx:338](https://github.com/OKHP3/skillz/blob/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/artifacts/forge-review-desk/src/App.tsx#L338) |

## Upstream and site compatibility

| Finding | Evidence | Consequence |
| --- | --- | --- |
| A hyphen or underscore in a `themeVariables` value written in diagram text blanks it, with no warning unless it is a color function. | [resolve.ts:104](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/core/src/config/resolve.ts#L104), [resolve.ts:578](https://github.com/mermaid-js/mermaid/blob/8816152368322bfe6c617ceeafe4269b9c83e7ee/packages/core/src/config/resolve.ts#L578-L592) | A font list such as `Arial, sans-serif` is lost. Theme exports need a test for this. |
| ZenUML's command-line renderer passes an unknown theme name through, and the palette silently falls back to the default. | [render.ts:31](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/cli/src/render.ts#L31), [themes.ts:282](https://github.com/mermaid-js/zenuml-core/blob/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2/src/svg/themes.ts#L282-L286) | Validate theme names before rendering. |
| The `overkill-hill` initializer still passes `htmlLabels`, which Mermaid 13 removed from core. | [mermaid-init.js:238](https://github.com/OKHP3/overkill-hill/blob/e17217bca385f6456fae9ee08c2f044b6b0c8a9d/assets/js/mermaid-init.js#L238) | Drop the option and check the affected pages. |

The first review already records the `theme: 'default'` migration-guide conflict and the separation between ZenUML core and the Mermaid port. They are not repeated here.
