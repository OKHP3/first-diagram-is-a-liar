---
title: "Mermaid ecosystem source review"
primary_topic: "Mermaid ecosystem source review across eight repositories"
source_platform: "GitHub"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "comprehensive"
requested_extraction_depth: "comprehensive"
source_title: "Eight public Mermaid ecosystem repository snapshots"
source_date: "2026-12-29"
source_time_context: "America/Chicago"
source_locator: "coverage.json"
retention_decision: "public-safe"
source_independence: "pass"
generated_at: "2026-12-30T05:01:03Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# Mermaid ecosystem source review

## Introduction

**[Can you reach the correction?](testing-mermaid-diagrams-against-claims-they-make.md)** Try the missing-branch exercise, compare two purchase decisions and inspect the local parser results for 6,114 diagram files.

This research companion to the First Diagram case connects the article and tutorial, process capture, theme tooling, skill distribution, and the upstream implementations they depend on. It records how to reuse each part while retaining process evidence and diagram meaning. The detailed extracts and path ledgers expand the independent [portfolio evidence map](https://github.com/OKHP3/overkill-hill/blob/07a76f4bdb0bde2a61d665feaa26884381a5486c/docs/mermaid-repository-evidence-map.md), which summarizes the same pins. The [ReFolDec family map](https://github.com/OKHP3/refoldec/blob/main/ECOSYSTEM.md#the-family-map) retains the portfolio-wide map.

A later [second reading](second-reading-findings.md) records defects and teaching cases that this review does not. A [third reading](tests-design-records-across-eight-public-mermaid-repositories.md) covers the test files and Mermaid 13 design records that the first two left unread.

## Extraction profile

The comprehensive profile in Skillz's [context-extraction family](https://github.com/OKHP3/skillz/tree/11416c4355c2aaf77aa586fbbbdc8a5789c670ff/context-extraction) was adapted to pinned Git trees. The generic `okhp3-thread-context-extraction` contract (2.1.0), its depth and evidence references, and its assembly script govern this extract. Source batches replace conversation turns. Each material finding has a source, evidence class and disposition. The universal session handoff (0.3.0) and Notion capture router (0.4.0) inform continuation and routing. Platform-specific conversation adapters do not apply to Git snapshots.

## Coverage accounting

Every tracked entry at the eight pins was read and accounted for. The inventory covers **28,118 paths**, **26,390 distinct blobs when counted within each repository**, and **467,664,280 bytes** across paths. It includes 27,549 UTF-8 text paths, 566 binary paths, and three symlinks, with no submodules or Git LFS pointers. The inventory decoded 3,067,149 lines. A second pass matched tree entries and recomputed Git blob IDs and SHA-256 digests.

The [machine-readable coverage](coverage.json) records totals by repository, root folder, artifact family and signals. The [path ledgers](coverage-ledgers.zip) contain public path, mode, object ID, byte size, digest, classification and disposition for every entry. The signals are search aids. Generated records, snapshots, dependency locks and repeated support copies were tracked and compared where relevant. Close reading and cross-checks focused on the modules, docs, workflow definitions, tests and records cited in each extract.

The binary pass checked formats and checksums. It decoded supported images and audio/video, extracted structural metadata and available text from PDFs and slide archives, and checked ZIP and tar containers. Opaque fixtures and font formats received identity checks. These checks leave visual interpretation, full transcription and execution as separate work.

## Source synopsis

The common workflow begins with a bounded question or process record. It selects a diagram representation from its semantics, chooses styling for a destination, and verifies output there. The First Diagram explains why the choices and counterexamples matter. BPMN for Mermaid handles bounded process semantics and native plugin output. Theme Builder captures and reapplies appearance for supported representations. Skillz wraps the operating method for reuse. Mermaid, Live Editor and ZenUML define independently versioned implementation and host surfaces. Mermaid Bot illustrates the contribution workflow layer.

## Turn ledger

Public default branches advertised by GitHub on December 29, 2026 (Central time) define the source boundary. Links below point to the exact snapshots.

| Batch | Source and revision | Branch | Paths | Extract |
| --- | --- | --- | ---: | --- |
| R01 | [OKHP3/mermaid-diagram-bpmn @ 1bec81ca](https://github.com/OKHP3/mermaid-diagram-bpmn/tree/1bec81ca41e1f5cd213bff99ce553129242828a9) | main | 1,266 | [Process narrative, typed BPMN plugin, package and workbench](mermaid-diagram-bpmn-review.md) |
| R02 | [OKHP3/mermaid-theme-builder @ 5c262ebb](https://github.com/OKHP3/mermaid-theme-builder/tree/5c262ebbaa9ee52aea6a97ddddd6be022ffe0d8a) | main | 1,147 | [Theme profiles, source reapplication, rendered legibility and host parity](mermaid-theme-builder-review.md) |
| R03 | [OKHP3/first-diagram-is-a-liar @ b49656a9](https://github.com/OKHP3/first-diagram-is-a-liar/tree/b49656a9dd6f4183d590e9b3f14dfcd1789e5f7a) | main | 877 | [Experiment, Final Cut, tutorial, evidence custody and publishing](first-diagram-and-skillz.md) |
| R04 | [OKHP3/skillz @ 11416c43](https://github.com/OKHP3/skillz/tree/11416c4355c2aaf77aa586fbbbdc8a5789c670ff) | main | 4,948 | [Skill contracts, ownership, distribution and extraction](first-diagram-and-skillz.md) |
| R05 | [mermaid-js/mermaid @ 88161523](https://github.com/mermaid-js/mermaid/tree/8816152368322bfe6c617ceeafe4269b9c83e7ee) | develop | 17,427 | [Mermaid 13 typed pipeline, plugin entry points, themes and conformance](upstream-engine-and-zenuml.md) |
| R06 | [mermaid-js/mermaid-live-editor @ 62b0086b](https://github.com/mermaid-js/mermaid-live-editor/tree/62b0086b2498c698fd4f88499d08df190e503222) | develop | 248 | [Interactive host, share and embed semantics, separate rendering services](mermaid-live-editor-and-bot-review.md) |
| R07 | [mermaid-js/mermaid-bot @ 1bd73755](https://github.com/mermaid-js/mermaid-bot/tree/1bd73755119d66fb5a3393aff949b796d6241038) | main | 20 | [Contributor thank-you automation and validation gaps](mermaid-live-editor-and-bot-review.md) |
| R08 | [mermaid-js/zenuml-core @ 14fce97e](https://github.com/mermaid-js/zenuml-core/tree/14fce97e267a3e2e6b5c51949f0f85b35ed1bbe2) | main | 2,185 | [Independent ZenUML implementation and upstream port provenance](upstream-engine-and-zenuml.md) |

## Content element ledger

| ID | Batch | Material finding | Evidence | Disposition |
| --- | --- | --- | --- | --- |
| M01 | R01, R05, R06 | Native `bpmn-beta` requires the BPMN plugin registered in a compatible Mermaid 13 host. Engine, editor and plugin ship on separate surfaces. | Verified registered exports and host imports | Preserve host routing |
| M02 | R01, R04 | The process record carries ownership, evidence, control and exceptions independently of executable steps. BPMN XML exchange has its own vocabulary and loss reporting. | Verified schemas, code and conformance notes | Link owning sources |
| M03 | R01 | Source and Pages are at the 0.3.0 generation. npm 0.2.0 and tagged v0.2.0 are the verified published package baseline. | Verified manifest, Actions, release and registry | Preserve dated correction |
| M04 | R02, R05 | Reusable theme tokens, explicit local styling, layout support and final host output are independently testable. Version 13 source uses Indigo for default and dark, with Classic variants for the prior default. | Verified renderer, configs and decision record. Older migration prose differs. | Enrich destination checks |
| M05 | R02 | Paired style files preserve position-sensitive rules for an exact diagram. Rejoined source is the host artifact. Document theming separately checks candidate, original and eligible destinations. | Verified split/rejoin and document scan contracts | Preserve reusable practice |
| M06 | R03 | Preserving disagreement and the omitted negative route makes the archive useful for teaching. The current tutorial uses prepared SVG and publishes a separate reading edition. | Verified source, manifest, delivery and publication records | Link authoritative archive and receipt |
| M07 | R01, R02, R04 | Matching semver can coexist with changed content. The origin, package paths and byte parity determine usable evidence. | Verified tree comparisons for BPMN and Theme Builder mirrors | Preserve discrepancies for owner review |
| M08 | R05, R08 | The native Mermaid 13 ZenUML port, the legacy adapter, and the standalone ZenUML core have distinct parser, version and provenance boundaries. | Verified published manifests, port manifest and current source | Preserve installation distinction |
| M09 | R06 | The editor's source-bearing links, local export, remote renderer and embed need distinct privacy and deployment decisions. | Verified codec, editor and service paths | Preserve host guidance |
| M10 | R07 | Mermaid Bot is a Probot contributor workflow. Pinned handler and test trigger differ, and current deployment is unresolved. | Verified code and test mismatch. Runtime untested. | Preserve evidence limit |

## Normalization exceptions

- Package version, release tag, registry entry, workflow run, deployed asset, host render and reader comprehension retain separate meanings. Historical records are kept with their dates.
- A symlink is counted as a repository entry and inventoried by target string. Its target is not followed. File mode and SHA-256 remain available for each tracked path. Classification and search flags may differ from how a repository documents a file.
- Repository artifacts remain available at the source pins. The extracts reuse architectural and workflow findings, with no copies of credentials, fixtures containing key material, raw private conversations or unpublished manuscript text.
- The top-level indexes and companion extracts distinguish verified source facts, measured data, dated repository claims and unresolved runtime questions.

## Value inventory

- **Process evidence.** Preserve roles, decision authority, exceptions and evidence in the narrative record. Carry stable IDs into the diagram and accompanying text. Inspect gateway branches and failure routes against the record. Use the BPMN plugin's supported subset and separately record any translation loss. [BPMN extract](mermaid-diagram-bpmn-review.md)
- **Visual consistency.** Capture the palette, typography, spacing and local rules together with a destination capability profile. Compare node and edge semantics before and after applying the style. Validate exported source and checked figures on the actual host, using a readable static figure or text where necessary. [Theme Builder extract](mermaid-theme-builder-review.md)
- **Publication evidence.** Keep a source manifest, frozen renders and author decisions so corrections travel with historical examples. For evaluation, measure reader performance and effort separately from valid syntax or attractive output. [First Diagram extract](first-diagram-and-skillz.md)
- **Plugin contracts.** Match runtime bundle and registration method to the needed implementation. Pin the runtime, plugin and host. Treat parse, layout, output and target support as separate evidence. [Engine and ZenUML extract](upstream-engine-and-zenuml.md)
- **Ownership and shareability.** Locate the editing origin for each skill and compare the whole package before promoting a mirror. Use a redacted public example and inspect link payloads before sharing real process content. [Skillz extract](first-diagram-and-skillz.md), [Live Editor extract](mermaid-live-editor-and-bot-review.md)

## Decisions and rationale

1. **Keep the process record authoritative.** Diagram sources and text are selected views over the record. Run reviews against decision rules and exception paths before changing presentation. This protects the evidence exposed by the First Diagram case and the BPMN narrative contract.
2. **Keep a renderer profile with the theme.** Mermaid syntax and visual contracts vary by bundle, family, host and version. Theme Builder is useful when the destination profile and local styles are known. Native BPMN needs its own compatible plugin host.
3. **Use evidence appropriate to the claim.** A package showing 0.3.0 in source, a live guide reporting 0.16.1, and a tagged release describe different surfaces. A passing smoke test describes the exact input, output and host used.
4. **Reuse origin packages and preserve the article history.** The repo family map, published article, tutorial and skill sources already have owners. This review links to those artifacts and adds comparative evidence so their roles remain intact.

## Actionable handoff

For a new diagram, identify its audience, decision and evidence first. Keep narrative and unavailable alternatives traceable. Choose a representation by required semantics, then select the compatible runtime and publication host. Validate syntax, semantics, destination output and reader use. For a visual edit, verify that the meaningful nodes, labels and relationships survive. Keep a pinned render and text fallback if the destination cannot execute the required plugin.

For a source refresh, resolve remote default branches again, compare against the eight pins, and recompute changed path digests, branch and package versions. Revisit source-versus-release differences, same-version package drift, and host-specific support first. Record the exact commit and test for every new runtime claim. Existing publishing and contribution targets provide their own update procedures.

## Reusable methods and assets

- Reproduce snapshot coverage with `git ls-tree -r -z <commit>` and `git cat-file --batch`. Compare SHA-256 against the matching TSV inside [coverage-ledgers.zip](coverage-ledgers.zip) using [coverage.json](coverage.json). Every row has a disposition. Indexed material is not implicitly a reviewed behavior claim.
- Check a mirrored skill by comparing the set of relative paths and the mode and digest for each member. Record files exclusive to either tree and differing common files. Review origin metadata before filing a proposed correction.
- For delivery evidence, pair a source pin and output identity with the version, host, installed plugins, accessibility observations, and narrowly scoped checks. Keep local syntax tests, registry release evidence, and live tests separately traceable.
- For archived examples, preserve a stable source-to-render map and date interpretations. Retain known negative examples with their original assumptions. Start with the [diagram archive](https://github.com/OKHP3/first-diagram-is-a-liar/tree/b49656a9dd6f4183d590e9b3f14dfcd1789e5f7a/archive) and [publication source ledger](https://github.com/OKHP3/first-diagram-is-a-liar/blob/b49656a9dd6f4183d590e9b3f14dfcd1789e5f7a/docs/final-publication/source-ledger.md).

## Open questions and limits

This is a pinned default-branch extraction. Full historical replay, visual interpretation of every asset, execution of every test, and exhaustive semantic reading of generated cases and unrelated skill families are outside its evidence. Earlier article and release records are contextual evidence. No fresh upstream workflow, publishing action, or app deployment was initiated by the extraction. The documentation change follows this repository's own normal validation.

Refresh the exact host support before promising current output, especially for GitHub's Mermaid version, Live Editor's deployed bundle, and any Mermaid 13 registration or theme behavior. A stored GitHub workflow or HTTP observation supports the specific check and time recorded in its extract. The native BPMN contribution proposal, skill mirror changes and bot maintenance questions are recorded as open evidence rather than project commitments.

## Rehydration test

A maintainer can recover the eight source snapshots and verify individual paths, reconstruct the process-to-publication workflow, recover the original experiment and its corrections, and choose an engine, plugin, style profile and validation route from the saved source links. The companion reviews distinguish open evidence gaps from known decisions. Use the content ledger to select the supporting extract without access to the initiating session.

## Provenance and retention

The sources are public GitHub trees and public publication, registry and Actions records observed on December 29, 2026 (Central time). This artifact contains public-safe comparative findings, path metadata and source links. Code, archives and original evidence stay at their owning repositories. The public extracts deliberately omit raw fixture contents and environment-specific details.
