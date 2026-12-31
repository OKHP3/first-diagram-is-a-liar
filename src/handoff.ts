import type { CouncilCriterion } from "./council";
import type { SessionState } from "./session";
import { calculateRoy, getRoyInterpretation } from "./roy";
import { describeDrawing, workbenchStates } from "./workbench";

export const HANDOFF_FILENAME = "first-diagram-is-a-liar-handoff.md";
export const REDACTED_HANDOFF_FILENAME = "first-diagram-is-a-liar-handoff-redacted.md";
export const LEARNER_TEXT_EXPORT_POLICY =
  "Included only after deliberate confirmation for an explicit local export; shared or externally distributed delivery is redacted by default.";
export const REDACTED_LEARNER_TEXT_EXPORT_POLICY =
  "Learner-entered claim, synthesis sentence, and next test are omitted; structural receipts remain available for sharing.";
export type HandoffMode = "full" | "redacted";
export type SharedHandoffOptions = {
  includeLearnerTextConfirmed?: boolean;
};
export const LEARNER_TEXT_FIELD_NAMES = ["premiseClaim", "councilNote", "nextTest"] as const;
export type LearnerTextFieldName = typeof LEARNER_TEXT_FIELD_NAMES[number];

export function getLearnerTextFields(session: SessionState): Record<LearnerTextFieldName, string> {
  return {
    premiseClaim: session.premise.claim,
    councilNote: session.council.note,
    nextTest: session.nextTest,
  };
}

export function getHandoffFilename(mode: HandoffMode): string {
  return mode === "redacted" ? REDACTED_HANDOFF_FILENAME : HANDOFF_FILENAME;
}
export const publicSourceLinks = [
  { label: "GitHub repository / receipts", url: "https://github.com/OKHP3/first-diagram-is-a-liar" },
  { label: "Live long-form article", url: "https://overkillhill.com/writings/first-diagram-is-a-liar/" },
  { label: "LinkedIn article", url: "https://www.linkedin.com/pulse/first-diagram-usually-liar-jamie-hill-lv3hc" },
  { label: "Preserved experiment", url: "https://github.com/OKHP3/first-diagram-is-a-liar/tree/main/archive/diagramming-shootout" },
  { label: "All eight prompts", url: "https://github.com/OKHP3/first-diagram-is-a-liar/tree/main/archive/diagramming-shootout/prompts" },
  { label: "Historical editorial cut", url: "https://github.com/OKHP3/first-diagram-is-a-liar/tree/main/archive/editorial-cut" },
  { label: "Final Cut manuscript", url: "https://github.com/OKHP3/first-diagram-is-a-liar/blob/main/docs/final-publication/master-article.md" },
  { label: "Final Cut reading edition", url: "https://okhp3.github.io/first-diagram-is-a-liar/final-cut.html" },
];

const criterionLabels: Record<CouncilCriterion, string> = {
  fidelity: "Fidelity", clarity: "Clarity", structure: "Structure", hierarchy: "Hierarchy", iteration: "Iteration", usefulness: "Usefulness",
};
const patternLabels: Record<string, string> = {
  "hidden-loop": "Hidden loop", "missing-exception": "Missing exception", "false-certainty": "False certainty", "decorative-complexity": "Decorative complexity",
};

function markdownText(value: string, empty = "Not entered"): string {
  const clean = value.replace(/[\r\n]+/g, " ").replace(/[<>]/g, "").trim()
    .replaceAll("\\", "\\\\").replaceAll("`", "\\`").replaceAll("*", "\\*")
    .replaceAll("_", "\\_").replaceAll("[", "\\[").replaceAll("]", "\\]")
    .replaceAll("#", "\\#").replaceAll("|", "\\|");
  return clean || empty;
}

export function buildHandoffMarkdown(
  session: SessionState,
  generatedDate = session.handoff.generatedDate || "Not generated yet",
  mode: HandoffMode = "full",
): string {
  const workbench = workbenchStates[session.workbench.revision];
  const drawing = describeDrawing(workbench, session.workbench.showLoops);
  const score = calculateRoy(session.roy.words, session.roy.clarity);
  const learnerTextFields = getLearnerTextFields(session);
  const learnerText = (value: string, empty = "Not entered") => mode === "redacted"
    ? "Redacted for sharing — learner-entered text omitted"
    : markdownText(value, empty);
  const exportLabel = mode === "redacted" ? "Redacted sharing packet" : "Full local packet";
  const exportPolicy = mode === "redacted" ? REDACTED_LEARNER_TEXT_EXPORT_POLICY : LEARNER_TEXT_EXPORT_POLICY;
  const checklistItems = [
    ["claim", "The claim is clear before the diagram appears."],
    ["loops", "The revision path is visible, not politely hidden."],
    ["signal", "Every shape removes confusion or earns its space."],
    ["conditions", "Different conditions are labelled before comparison."],
    ["handoff", "The artifact tells the next person what to do."],
  ];
  const sourceList = publicSourceLinks.map((source) => `- [${source.label}](${source.url})`).join("\n");
  const checkedCount = checklistItems.filter(([id]) => session.checklist[id]).length;
  return `# Local Working Handoff

> Browser-generated Markdown for local working continuity. This is a downloaded snapshot, not a cloud backup, durable server storage, or a verdict.

## Export metadata

- **Project:** The First Diagram Is Usually a Liar
- **Content identifier:** first-diagram-is-a-liar
- **Tutorial version:** 1.0
- **Schema version:** ${session.schemaVersion}
- **Generated date:** ${generatedDate}
- **Filename:** \`${getHandoffFilename(mode)}\`
- **Export mode:** ${exportLabel}
- **Privacy boundary:** Assembled in the browser. This packet contains no account, analytics identifier, or server copy. The published site uses Google Analytics to count visits, steps, clicks, and campaign links, and never sends it what the learner types.
- **Learner text policy:** ${exportPolicy}
- **Redaction boundary:** ${mode === "redacted" ? "Personal working text is intentionally omitted from this sharing packet; selected patterns, outcomes, controls, checklist state, and public receipts remain." : "This full local packet keeps the learner-authored working text because the learner explicitly chose a local export."}
- **Completion status:** ${checkedCount === checklistItems.length ? "Ready for review" : "Incomplete by choice"}
- **Important boundary:** This records learning activity. It does not claim that the learner produced a validated diagram.

## Premise

- **Lie pattern:** ${patternLabels[session.premise.pattern] ?? "Not selected"}
- **Bounded claim:** ${learnerText(learnerTextFields.premiseClaim)}

## Current tutorial position

- **Step:** ${String(session.activeStep + 1).padStart(2, "0")} / ${session.activeStep === 0 ? "The premise" : session.activeStep === 1 ? "The exchange rate" : session.activeStep === 2 ? "The workbench" : session.activeStep === 3 ? "The council" : "The handoff"}
- **Visited steps:** ${session.visitedSteps.map((step) => String(step + 1).padStart(2, "0")).join(", ")}

## ROY teaching heuristic

ROY means **Return on Your Words**: useful understanding relative to the effort of creating, reviewing, using, and maintaining an explanation. The sliders illustrate clarity relative to word count only; the score is not a scientific measurement, business ROI, or universal benchmark. Measure reader task accuracy and total effort separately.

- **Words invested:** ${session.roy.words}
- **Clarity delivered:** ${session.roy.clarity}/10
- **Preset used:** ${markdownText(session.roy.preset)}
- **Current ROY readout:** ${score}x
- **Interpretation:** ${getRoyInterpretation(score)}

## Workbench

- **Selected revision:** ${workbench.label}
- **Revision loopbacks:** ${session.workbench.showLoops ? "Visible" : "Hidden"}
- **Visual state:** ${drawing}
- **What changed:** ${workbench.change}
- **Source excerpt:**

\`\`\`text
${workbench.source}
\`\`\`

- **Text alternative:** ${drawing}${session.workbench.showLoops ? ` ${workbench.loopNote}` : ""}

## Council comparison

- **Selected criterion:** ${criterionLabels[session.council.criterion]}
- **Synthesis outcome:** ${session.council.outcome || "Not selected"}
- **Synthesis sentence:** ${learnerText(learnerTextFields.councilNote)}
- **Comparison boundary:** Core Five entries share the central challenge but differ in product access; this is not a controlled comparison. Exhibition, Specialty Notion, Specialty Replit, and Attempted entries remain separate conditions. No overall winner is declared.

## Checklist (${checkedCount}/${checklistItems.length})

${checklistItems.map(([id, label]) => `- [${session.checklist[id] ? "x" : " "}] ${label}`).join("\n")}

## Next test

${learnerText(learnerTextFields.nextTest, "Write the smallest question that could falsify this diagram.")}

## Public receipts

${sourceList}

## Carry-forward summary

This handoff preserves what the learner selected and recorded in this browser session. A reviewer can inspect the premise, heuristic inputs, revision source, comparison condition, checklist, and next test without treating completion as diagram validation.
`;
}

export function buildSharedHandoffMarkdown(
  session: SessionState,
  generatedDate = session.handoff.generatedDate || "Not generated yet",
  options: SharedHandoffOptions = {},
): string {
  return buildHandoffMarkdown(
    session,
    generatedDate,
    options.includeLearnerTextConfirmed === true ? "full" : "redacted",
  );
}