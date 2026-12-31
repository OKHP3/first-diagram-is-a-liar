import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const moduleNames = ["session", "roy", "workbench", "handoff", "analytics"];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertEqual(actual, expected, message) {
  assert(Object.is(actual, expected), `${message} (expected ${String(expected)}, got ${String(actual)})`);
}

function assertDeepEqual(actual, expected, message) {
  assert(JSON.stringify(actual) === JSON.stringify(expected), `${message}\nExpected: ${JSON.stringify(expected)}\nActual: ${JSON.stringify(actual)}`);
}

class MemoryStorage {
  constructor(entries = {}) {
    this.values = new Map(Object.entries(entries));
  }

  getItem(key) {
    return this.values.get(key) ?? null;
  }

  setItem(key, value) {
    this.values.set(key, value);
  }

  removeItem(key) {
    this.values.delete(key);
  }
}

class BlockedStorage {
  getItem() {
    throw new Error("storage blocked");
  }

  setItem() {
    throw new Error("storage blocked");
  }

  removeItem() {
    throw new Error("storage blocked");
  }
}

async function loadModules() {
  const temporaryRoot = await mkdtemp(join(tmpdir(), "first-diagram-contracts-"));
  const temporarySource = join(temporaryRoot, "src");
  await mkdir(temporarySource);

  for (const name of moduleNames) {
    const sourcePath = join(root, "src", `${name}.ts`);
    const source = await readFile(sourcePath, "utf8");
    const rewritten = source.replace(/from (["'])\.\/([^"']+)\1/g, (_, quote, importedName) => (
      `from ${quote}./${importedName}.ts${quote}`
    ));
    await writeFile(join(temporarySource, `${name}.ts`), rewritten);
  }

  const imports = await Promise.all(moduleNames.map(async (name) => (
    await import(pathToFileURL(join(temporarySource, `${name}.ts`)).href)
  )));

  return {
    temporaryRoot,
    session: imports[0],
    roy: imports[1],
    workbench: imports[2],
    handoff: imports[3],
    analytics: imports[4],
  };
}

async function run() {
  const modules = await loadModules();
  const { session, roy, workbench, handoff, analytics } = modules;
  const passed = [];
  const rootAppSource = await readFile(join(root, "src", "App.tsx"), "utf8");
  const archiveRendererSource = await readFile(join(root, "archive", "editorial-cut", "mermaid-init.js"), "utf8");
  const archivePageSource = await readFile(join(root, "archive", "editorial-cut", "index.html"), "utf8");

  try {
    const fixedNow = 1_725_350_400_000;
    const defaultSession = session.createDefaultSession(fixedNow);
    assert(session.validateSession(defaultSession), "the default session should satisfy its own schema");
    assertDeepEqual(session.createDefaultSession(fixedNow), defaultSession, "default sessions should be deterministic for a fixed clock");
    passed.push("default session contract");

    const campaignParameters = analytics.readCampaignParameters(
      "?utm_source=LinkedIn&utm_medium=Organic-Social&utm_campaign=First-Diagram-Is-A-Liar&utm_content=V0-5-Article&email=private%40example.com&gclid=ignored",
    );
    assertDeepEqual(campaignParameters, {
      utm_source: "linkedin",
      utm_medium: "organic-social",
      utm_campaign: "first-diagram-is-a-liar",
      utm_content: "v0-5-article",
    }, "campaign tracking should return only the four normalized allow-listed values");
    assertEqual(
      analytics.readCampaignParameters("?utm_source=linkedin&utm_medium=owned"),
      null,
      "campaign tracking should require all four UTM fields",
    );
    assertEqual(
      analytics.readCampaignParameters("?utm_source=linkedin&utm_medium=owned&utm_campaign=first-diagram-is-a-liar&utm_content=owner%40example.com"),
      null,
      "campaign tracking should reject values that could contain personal data",
    );
    assertEqual(
      analytics.readCampaignParameters("?utm_source=linkedin&utm_source=private&utm_medium=owned&utm_campaign=first-diagram-is-a-liar&utm_content=article"),
      null,
      "campaign tracking should reject ambiguous duplicate parameters",
    );
    assertEqual(
      analytics.sanitizePageLocation(
        "https://okhp3.github.io",
        "/first-diagram-is-a-liar/",
        "?utm_source=LinkedIn&utm_medium=Organic-Social&utm_campaign=First-Diagram-Is-A-Liar&utm_content=V0-5-Article&email=private%40example.com&gclid=ignored",
      ),
      "https://okhp3.github.io/first-diagram-is-a-liar/?utm_source=linkedin&utm_medium=organic-social&utm_campaign=first-diagram-is-a-liar&utm_content=v0-5-article",
      "page locations should drop unapproved query values and fragments",
    );
    assertDeepEqual(analytics.getCtaParameters("start-field-guide"), {
      cta_id: "start-field-guide",
      surface: "hero",
      destination: "tutorial-step-2",
    }, "CTA payloads should use fixed low-cardinality classifications");
    assertEqual(analytics.getCtaParameters("unknown-cta"), null, "unrecognized CTA identifiers should not become event payloads");
    passed.push("privacy-bounded analytics event contract");

    const maxClaim = "x".repeat(session.CLAIM_MAX_LENGTH);
    const validBoundarySession = {
      ...defaultSession,
      activeStep: 4,
      visitedSteps: [0, 4],
      premise: { pattern: "hidden-loop", claim: maxClaim },
      roy: { words: 200, clarity: 10, preset: "" },
      council: { criterion: "usefulness", outcome: "combine", note: maxClaim },
      nextTest: maxClaim,
    };
    assert(session.validateSession(validBoundarySession), "schema boundaries should accept the final tutorial step and maximum text lengths");
    assert(session.validateSession({ ...validBoundarySession, checklist: { claim: false, loops: true } }), "schema should accept a check that was ticked and then unticked");
    assert(!session.validateSession({ ...validBoundarySession, checklist: { claim: "yes" } }), "schema should reject a check that is neither on nor off");
    assert(!session.validateSession({ ...validBoundarySession, activeStep: 5 }), "schema should reject an active step beyond the tutorial");
    assert(!session.validateSession({ ...validBoundarySession, premise: { ...validBoundarySession.premise, claim: `${maxClaim}x` } }), "schema should reject an overlong claim");
    assert(!session.validateSession({ ...validBoundarySession, roy: { ...validBoundarySession.roy, words: 201 } }), "schema should reject words above the allowed range");
    passed.push("session range and text boundaries");

    const versionOneClaim = `  ${"claim ".repeat(40)}  `;
    const versionOneStorage = new MemoryStorage({
      [session.SESSION_STORAGE_KEY]: JSON.stringify({
        schemaVersion: 1,
        premise: { claim: versionOneClaim },
        checklist: { claim: true, handoff: true },
      }),
    });
    const migratedVersionOne = session.loadSession(versionOneStorage, fixedNow);
    assert(migratedVersionOne.available && migratedVersionOne.restored && migratedVersionOne.migrated, "version-one sessions should be reported as restored migrations");
    assertEqual(migratedVersionOne.session.schemaVersion, session.SESSION_SCHEMA_VERSION, "migration should produce the current schema version");
    assertEqual(migratedVersionOne.session.updatedAt, fixedNow, "migration should use the supplied clock");
    assertEqual(migratedVersionOne.session.premise.claim.length, session.CLAIM_MAX_LENGTH, "migration should cap the old premise claim");
    assert(migratedVersionOne.session.checklist.claim && migratedVersionOne.session.checklist.handoff, "migration should preserve valid checklist entries");

    const legacyStorage = new MemoryStorage({
      [session.LEGACY_STORAGE_KEY]: JSON.stringify({ claim: true, loops: true }),
    });
    const migratedLegacy = session.loadSession(legacyStorage, fixedNow);
    assert(migratedLegacy.restored && migratedLegacy.migrated, "legacy storage should be reported as migrated");
    assertDeepEqual(migratedLegacy.session.checklist, { claim: true, loops: true }, "legacy storage should preserve completed checklist entries");
    const untickedSession = { ...defaultSession, premise: { pattern: "hidden-loop", claim: "Keep me" }, checklist: { claim: true, loops: false } };
    const untickedStorage = new MemoryStorage();
    assert(session.persistSession(untickedStorage, untickedSession), "a session with an unticked check should save");
    const reopened = session.loadSession(untickedStorage, fixedNow);
    assert(reopened.restored, "unticking a check should not throw the saved session away");
    assertDeepEqual(reopened.session, untickedSession, "a session with an unticked check should come back unchanged");
    const malformedStorage = new MemoryStorage({ [session.SESSION_STORAGE_KEY]: "{malformed" });
    const malformed = session.loadSession(malformedStorage, fixedNow);
    assert(malformed.available && !malformed.restored && !malformed.migrated, "malformed current storage should safely fall back without claiming restoration");
    const blocked = session.loadSession(new BlockedStorage(), fixedNow);
    assert(!blocked.available && !blocked.restored, "blocked storage should fall back to an unavailable session");
    // A browser that blocks site data throws on the property itself, before any method is called.
    globalThis.window = { get localStorage() { throw new Error("site data blocked"); } };
    try {
      const refused = session.loadSession(session.browserStorage, fixedNow);
      assert(!refused.available && !refused.restored, "a browser that blocks site data should still open a session");
      assert(!session.persistSession(session.browserStorage, refused.session) && !session.resetSession(session.browserStorage),
        "saving and resetting should report blocked site data, not throw");
      globalThis.window = { localStorage: new MemoryStorage() };
      assert(session.persistSession(session.browserStorage, untickedSession) && session.loadSession(session.browserStorage, fixedNow).restored,
        "a browser that allows site data should keep the session");
    } finally {
      delete globalThis.window;
    }
    passed.push("session migration and storage failures");

    assertEqual(roy.calculateRoy(20, 1), 2.5, "ROY should calculate the minimum input edge");
    assertEqual(roy.calculateRoy(200, 10), 2.5, "ROY should calculate the maximum word edge");
    assertEqual(roy.calculateRoy(20, 10), 25, "ROY should calculate the highest bounded score");
    assertEqual(roy.calculateRoy(200, 1), 0.3, "ROY should calculate the lowest bounded score");
    assertEqual(roy.calculateRoy(0, 0), 2.5, "ROY should clamp values below both ranges");
    assertEqual(roy.calculateRoy(999, 999), 2.5, "ROY should clamp values above both ranges");
    assertEqual(roy.getRoyBand(2.49), "needs-work", "ROY should classify scores below the inspect threshold");
    assertEqual(roy.getRoyBand(2.5), "inspect", "ROY should classify the inspect threshold inclusively");
    assertEqual(roy.getRoyBand(5), "earning-space", "ROY should classify the earning threshold inclusively");
    assertEqual(roy.getRoyBand(Number.NaN), "needs-work", "ROY should treat non-finite scores as needs work");
    assertEqual(roy.getRoyPreset("missing"), roy.royPresets[0], "unknown presets should use the first safe preset");
    passed.push("ROY range and band contract");

    assertDeepEqual(Object.keys(workbench.workbenchStates), ["v1", "v2"], "workbench should expose both revisions");
    assert(workbench.workbenchStates.v1.source.includes("flowchart LR") && !workbench.workbenchStates.v1.source.includes("-."),
      "V1 should remain the straight first pass");
    assert(workbench.workbenchStates.v2.source.includes("doubt / revise") && workbench.workbenchStates.v2.source.includes("missing exception"),
      "V2 should expose both revision loopbacks");
    const { v1, v2 } = workbench.workbenchStates;
    assertDeepEqual(workbench.readEdges(v2.source).map((edge) => `${edge.from}${edge.returns ? "-.->" : "-->"}${edge.to}`),
      ["A-->B", "B-->C", "C-->D", "D-.->B", "C-.->A"], "the drawing should take every V2 arrow from the source");
    assertEqual(workbench.readEdges(v1.source).filter((edge) => edge.returns).length, 0, "V1 should have no return path");
    const box = (left, top, width = 156, height = 98) => ({ left, top, right: left + width, bottom: top + height });
    const layouts = {
      wide: { A: box(47, 63), B: box(301, 63), C: box(536, 63), D: box(737, 180) },
      narrow: { A: box(17, 63, 130), B: box(188, 63, 130, 112), C: box(17, 238, 130, 112), D: box(188, 390, 130, 112) },
    };
    const onEdge = ([x, y], { left, top, right, bottom }) => x >= left && x <= right && y >= top && y <= bottom && (x === left || x === right || y === top || y === bottom);
    const crosses = ([[x1, y1], [x2, y2]], { left, top, right, bottom }) => Math.max(x1, x2) > left && Math.min(x1, x2) < right && Math.max(y1, y2) > top && Math.min(y1, y2) < bottom;
    for (const [layout, boxes] of Object.entries(layouts)) {
      for (const edge of workbench.readEdges(v2.source)) {
        const points = workbench.routeEdge(edge, boxes);
        const name = `${layout} ${edge.from} to ${edge.to}`;
        assert(onEdge(points[0], boxes[edge.from]), `${name} should leave from ${edge.from}`);
        assert(onEdge(points.at(-1), boxes[edge.to]), `${name} should end on ${edge.to}`);
        const segments = points.slice(1).map((point, index) => [points[index], point]);
        assert(segments.every(([[x1, y1], [x2, y2]]) => x1 === x2 || y1 === y2), `${name} should run straight along the grid`);
        assert(Object.values(boxes).every((item) => !segments.some((segment) => crosses(segment, item))), `${name} should not run through a box`);
      }
    }
    assert(workbench.describeDrawing(v2, true).includes("from ROY check back to spark") && !workbench.describeDrawing(v2, false).includes("return"),
      "the text alternative should describe the return paths only while they are drawn");
    passed.push("workbench revision contract");

    assert(!rootAppSource.includes('from "mermaid"') && !rootAppSource.includes('from "mermaid/') && !rootAppSource.includes("mermaid.initialize"),
      "the root tutorial should not acquire an opportunistic Mermaid runtime dependency");
    assert(rootAppSource.includes('role="img"') && rootAppSource.includes("aria-label={drawing}"),
      "the fixed workbench SVG should expose an accessible image role and label");
    assert(rootAppSource.includes('<strong>Text alternative:</strong>') && rootAppSource.includes("Illustrative SVG only"),
      "the fixed workbench should keep its prose alternative and honest renderer boundary");
    assert(archiveRendererSource.includes('securityLevel: "strict"') && archiveRendererSource.includes('startOnLoad: false'),
      "the archived renderer should use strict, explicit Mermaid configuration");
    assert(archiveRendererSource.includes("await mermaid.run({ nodes: blocks })") &&
      archiveRendererSource.includes('showFallback(card, "import")') &&
      archiveRendererSource.includes('showFallback(card, "render")') &&
      archiveRendererSource.includes('status.dataset.failureStage = "import-pending"') &&
      archiveRendererSource.includes('status.dataset.failureStage = "render-pending"') &&
      archiveRendererSource.includes("Mermaid import/CDN unavailable") &&
      archiveRendererSource.includes("Mermaid render failed"),
    "archive import/CDN availability and render failures should be identified separately before using the static fallback");
    assert(archiveRendererSource.includes('block.setAttribute("aria-hidden", "true")'),
      "the archive fallback should hide a failed live-render block from assistive technology");
    assert(archiveRendererSource.includes('svg.setAttribute("role", "img")') &&
      archiveRendererSource.includes('svg.setAttribute("aria-label", accessibleName)') &&
      archiveRendererSource.includes('svg.setAttribute("aria-roledescription", "diagram")'),
    "live Mermaid SVGs should expose a named diagram role to assistive technology");
    assert((archivePageSource.match(/class="diagram-fallback"/g) ?? []).length >= 3 &&
      archivePageSource.includes("data-copy-diagram") && archivePageSource.includes("Download source"),
      "featured archive diagrams should retain static fallback, source, and copy affordances");
    passed.push("diagram renderer boundary, security, fallback, and accessibility contracts");

    const learnerTextFixture = {
      premiseClaim: "<script>\n*claim* _alpha_ [link] #tag | pipe \\tick`",
      councilNote: "<script>\n*note* _bravo_ [link] #tag | pipe \\tick`",
      nextTest: "<script>\n*test* _charlie_ [link] #tag | pipe \\tick`",
    };
    assertDeepEqual(Object.keys(learnerTextFixture), handoff.LEARNER_TEXT_FIELD_NAMES,
      "learner text fixture should inventory every learner-editable field included in the handoff");
    const handoffSession = {
      ...defaultSession,
      activeStep: 4,
      visitedSteps: [0, 1, 2, 3, 4],
      premise: { pattern: "hidden-loop", claim: learnerTextFixture.premiseClaim },
      roy: { words: 50, clarity: 7, preset: "useful-compression" },
      workbench: { revision: "v2", showLoops: true },
      council: { criterion: "iteration", outcome: "combine", note: learnerTextFixture.councilNote },
      checklist: { claim: true, loops: true, signal: true, conditions: true, handoff: true },
      nextTest: learnerTextFixture.nextTest,
      handoff: { copied: false, downloaded: false, generatedDate: "2026-09-03" },
    };
    const firstMarkdown = handoff.buildHandoffMarkdown(handoffSession, "2026-09-03");
    const secondMarkdown = handoff.buildHandoffMarkdown(handoffSession, "2026-09-03");
    const explicitFullMarkdown = handoff.buildHandoffMarkdown(handoffSession, "2026-09-03", "full");
    const redactedMarkdown = handoff.buildHandoffMarkdown(handoffSession, "2026-09-03", "redacted");
    const sharedMarkdown = handoff.buildSharedHandoffMarkdown(handoffSession, "2026-09-03");
    const confirmedSharedMarkdown = handoff.buildSharedHandoffMarkdown(handoffSession, "2026-09-03", { includeLearnerTextConfirmed: true });
    assertEqual(firstMarkdown, secondMarkdown, "handoff Markdown should be deterministic for the same session and date");
    assertEqual(firstMarkdown, explicitFullMarkdown, "full handoff Markdown should remain the default export mode");
    assert(firstMarkdown.includes("# Local Working Handoff") && firstMarkdown.includes("- **Step:** 05 / The handoff"),
      "handoff should include export identity and current position");
    assert(firstMarkdown.includes("Export mode:** Full local packet") && firstMarkdown.includes(`Filename:** \`${handoff.HANDOFF_FILENAME}\``),
      "full handoff should identify its local export mode and filename");
    assert(firstMarkdown.includes("Learner text policy:** Included only after deliberate confirmation for an explicit local export"),
      "handoff should state the learner text export policy");
    assert(firstMarkdown.includes("\\*claim\\* \\_alpha\\_ \\[link\\] \\#tag \\| pipe \\\\tick\\`"),
      "handoff should escape Markdown punctuation in learner text");
    assert(!firstMarkdown.includes("<script>") && !firstMarkdown.includes("\n*claim*"),
      "handoff should remove angle brackets and flatten learner line breaks");
    for (const [field, value] of Object.entries(learnerTextFixture)) {
      const escapedMarker = value.match(/\*(\w+)\*/)?.[1];
      assert(escapedMarker && firstMarkdown.includes(`\\*${escapedMarker}\\*`),
        `full handoff should include the learner-editable ${field} fixture`);
    }
    assert(firstMarkdown.includes("- [x] The claim is clear before the diagram appears.") && firstMarkdown.includes("Current ROY readout:** 7x"),
      "handoff should preserve checklist and ROY values");
    assert(firstMarkdown.includes("Selected revision:** V2 / honest revision") && firstMarkdown.includes("Synthesis outcome:** combine"),
      "handoff should preserve workbench and council selections");
    assert(redactedMarkdown.includes("Export mode:** Redacted sharing packet") && redactedMarkdown.includes(`Filename:** \`${handoff.REDACTED_HANDOFF_FILENAME}\``),
      "redacted handoff should identify its sharing mode and filename");
    assert(redactedMarkdown.includes("Privacy boundary:** Assembled in the browser") &&
      redactedMarkdown.includes("Lie pattern:** Hidden loop") &&
      redactedMarkdown.includes("Synthesis outcome:** combine") &&
      redactedMarkdown.includes("- [x] The claim is clear before the diagram appears."),
    "redacted handoff should retain privacy boundary and structural receipts");
    // The packet and the page have to agree with the analytics tag that index.html loads on the published site.
    const loadsAnalytics = (await readFile(join(root, "index.html"), "utf8")).includes("googletagmanager.com/gtag/js");
    const saysSo = { "the full packet": firstMarkdown, "the redacted packet": redactedMarkdown, "the page footer": rootAppSource };
    for (const [place, text] of Object.entries(saysSo)) {
      assertEqual(text.includes("published site uses Google Analytics"), loadsAnalytics, `${place} should say whether the published site uses Google Analytics`);
    }
    for (const [field, value] of Object.entries(learnerTextFixture)) {
      const uniqueMarker = value.match(/_(\w+)_/)?.[1];
      assert(uniqueMarker && !redactedMarkdown.includes(uniqueMarker),
        `redacted handoff should omit the learner-editable ${field} fixture`);
    }
    assert(redactedMarkdown.includes("Redacted for sharing — learner-entered text omitted"),
      "redacted handoff should mark omitted learner-authored text");
    assertEqual(sharedMarkdown, redactedMarkdown, "shared delivery should default to the redacted handoff");
    assertEqual(confirmedSharedMarkdown, explicitFullMarkdown, "shared delivery should include learner text only after explicit confirmation");
    assert(handoff.getHandoffFilename("full") === handoff.HANDOFF_FILENAME &&
      handoff.getHandoffFilename("redacted") === handoff.REDACTED_HANDOFF_FILENAME,
    "handoff mode should select distinct deterministic filenames");
    const v2Packet = (showLoops) => handoff.buildHandoffMarkdown({ ...handoffSession, workbench: { revision: "v2", showLoops } }, "2026-09-03");
    assert(v2Packet(true).includes("from ROY check back to spark") && !/dashed (paths return|arrows mean)/i.test(v2Packet(false)),
      "the handoff should describe the return paths only while they are drawn");
    passed.push("handoff full and redacted deterministic output");
  } finally {
    await rm(modules.temporaryRoot, { recursive: true, force: true });
  }

  console.log(`Pure contract tests: PASS (${passed.length} checks)`);
  passed.forEach((check) => console.log(`- ${check}`));
}

try {
  await run();
} catch (error) {
  console.error(`Pure contract tests: FAIL — ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
