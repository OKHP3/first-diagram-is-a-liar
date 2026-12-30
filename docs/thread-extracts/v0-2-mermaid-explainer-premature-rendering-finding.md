---
title: "v0.2 ROY Diagramming: Mermaid Explained and Premature Rendering"
primary_topic: "v0.2 Mermaid explainer and premature rendering finding"
source_platform: "Claude"
capture_mode: "export-excerpt"
completeness: "partial"
extraction_depth: "balanced"
requested_extraction_depth: "not supplied"
source_title: "v0.2 ROY Diagramming"
source_date: "2026-04-14"
source_time_context: "April 14 to 16, 2026, US Central"
source_locator: "not supplied"
retention_decision: "redacted"
source_independence: "pass"
generated_at: "2026-12-30T05:43:25Z"
schema_version: "2.0"
artifact_type: thread-context-extract
---

# v0.2 ROY Diagramming: Mermaid Explained and Premature Rendering

## Introduction

The v0.2 working session for *The First Diagram Is Usually a Liar* (April 14 to 16, 2026, US Central) added two things to the article: a plain explanation that Mermaid is text a person can type, separate from the Mermaid.ai product, and a finding that Mermaid.ai drew before it understood the context, which the drafts named "premature rendering." It produced a LinkedIn post, a comment, an article patch, a website patch and a page banner. v0.2 shipped on April 16 and was later replaced by the Final Cut.

## Extraction profile

- **Requested depth:** not specified
- **Selected depth:** balanced
- **Selection basis:** default
- **Profile changes:** none
- **Focus areas:** decisions, reusable methods, what shipped
- **Must preserve:** the Mermaid versus Mermaid.ai distinction, the premature rendering finding
- **Safe exclusions:** private locators, personal details, account statistics
- **Coverage rule:** turns grouped by phase; superseded drafts compressed
- **Not carried forward:** earlier drafts, full post and comment text, private workspace links, personal reading habits and audience figures
- **Source-independence test:** pass for purpose, decisions and outcome; the unshipped website patch text and draft files are not included

## Coverage accounting

| Material class | Assessed | Retained | Compressed | Omitted with reason | Missing or unavailable | Notes |
|---|---:|---:|---:|---:|---:|---|
| Turn groups (messages 0 to 54) | 7 | 4 | 2 | 1 | 0 | Later capture runs add nothing about v0.2 |
| Rich elements | 7 | 2 | 3 | 2 | 0 | See element ledger |
| Decisions and alternatives | 10 | 10 | 0 | 0 | 0 | |
| Reusable assets | 5 | 5 | 0 | 0 | 0 | |

## Source synopsis

The author had published v0.1 and wanted v0.2 to teach readers who had never met Mermaid. The point: Mermaid is a text syntax rendered by a JavaScript library. A person can write it in a plain text editor, the way they could hand-write SVG or HTML. AI can produce it faster, but the format is not AI. Mermaid.ai is one product that generates it.

The author then reported a test: the same prompt sequence that went to the other council members also went to Mermaid.ai, which was expected to do best at its own format. It generated diagrams before absorbing the context, and the author found no way to make it hold and discuss first. It did not make the council. The recommendation was a think or discuss mode, then an explicit switch to drawing: "hold hold hold go."

Claude and ChatGPT each drafted the four pieces. Claude merged them, Notion served as editor, Claude reviewed Notion's article and post, and Replit made the site changes. Midway the length goal was reset so the article would not contradict its own argument about return on words. The session ended with a banner line for the article page.

This is one person's trial on the product as it was in April 2026. No transcript of the Mermaid.ai test was supplied. Retest before reusing the claim.

## Turn ledger

| Turn | Role | Role confidence | Boundary evidence | Content elements | Summary |
|---|---|---|---|---|---|
| 0 to 5 | user, assistant | high | structured chat record | E001 | Scope of v0.2, Mermaid explainer, Mermaid.ai finding, first post draft |
| 6 to 13 | user, assistant | high | structured chat record | E002 | Four pieces, two-AI merge, peer review, editor handoff |
| 14 to 25 | user, assistant | high | structured chat record | E007 | Reading time and length math, patch sizing |
| 26 to 31 | user, assistant | high | structured chat record | E002 | Rebuilt article and website patches |
| 32 to 35 | user, assistant | high | structured chat record | E003 | Review of the edited article and post |
| 36 to 49 | user, assistant | high | structured chat record | E004, E005 | Banner lines, link target, Replit prompt |
| 50 to 54 | user, assistant | high | structured chat record | E006 | Later capture runs in December 2026; process only |

## Content element ledger

| Element | Turn | Type | Owner | Fidelity | Source locator | Destination reference | Catalog action |
|---|---|---|---|---|---|---|---|
| E001 | 0 to 5 | citation | assistant | text-extracted | three-line Mermaid flowchart sample | not needed; any basic sample serves | compress |
| E002 | 6 to 31 | generated_file | assistant | text-extracted | draft payloads pasted back as attachments at turns 8, 10 and 28 | decisions, lines and alternatives below | compress |
| E003 | 32 to 35 | file | user | text-extracted | editor's article draft and links to private editor pages | decisions and shipped note below | compress |
| E004 | 36 to 49 | image | user | verbatim | two phone screenshots of the site banner | banner decisions below | omit-with-reason |
| E005 | 48 to 49 | generated_file | assistant | referenced-not-supplied | banner prompt for Replit | rules summarized under reusable methods | retain |
| E006 | 50 to 54 | file | user | metadata-only | capture instructions | none | omit-with-reason |
| E007 | 18 to 20 | file | user | metadata-only | pasted v0.1 article text and page source | public site history | retain |

## Normalization exceptions

The attachments the author supplied were reopened on December 30, 2026. Files the assistant generated in the chat were not opened directly; most of their text comes back in those attachments, except the final two patch files from turn 31. One long pasted message (turn 8) was cut off by the reader; its attachments carry the pasted packages. Project instructions and knowledge files were not supplied. The ChatGPT side survives only as replies the author pasted into the chat. Claim classes below follow the supplied record; assistant statements are not treated as verified facts.

## Value inventory

| Area | Extracted value | Claim class | Source support |
|---|---|---|---|
| Purpose | Ship v0.2: explain Mermaid, report the Mermaid.ai result | stated | turns 0, 2, 6 |
| Context and constraints | Readers may not know Mermaid; LinkedIn post limit of 3,000 characters and article limit of 125,000, as the author stated them (needs verification) | stated | turns 0, 6 |
| Reasoning and alternatives | A wrong diagram can be corrected; a premature one looks plausible and freezes partial understanding | stated | turn 33, editor addition that Claude advised keeping |
| Decisions and outcomes | See next section | stated | turns 9 to 47 |
| Reusable assets | See reusable methods | stated / proposal | turns 2 to 49 |

## Decisions and rationale

| Decision | Rationale |
|---|---|
| Explain Mermaid first | "Mermaid" reads as jargon or as an AI product |
| Critique the product, not the language, and end on a recommendation | So the Mermaid team can use it |
| Keep "premature rendering" as the name | It names a cause, not a complaint |
| Stack "Hold. Hold. Hold. Go." on separate lines in the drafts | Line breaks carry the emphasis where Markdown does not render |
| Pieces complement rather than copy each other | Post and comment drive action; article and site tell the story |
| Website fuller, article tighter | The article has a length cap |
| Drop the one-hour read as a target | Padding would undercut the return-on-words thesis |
| Drop the Mermaid versus Mermaid.ai comparison table | It answered the wrong question |
| Article page gets its own banner, linked to the new section | The sitewide banner sent readers on the article page elsewhere |
| Keep the Starbucks line off the sitewide banner | Too long there; used on the article page only |

## Actionable handoff

- **Current state:** v0.2 is complete and superseded. Nothing from the session is owed.
- **Resume point:** for any article change, start from the current published Final Cut.
- **Required context:** the premature rendering finding is dated and based on one trial.

| Action | Owner | Status | Dependencies | Evidence or acceptance condition |
|---|---|---|---|---|
| Retest Mermaid.ai before restating the critique | user | proposed | access to the product | dated test transcript |

Shipped, checked against OKHP3/overkill-hill commits: reading time changed from 18 to 12 minutes (`eaa2e116`, April 14 US Central), article update (`ea85ffe9`, April 16), article banner (`f4c3615f`, April 16), later visual edition (`69d4e7e3`, April 21), Final Cut (`1ed17e9a`, September 29). The `ea85ffe9` update also changed the sitewide banner to an "Updated v0.2" line and set the reading time back to 18 minutes.

The new page sections came mostly from the editor's article text. The website patch was only partly used: its third heading, "The One That Should Have Won," and a few paragraphs.

## Corrections to what the session said

| Claim in the session | Correction | Basis |
|---|---|---|
| Some assistant drafts listed Replit and left out Gemini in the council | The editor's article listed Claude, ChatGPT, Copilot, Gemini, Notion and Perplexity | editor's draft, turn 32 |
| The pinned comment was about 710 characters | It measured 931 | December 2026 check, not rechecked here |
| Bold text blocks publishing the LinkedIn article | Pasted asterisks are a problem in posts and comments; the article editor has its own bold | general knowledge, not retested |
| The page had about 2,700 visible words | The count was about 2,280 | December 2026 check, not rechecked here |

## Reusable methods and assets

- **The text editor test:** if a person can type the structure by hand, the structure is not AI. "If a stubborn enough person can sit down with a plain text editor and type the structure by hand, the structure itself is not AI." (ChatGPT line, adopted.)
- **Hold, hold, hold, go:** gather context over several turns, then switch explicitly to drawing.
- **One launch, four jobs:** post for the hook and finding, comment as the bridge, article for the story, website for the fullest treatment.
- **Fenced build prompts:** name the one file, list the changes, then list what must not change, and check narrow-screen wrap.
- **Check first-person drafts:** confirm every concrete detail in AI-drafted first-person copy against what the author actually said before publishing.
- **Sizing a patch:** at an assumed 200 words per minute, the session targeted 700 to 900 new words for the website and 500 to 700 for the article (proposal; the rebuilt drafts ran longer).
- **Define before you argue:** ChatGPT pointed to Mermaid's own description, a JavaScript-based diagramming tool that uses Markdown-inspired text definitions ([Mermaid introduction](https://mermaid.js.org/intro/), as cited in April 2026).

Unused lines worth keeping: "It didn't lose because it couldn't draw. It lost because it couldn't wait." (ChatGPT) and "premature diagram commitment" as the runner-up name.

Banner line used: "Starbucks has one. Daryl Hannah played one. Neither one draws flowcharts."

## Open questions and limits

- No transcript of the Mermaid.ai test.
- The exact text posted to LinkedIn for v0.2 was not captured.
- The unshipped website patch is not reproduced here.
- Product behavior may have changed since April 2026.
- A proposed standalone "specialist fails at home" carousel got no decision.

## Rehydration test

| Test | Result | Evidence or gap |
|---|---|---|
| A reader can explain the objective without the source platform | pass | Introduction and synopsis |
| Decisions and consequential rationale are recoverable | pass | Decisions table |
| Current state and next action are unambiguous | pass | Actionable handoff |
| Retained assets are available or missing assets are explicitly cataloged | pass | E002, E006 flagged |
| No source account, thread, project, canvas, or connector is a runtime dependency | pass | No locator is needed to act |

- **Overall source-independence result:** pass
- **Blocked capability, if any:** none for resuming; exact draft wording cannot be reconstructed

## Provenance and retention

- **Capture boundary:** one Claude chat, messages 0 to 54, and the author's attachments, read through the project's chat reader; commits from OKHP3/overkill-hill
- **Completeness:** partial
- **Claude capture method:** export excerpt, read through the project's chat reader
- **Claude Project context:** not supplied
- **Artifact status:** author attachments reviewed; assistant-generated files not opened; no published artifact in this chat was supplied
- **Source time context:** April 14 to 16, 2026, US Central; capture runs December 24 and 25, 2026
- **Retention decision:** redacted
- **Source caveats:** private links, personal details and audience figures removed
