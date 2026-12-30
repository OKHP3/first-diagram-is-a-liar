// Offline reproduction. Run with Node 24 and the two installed packages in the guide.
// The only output is TSV on stdout. Read Git objects directly. Never run fixture code.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const [dependencies, ...roots] = process.argv.slice(2);
if (!dependencies || roots.length !== 8) {
  throw new Error("Supply the dependencies directory and eight Git directories in coverage.json order.");
}
const requireFrom = createRequire(resolve(dependencies, "package.json"));
assert.equal(requireFrom("mermaid/package.json").version, "13.0.0");
assert.equal(requireFrom("@okhp3/mermaid-diagram-bpmn/package.json").version, "0.2.0");
const { createMermaid } = requireFrom("mermaid");
const { bpmnPlugin } = requireFrom("@okhp3/mermaid-diagram-bpmn");
const pins = JSON.parse(readFileSync(new URL("./coverage.json", import.meta.url), "utf8"));
const newHost = (maxEdges) => {
  const host = createMermaid();
  host.initialize({ startOnLoad: false, securityLevel: "strict", ...(maxEdges ? { maxEdges } : {}) });
  return host;
};
const source = new Map();
let archiveRenders = 0;
const rows = ["repository\tpath\tsha256\tresult\ttypeOrError\twarningCodes"];
for (const [i, { repository, commit, entries }] of pins.entries()) {
  const git = (args, input) => execFileSync("git", args, {
    cwd: roots[i], input, maxBuffer: 64 * 1024 * 1024,
  });
  const tree = git(["ls-tree", "-r", "-z", commit]).toString("utf8").split("\0").slice(0, -1);
  assert.equal(tree.length, entries);
  const diagrams = tree.filter((line) => line.endsWith(".mmd"));
  if (repository === "mermaid-js/mermaid") {
    const file = "packages/diagram-zenuml/src/parser/core-oracle.fixture.json";
    source.set("oracle", JSON.parse(git(["show", commit + ":" + file])));
  }
  if (!diagrams.length) continue;
  const blobs = diagrams.map((line) => {
    const [header, path] = line.split("\t");
    const [, type, id] = header.split(" ");
    assert.equal(type, "blob");
    return { path, id };
  });
  const batch = git(["cat-file", "--batch"], blobs.map(({ id }) => id + "\n").join(""));
  let position = 0;
  for (const { id, path } of blobs) {
    const end = batch.indexOf(10, position);
    const [oid, type, size] = batch.toString("ascii", position, end).split(" ");
    assert.equal(oid, id);
    assert.equal(type, "blob");
    const bytes = batch.subarray(end + 1, end + 1 + Number(size));
    position = end + 2 + Number(size);
    assert.equal(batch[position - 1], 10);
    const sha = createHash("sha256").update(bytes).digest("hex");
    const text = bytes.toString("utf8");
    if (repository === "OKHP3/mermaid-diagram-bpmn") source.set(path, text);
    const host = newHost();
    await host.registerPlugins([bpmnPlugin]);
    if (repository === "OKHP3/first-diagram-is-a-liar") {
      const { svg } = await host.render("archive" + archiveRenders++, text);
      assert.ok(svg.includes("<svg") && svg.includes("</svg>"));
      if (/claude-v[12]\.mmd$/.test(path)) {
        assert.ok(svg.includes('data-ast="e:D&gt;F"'));
        assert.ok(svg.includes('data-ast="e:E&gt;C"'));
        assert.equal(svg.includes('data-ast="e:D&gt;E"'), path.endsWith("claude-v1.mmd"));
      }
    }
    let result;
    try {
      result = await host.parse(text);
    } catch (error) {
      rows.push([repository, path, sha, "refused", error.code || error.name, "-"].join("\t"));
      continue;
    }
    const warnings = (result.warnings || []).map((w) => w.code).join(",") || "-";
    rows.push([repository, path, sha, "accepted", result.diagramType, warnings].join("\t"));
  }
  assert.equal(position, batch.length);
}
assert.equal(rows.length - 1, 6114);
assert.equal(archiveRenders, 22);
const probe = "flowchart TD\n  A --> B --> C";
const limits = newHost();
for (const maxEdges of [1, 10, 1]) {
  limits.initialize({ startOnLoad: false, securityLevel: "strict", maxEdges });
  const draw = () => limits.render("limit" + maxEdges, probe);
  if (maxEdges === 1) await assert.rejects(draw, /edge limit exceeded/i);
  else assert.match((await draw()).svg, /<svg\b/);
}
const host = newHost();
const buys = ["app/examples/02-gateway-decision.mmd", "app/examples/08-purchase-order-approval.mmd"];
for (const path of buys) {
  await assert.rejects(() => host.render("plain", source.get(path)), /no diagram type detected/i);
}
await host.registerPlugins([bpmnPlugin]);
for (const [i, path] of buys.entries()) {
  const { svg } = await host.render("purchase" + i, source.get(path));
  for (const marker of ["bpmn-task", "bpmn-event", "bpmn-gateway", "Approved?", "Rejection"]) {
    assert.ok(svg.includes(marker), marker);
  }
  assert.equal(svg.includes("bpmn-flow-default"), i === 0);
}
for (const path of ["app/examples/15-order-to-cash.mmd", "docs/guide/examples/levels.mmd"]) {
  await assert.rejects(() => host.parse(source.get(path)), /lane must be inside a pool/i);
}
assert.equal(source.get("oracle").length, 3);
for (const [i, fixture] of source.get("oracle").entries()) {
  const { svg } = await newHost().render("oracle" + i, fixture.source);
  assert.match(svg, /<svg\b/);
  for (const participant of fixture.expected.participants) assert.ok(svg.includes(participant.label));
}
process.stdout.write(rows.join("\n") + "\n");
