import type { WorkbenchRevision } from "./session";

export type WorkbenchState = {
  revision: WorkbenchRevision;
  label: string;
  source: string;
  change: string;
  visual: string;
  /** What the drawing shows on top of `visual` while the loopbacks are on. */
  loopVisual: string;
  loopNote: string;
};

/** Says only what the drawing shows, so it changes with the loopback switch. */
export function describeDrawing(state: WorkbenchState, showLoops: boolean): string {
  return showLoops && state.loopVisual ? `${state.visual} ${state.loopVisual}` : state.visual;
}

export const workbenchStates: Record<WorkbenchRevision, WorkbenchState> = {
  v1: {
    revision: "v1",
    label: "V1 / tidy first pass",
    source: "flowchart LR\n  A[SPARK] --> B[ROUGH DRAFT]\n  B --> C[ROY CHECK]\n  C --> D[SHIP THE PROOF]",
    change: "V1 draws a confident happy path. It is useful as a diagnostic first pass, but it hides where doubt sends the work backward.",
    visual: "A straight path from spark to rough draft, ROY check, and ship.",
    loopVisual: "",
    loopNote: "No revision loop is shown in this view.",
  },
  v2: {
    revision: "v2",
    label: "V2 / honest revision",
    source: "flowchart LR\n  A[SPARK] --> B[ROUGH DRAFT]\n  B --> C[ROY CHECK]\n  C --> D[SHIP THE PROOF]\n  D -. doubt / revise .-> B\n  C -. missing exception .-> A",
    change: "V2 keeps the same destination but exposes doubt, revision, and the return to an earlier assumption. The dashed paths are part of the proof.",
    visual: "A forward path from spark to rough draft, ROY check, and ship.",
    loopVisual: "Two dashed paths return: doubt goes from ship back to rough draft, and a missing exception goes from ROY check back to spark.",
    loopNote: "Dashed arrows mean revision: doubt, revise, and try again.",
  },
};

export type DrawnEdge = { from: string; to: string; returns: boolean; label: string };
export type Box = { left: number; top: number; right: number; bottom: number };
export type Boxes = Record<string, Box>;
export type Point = [x: number, y: number];

/** Reads the arrows out of the source excerpt, so the drawing can't say something else. */
export function readEdges(source: string): DrawnEdge[] {
  return source.split("\n").flatMap((line): DrawnEdge[] => {
    const forward = /^\s*(\w+)(?:\[[^\]]*\])? --> (\w+)/.exec(line);
    if (forward) return [{ from: forward[1], to: forward[2], returns: false, label: "" }];
    const back = /^\s*(\w+) -\. (.+?) \.-> (\w+)/.exec(line);
    return back ? [{ from: back[1], to: back[3], returns: true, label: back[2] }] : [];
  });
}

const middle = (a: number, b: number) => Math.round((a + b) / 2);

/** Corners of one arrow. It starts on the edge of its first box and ends on the edge of its second. */
export function routeEdge(edge: DrawnEdge, boxes: Boxes): Point[] {
  const from = boxes[edge.from];
  const to = boxes[edge.to];
  const fromX = middle(from.left, from.right);
  const toX = middle(to.left, to.right);
  const sameRow = from.top === to.top;
  const sameColumn = from.left === to.left;

  if (edge.returns) {
    if (sameRow) {
      const above = from.top - 28;
      return [[fromX, from.top], [fromX, above], [toX, above], [toX, to.top]];
    }
    // The narrow layout has two columns. Going back up along the outside keeps clear of the way down.
    if (sameColumn) {
      const x = Object.values(boxes).some((box) => box.left < from.left) ? from.right - 24 : from.left + 24;
      return [[x, from.top], [x, to.bottom]];
    }
    const below = from.bottom + 44;
    return [[fromX, from.bottom], [fromX, below], [toX, below], [toX, to.bottom]];
  }

  if (sameRow) {
    const y = middle(from.top, Math.min(from.bottom, to.bottom));
    return [[from.right, y], [to.left, y]];
  }
  if (toX > from.right) {
    const y = middle(from.top, from.bottom);
    return [[from.right, y], [toX, y], [toX, to.top]];
  }
  const y = middle(from.bottom, to.top);
  return [[fromX, from.bottom], [fromX, y], [to.right - 24, y], [to.right - 24, to.top]];
}

export const pathOf = (points: Point[]) => points.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join(" ");
