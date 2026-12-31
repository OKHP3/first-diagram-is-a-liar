import { access, mkdtemp, rm } from "node:fs/promises";
import { constants } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { createServer } from "node:net";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const mobileWidth = 390;
const briefStorageKey = "first-diagram-progress";
const sessionStorageKey = "first-diagram-session";
const handoffFilename = "first-diagram-is-a-liar-handoff.md";
const redactedHandoffFilename = "first-diagram-is-a-liar-handoff-redacted.md";
const archivePath = "/archive/editorial-cut/index.html";
const mermaidModulePattern = "*cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs*";
const learnerTextFixture = {
  premiseClaim: "The tidy line hides a retry.",
  councilNote: "Borrow the loop and reject the decoration.",
  nextTest: "Test whether the loop is visible to a new reader.",
};

async function hasExecutable(command) {
  if (isAbsolute(command) || command.includes("/")) {
    try {
      await access(command, constants.X_OK);
      return true;
    } catch {
      return false;
    }
  }
  return await new Promise((resolveResult) => {
    const probe = spawn("sh", ["-c", `command -v "${command}"`]);
    probe.on("close", (code) => resolveResult(code === 0));
    probe.on("error", () => resolveResult(false));
  });
}

async function findAvailableBrowser() {
  for (const candidate of [
    process.env.CHROMIUM_PATH,
    "chromium",
    "chromium-browser",
    "google-chrome",
    "google-chrome-stable",
  ].filter(Boolean)) {
    if (await hasExecutable(candidate)) return candidate;
  }
  return null;
}

async function freePort() {
  return await new Promise((resolvePort, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close();
        reject(new Error("Could not determine a free local port."));
        return;
      }
      server.close(() => resolvePort(address.port));
    });
  });
}

async function waitForHttp(url, timeoutMs = 15_000) {
  const deadline = Date.now() + timeoutMs;
  let lastError = "no response";
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
      lastError = `HTTP ${response.status}`;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 100));
  }
  throw new Error(`Timed out waiting for ${url} (${lastError}).`);
}

async function isTutorialApp(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) return false;
    const html = await response.text();
    return html.includes('<div id="root"></div>') && html.includes("/src/main.tsx");
  } catch {
    return false;
  }
}

class DevToolsClient {
  runtimeErrors = [];
  constructor(url) {
    this.url = url;
    this.nextId = 0;
    this.pending = new Map();
    this.socket = null;
  }

  async connect() {
    this.socket = new WebSocket(this.url);
    await new Promise((resolveConnection, rejectConnection) => {
      this.socket.addEventListener("open", resolveConnection, { once: true });
      this.socket.addEventListener("error", () => rejectConnection(new Error("Could not connect to Chromium.")), { once: true });
    });
    this.socket.addEventListener("message", (event) => {
      const message = JSON.parse(String(event.data));
      if (message.method === "Runtime.exceptionThrown") {
        const detail = message.params.exceptionDetails;
        this.runtimeErrors.push(detail.exception?.description ?? detail.text);
      }
      if (!message.id) return;
      const request = this.pending.get(message.id);
      if (!request) return;
      this.pending.delete(message.id);
      if (message.error) request.reject(new Error(`${message.error.message} (${message.error.code})`));
      else request.resolve(message.result);
    });
    this.socket.addEventListener("close", () => {
      for (const request of this.pending.values()) request.reject(new Error("Chromium connection closed."));
      this.pending.clear();
    });
  }

  async send(method, params = {}) {
    if (!this.socket) throw new Error("Chromium connection is not open.");
    const id = ++this.nextId;
    return await new Promise((resolveResponse, rejectResponse) => {
      this.pending.set(id, { resolve: resolveResponse, reject: rejectResponse });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression, scope) {
    let result;
    try {
      result = await this.send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
    } catch (error) {
      throw new Error(`${scope}: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (result.exceptionDetails) {
      const description = result.exceptionDetails.exception?.description
        ?? result.exceptionDetails.text
        ?? "browser evaluation failed";
      throw new Error(`${scope}: ${description}`);
    }
    return result.result?.value;
  }
}

function assert(condition, scope, message) {
  if (!condition) throw new Error(`Acceptance failure [${scope}]: ${message}`);
}

function archiveLiveRenderDiagnosis(failureStages) {
  const stages = new Set(failureStages);
  if (stages.has("import") || stages.has("import-pending")) return "Mermaid import/CDN availability";
  if (stages.has("render") || stages.has("render-pending")) return "Mermaid live rendering";
  return "all-featured-diagrams-rendered prerequisite";
}

async function waitFor(client, expression, scope, timeoutMs = 5_000) {
  const deadline = Date.now() + timeoutMs;
  let lastError;
  while (Date.now() < deadline) {
    try {
      if (await client.evaluate(expression, scope)) return;
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 50));
  }
  const detail = lastError instanceof Error ? ` (${lastError.message})` : "";
  throw new Error(`Acceptance failure [${scope}]: timed out${detail}`);
}

async function reloadTutorial(client) {
  // Page.reload returns before navigation starts. Exclude the old document
  // from readiness checks so persistence assertions cannot race navigation.
  await client.evaluate("window.__acceptanceReloadPending = true", "reload marker");
  await client.send("Page.reload", { ignoreCache: true });
  await waitFor(client, `!window.__acceptanceReloadPending && document.readyState === "complete" && Boolean(document.querySelector(".app-shell"))`, "new tutorial document");
}

async function click(client, selector, scope) {
  await client.evaluate(`(() => {
    const control = document.querySelector(${JSON.stringify(selector)});
    if (!control) throw new Error("control not found: " + ${JSON.stringify(selector)});
    control.click();
    return true;
  })()`, scope);
}

async function pressKey(client, key, code, keyCode, scope) {
  await client.send("Input.dispatchKeyEvent", {
    type: "rawKeyDown",
    key,
    code,
    windowsVirtualKeyCode: keyCode,
    nativeVirtualKeyCode: keyCode,
  });
  await client.send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key,
    code,
    windowsVirtualKeyCode: keyCode,
    nativeVirtualKeyCode: keyCode,
  });
}

async function setRange(client, selector, value, scope) {
  await client.evaluate(`(() => {
    const control = document.querySelector(${JSON.stringify(selector)});
    if (!(control instanceof HTMLInputElement)) throw new Error("range control not found");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(control, ${JSON.stringify(String(value))});
    control.dispatchEvent(new Event("input", { bubbles: true }));
    control.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  })()`, scope);
}

async function assertActiveStep(client, index, scope) {
  const active = await client.evaluate(`(() => {
    const current = document.querySelector('.rail-step[aria-current="step"]');
    return current ? [...document.querySelectorAll(".rail-step")].indexOf(current) : -1;
  })()`, scope);
  assert(active === index, scope, `expected step ${index + 1} to be active, got ${active + 1}`);
}

async function getPageTarget(debugPort) {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      const page = targets.find((target) => target.type === "page" && target.webSocketDebuggerUrl);
      if (page) return page;
    } catch {
      // Chromium may need a moment to publish the target.
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 100));
  }
  throw new Error("Timed out waiting for Chromium's local page target.");
}

async function terminateProcess(child) {
  if (!child || child.exitCode !== null) return;
  const exited = new Promise((resolveExit) => child.once("exit", resolveExit));
  const signal = process.platform === "win32" ? "SIGTERM" : "SIGTERM";
  try {
    if (process.platform === "win32") child.kill(signal);
    else process.kill(-child.pid, signal);
  } catch {
    child.kill(signal);
  }
  await Promise.race([exited, new Promise((resolveDelay) => setTimeout(resolveDelay, 1_000))]);
  if (child.exitCode === null) {
    try {
      if (process.platform === "win32") child.kill("SIGKILL");
      else process.kill(-child.pid, "SIGKILL");
    } catch {
      child.kill("SIGKILL");
    }
    await Promise.race([exited, new Promise((resolveDelay) => setTimeout(resolveDelay, 500))]);
  }
}

async function runAcceptance() {
  const browser = await findAvailableBrowser();
  assert(browser, "environment/browser prerequisite", "Chromium or Chrome was not found. Set CHROMIUM_PATH to an executable browser.");

  const debugPort = await freePort();
  const userDataDir = await mkdtemp(`${tmpdir()}/first-diagram-acceptance-`);
  let server;
  let chromium;
  let client;
  let serverOutput = "";
  let browserOutput = "";
  let appUrl;
  const passed = [];

  assert(
    archiveLiveRenderDiagnosis(["import-pending"]) === "Mermaid import/CDN availability"
      && archiveLiveRenderDiagnosis(["import"]) === "Mermaid import/CDN availability"
      && archiveLiveRenderDiagnosis(["render-pending"]) === "Mermaid live rendering"
      && archiveLiveRenderDiagnosis(["render"]) === "Mermaid live rendering"
      && archiveLiveRenderDiagnosis([]) === "all-featured-diagrams-rendered prerequisite",
    "archive live-render failure classification",
    "import availability and rendering failures were not kept distinct",
  );
  passed.push("archive Mermaid import/CDN versus render failure diagnosis");

  try {
    const existingAppUrl = "http://127.0.0.1:5000/";
    if (await isTutorialApp(existingAppUrl)) {
      appUrl = existingAppUrl;
      passed.push("reuse running local app");
    } else {
      const appPort = await freePort();
      server = spawn(process.execPath, [
        resolve(root, "node_modules/vite/bin/vite.js"),
        "--host",
        "127.0.0.1",
        "--port",
        String(appPort),
      ], {
        cwd: root,
        env: { ...process.env, NODE_ENV: "development" },
        stdio: ["ignore", "pipe", "pipe"],
        detached: process.platform !== "win32",
        windowsHide: true,
      });
      server.stdout.on("data", (chunk) => { serverOutput += chunk; });
      server.stderr.on("data", (chunk) => { serverOutput += chunk; });
      appUrl = `http://127.0.0.1:${appPort}/`;
      await waitForHttp(appUrl);
    }

    chromium = spawn(browser, [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-networking",
      "--disable-component-update",
      "--disable-sync",
      `--user-data-dir=${userDataDir}`,
      "--remote-debugging-address=127.0.0.1",
      `--remote-debugging-port=${debugPort}`,
      appUrl,
    ], { stdio: ["ignore", "ignore", "pipe"], detached: process.platform !== "win32" });
    chromium.stderr.on("data", (chunk) => { browserOutput += chunk; });
    const target = await getPageTarget(debugPort);
    client = new DevToolsClient(target.webSocketDebuggerUrl);
    await client.connect();
    await client.send("Page.enable");
    await client.send("Network.enable");
    // Exercise usable fallback fonts without depending on a third-party font
    // service completing before the document load event.
    await client.send("Network.setBlockedURLs", { urls: [mermaidModulePattern,
      "*fonts.googleapis.com/*", "*fonts.gstatic.com/*"] });
    await client.send("Runtime.enable");
    await client.send("Page.navigate", { url: appUrl });
    await waitFor(client, `document.readyState === "complete" && Boolean(document.querySelector(".app-shell"))`, "application startup");
    await client.evaluate(`localStorage.removeItem(${JSON.stringify(briefStorageKey)}); localStorage.removeItem(${JSON.stringify(sessionStorageKey)})`, "clean acceptance state");
    await reloadTutorial(client);
    await waitFor(client, `document.readyState === "complete" && Boolean(document.querySelector(".app-shell"))`, "application startup");
    await client.evaluate(`localStorage.setItem(${JSON.stringify(sessionStorageKey)}, "{malformed")`, "malformed session setup");
    await reloadTutorial(client);
    await waitFor(client, `document.readyState === "complete" && Boolean(document.querySelector(".app-shell"))`, "malformed session recovery");
    const malformedRecovery = await client.evaluate('({ active: document.querySelector(\'.rail-step[aria-current="step"]\')?.textContent, status: document.querySelector(".session-status")?.textContent })', "malformed session recovery");
    assert(malformedRecovery.active?.includes("Spot the lie") && malformedRecovery.status?.includes("Saved locally"), "malformed session recovery", `malformed local state did not safely fall back while preserving storage availability: ${JSON.stringify(malformedRecovery)}`);
    await client.evaluate(`localStorage.removeItem(${JSON.stringify(sessionStorageKey)})`, "clean malformed session state");
    await reloadTutorial(client);
    await waitFor(client, `document.readyState === "complete" && Boolean(document.querySelector(".app-shell"))`, "clean session recovery");
    passed.push("malformed session recovery");

    const railCount = await client.evaluate('document.querySelectorAll(".rail-step").length', "step rail");
    assert(railCount === 5, "step rail", `expected five tutorial steps, found ${railCount}`);
    passed.push("five-step rail");
    await assertActiveStep(client, 0, "step 1 active semantics");
    const accessibility = await client.evaluate(`(() => {
      const skip = document.querySelector(".skip-link");
      const main = document.querySelector("#main-content");
      const buttons = [...document.querySelectorAll(".rail-step")];
      skip?.focus();
      return {
        skipFocusable: document.activeElement === skip,
        mainFocusable: main?.getAttribute("tabindex") === "-1",
        labeledSteps: buttons.every((button) => Boolean(button.getAttribute("aria-label"))),
        exactlyOneCurrent: buttons.filter((button) => button.getAttribute("aria-current") === "step").length === 1,
      };
    })()`, "step 1 keyboard semantics");
    assert(accessibility.skipFocusable, "step 1 keyboard semantics", "skip link could not receive focus");
    assert(accessibility.mainFocusable, "step 1 keyboard semantics", "main content is not programmatically focusable");
    assert(accessibility.labeledSteps, "step 1 keyboard semantics", "a tutorial step control has no accessible label");
    assert(accessibility.exactlyOneCurrent, "step 1 active semantics", "expected exactly one aria-current step");
    passed.push("keyboard-relevant labels and active-step semantics");

    await click(client, '.pattern-choice input[value="hidden-loop"]', "step 1 premise pattern");
    await client.evaluate(`(() => { const field = document.querySelector("#claim"); if (!(field instanceof HTMLTextAreaElement)) throw new Error("claim field missing"); const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set; setter.call(field, ${JSON.stringify(learnerTextFixture.premiseClaim)}); field.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`, "step 1 bounded claim");
    const premise = await client.evaluate('({ pattern: document.querySelector(\'.pattern-choice input:checked\')?.value, claim: document.querySelector("#claim")?.value })', "step 1 premise capture");
    assert(premise.pattern === "hidden-loop" && premise.claim === learnerTextFixture.premiseClaim, "step 1 premise capture", "pattern or bounded claim did not persist in the UI");
    passed.push("bounded premise capture");

    await click(client, ".hero-actions .button-primary", "step 1 start control");
    await waitFor(client, 'document.querySelector(".section-intro h2")?.textContent.includes("Measure what the picture bought")', "step 2 navigation");
    await assertActiveStep(client, 1, "step 2 active semantics");
    passed.push("step 1 to step 2 navigation");

    const initialRoy = await client.evaluate('document.querySelector(".roy-number")?.textContent.trim()', "step 2 ROY readout");
    assert(initialRoy === "7x", "step 2 ROY readout", `expected initial ROY of 7x, got ${initialRoy}`);
    await setRange(client, "#words", 100, "step 2 words control");
    await waitFor(client, 'document.querySelector(".roy-number")?.textContent.trim() === "3.5x"', "step 2 ROY recalculation");
    await setRange(client, "#clarity", 10, "step 2 clarity control");
    await waitFor(client, 'document.querySelector(".roy-number")?.textContent.trim() === "5x"', "step 2 ROY recalculation");
    const labeledRanges = await client.evaluate(`(() => [...document.querySelectorAll('input[type="range"]')].every((input) => {
      const label = document.querySelector('label[for="' + input.id + '"]');
      return Boolean(input.id && label);
    }))()`, "step 2 range labels");
    assert(labeledRanges, "step 2 range labels", "a ROY range control is missing its associated label");
    passed.push("ROY controls and live recalculation");

    await click(client, ".step-nav .button-primary", "step 2 next control");
    await waitFor(client, 'document.querySelector(".section-intro h2")?.textContent.includes("Draw the truth")', "step 3 navigation");
    await assertActiveStep(client, 2, "step 3 active semantics");
    const workbenchAccessibility = await client.evaluate(`(() => {
      const svg = document.querySelector(".diagram-lines");
      const textAlternative = document.querySelector(".text-alternative");
      const boundary = document.querySelector(".illustrative-note");
      return {
        svgRole: svg?.getAttribute("role"),
        svgLabel: svg?.getAttribute("aria-label"),
        hasTextAlternative: Boolean(textAlternative?.textContent?.includes("Text alternative:")),
        hasBoundaryNote: Boolean(boundary?.textContent?.includes("not a live Mermaid parser")),
        hasRuntimeMermaidBlock: Boolean(document.querySelector(".mermaid")),
      };
    })()`, "step 3 SVG fallback accessibility");
    assert(workbenchAccessibility.svgRole === "img" && Boolean(workbenchAccessibility.svgLabel),
      "step 3 SVG fallback accessibility", "the fixed teaching SVG must expose an accessible image role and label");
    assert(workbenchAccessibility.hasTextAlternative && workbenchAccessibility.hasBoundaryNote,
      "step 3 SVG fallback accessibility", "the workbench must retain its prose alternative and honest renderer boundary");
    assert(!workbenchAccessibility.hasRuntimeMermaidBlock,
      "step 3 SVG fallback accessibility", "the root tutorial must not render a Mermaid block at runtime");
    passed.push("fixed SVG fallback and text alternative accessibility");
    const loopState = await client.evaluate(`(() => {
      const toggle = document.querySelector(".toggle-button");
      const lines = [...document.querySelectorAll(".loop-line")];
      return {
        pressed: toggle?.getAttribute("aria-pressed"),
        visible: lines.every((line) => getComputedStyle(line).opacity === "1"),
      };
    })()`, "step 3 revision loop state");
    assert(loopState.pressed === "true" && loopState.visible, "step 3 revision loop state", "revision loopbacks should be visible initially");
    const arrows = await client.evaluate(`(() => {
      const near = (point, box) => point.x >= box.left - 2 && point.x <= box.right + 2 && point.y >= box.top - 2 && point.y <= box.bottom + 2;
      return [...document.querySelectorAll(".diagram-lines path[data-from]")].map((path) => {
        const matrix = path.getScreenCTM();
        const at = (length) => path.getPointAtLength(length).matrixTransform(matrix);
        const box = (id) => document.querySelector('[data-node="' + id + '"]').getBoundingClientRect();
        return { name: path.dataset.from + path.dataset.to, starts: near(at(0), box(path.dataset.from)), ends: near(at(path.getTotalLength()), box(path.dataset.to)) };
      });
    })()`, "step 3 arrows");
    assert(arrows.map((arrow) => arrow.name).join(" ") === "AB BC CD DB CA" && arrows.every((arrow) => arrow.starts && arrow.ends),
      "step 3 arrows", `every V2 arrow should run between the two boxes its source names: ${JSON.stringify(arrows)}`);
    passed.push("V2 drawing matches its source");
    await click(client, ".toggle-button", "step 3 loopback toggle");
    await waitFor(client, 'document.querySelector(".toggle-button")?.getAttribute("aria-pressed") === "false" && [...document.querySelectorAll(".loop-line")].every((line) => getComputedStyle(line).opacity === "0")', "step 3 loopback toggle");
    await click(client, ".toggle-button", "step 3 loopback toggle");
    await waitFor(client, 'document.querySelector(".toggle-button")?.getAttribute("aria-pressed") === "true"', "step 3 loopback toggle");
    passed.push("revision-loop visibility toggle");
    await click(client, '.revision-tabs button[role="tab"]:first-child', "step 3 V1 revision");
    const v1 = await client.evaluate('({ source: document.querySelector(".workbench-evidence pre")?.textContent, change: document.querySelector(".workbench-evidence p")?.textContent, selected: document.querySelector(\'.revision-tabs [aria-selected="true"]\')?.textContent })', "step 3 V1 source");
    assert(v1.selected?.includes("V1") && v1.source?.includes("flowchart LR") && v1.change?.includes("V1 draws"), "step 3 V1 source", "V1 tab did not synchronize source and explanation");
    await click(client, '.revision-tabs button[role="tab"]:last-child', "step 3 V2 revision");
    const v2 = await client.evaluate('({ source: document.querySelector(".workbench-evidence pre")?.textContent, change: document.querySelector(".workbench-evidence p")?.textContent })', "step 3 V2 source");
    assert(v2.source?.includes("doubt / revise") && v2.change?.includes("V2 keeps"), "step 3 V2 source", "V2 tab did not synchronize source and explanation");
    passed.push("source-first V1/V2 comparison");

    await click(client, ".step-nav .button-primary", "step 3 next control");
    await waitFor(client, 'document.querySelector(".section-intro h2")?.textContent.includes("Use disagreement")', "step 4 navigation");
    await assertActiveStep(client, 3, "step 4 active semantics");
    const tiers = await client.evaluate(`(() => [...document.querySelectorAll(".tier-pill")].reduce((counts, pill) => {
      const tier = pill.textContent.trim();
      counts[tier] = (counts[tier] ?? 0) + 1;
      return counts;
    }, {}))()`, "step 4 Council condition labels");
    for (const [tier, expected] of Object.entries({ "Core Five": 5, Exhibition: 1, "Specialty Notion": 1, "Specialty Replit": 1, Attempted: 1 })) {
      assert(tiers[tier] === expected, "step 4 Council condition labels", `expected ${expected} ${tier} label(s), found ${tiers[tier] ?? 0}`);
    }
    passed.push("Council taxonomy labels");
    await click(client, 'input[name="criterion"][value="iteration"]', "step 4 criterion");
    await click(client, 'input[name="outcome"][value="combine"]', "step 4 synthesis outcome");
    await client.evaluate(`(() => { const field = document.querySelector("#synthesis-note"); if (!(field instanceof HTMLTextAreaElement)) throw new Error("synthesis field missing"); const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set; setter.call(field, ${JSON.stringify(learnerTextFixture.councilNote)}); field.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`, "step 4 synthesis note");
    const synthesis = await client.evaluate('({ criterion: document.querySelector(\'input[name="criterion"]:checked\')?.value, outcome: document.querySelector(\'input[name="outcome"]:checked\')?.value, note: document.querySelector("#synthesis-note")?.value })', "step 4 synthesis state");
    assert(synthesis.criterion === "iteration" && synthesis.outcome === "combine" && synthesis.note?.includes("Borrow the loop"), "step 4 synthesis state", "criterion or synthesis did not persist");
    passed.push("criterion and synthesis capture");

    await click(client, ".step-nav .button-primary", "step 4 next control");
    await waitFor(client, 'document.querySelector(".section-intro h2")?.textContent.includes("Ship the proof")', "step 5 navigation");
    await assertActiveStep(client, 4, "step 5 active semantics");
    const unchecked = await client.evaluate('document.querySelectorAll(".check-row input:not(:checked)").length', "step 5 checklist");
    assert(unchecked === 5, "step 5 checklist", `expected five unchecked items after a clean start, found ${unchecked}`);
    for (let index = 1; index <= 5; index += 1) {
      await click(client, `.check-row:nth-of-type(${index})`, `step 5 checklist item ${index}`);
    }
    await waitFor(client, 'document.querySelector(".panel-kicker")?.textContent.includes("5 OF 5")', "step 5 checklist completion");
    const completion = await client.evaluate(`(() => ({
      checked: document.querySelectorAll(".check-row input:checked").length,
      completedRail: document.querySelectorAll(".rail-step.is-complete").length,
    }))()`, "step 5 checklist completion");
    assert(completion.checked === 5, "step 5 checklist completion", `expected five checked items, found ${completion.checked}`);
    assert(completion.completedRail === 5, "step 5 checklist completion", "completed checklist did not mark the tutorial rail complete");
    passed.push("checklist completion");

    await client.evaluate(`(() => { const field = document.querySelector("#next-test"); if (!(field instanceof HTMLTextAreaElement)) throw new Error("next test field missing"); const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set; setter.call(field, ${JSON.stringify(learnerTextFixture.nextTest)}); field.dispatchEvent(new Event("input", { bubbles: true })); return field.value; })()`, "step 5 next test");

    await client.evaluate(`(() => {
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
      return navigator.clipboard === undefined;
    })()`, "step 5 clipboard fallback setup");
    await click(client, ".copy-brief-button", "step 5 copy control");
    await waitFor(client, 'document.querySelector(".copy-status")?.textContent.includes("Clipboard access is unavailable")', "step 5 clipboard fallback feedback");
    const retryLabel = await client.evaluate('document.querySelector(".copy-brief-button")?.textContent.includes("Try copying again")', "step 5 clipboard fallback feedback");
    assert(retryLabel, "step 5 clipboard fallback feedback", "copy control did not expose its retry state");
    passed.push("clipboard failure feedback");

    await client.evaluate(`(() => {
      window.__handoffCapture = { download: "", textPromise: null };
      URL.createObjectURL = (blob) => {
        window.__handoffCapture.textPromise = blob.text();
        return "blob:acceptance-capture";
      };
      HTMLAnchorElement.prototype.click = function () {
        window.__handoffCapture.download = this.download;
      };
      return true;
    })()`, "step 5 local handoff capture setup");
    await click(client, ".download-handoff-button", "step 5 default Markdown handoff download");
    const redactedHandoff = await client.evaluate(`(async () => ({
      filename: window.__handoffCapture.download,
      content: await window.__handoffCapture.textPromise,
    }))()`, "step 5 default Markdown handoff content");
    assert(redactedHandoff.filename === redactedHandoffFilename, "step 5 default redacted Markdown handoff filename", `unexpected redacted filename: ${redactedHandoff.filename}`);
    for (const expected of [
      "Export mode:** Redacted sharing packet",
      "Privacy boundary:** Assembled in the browser",
      "Lie pattern:** Hidden loop",
      "Synthesis outcome:** combine",
      "Redacted for sharing — learner-entered text omitted",
      "https://github.com/OKHP3/first-diagram-is-a-liar/tree/main/archive/editorial-cut",
    ]) {
      assert(redactedHandoff.content.includes(expected), "step 5 default redacted Markdown handoff content", `redacted export is missing ${expected}`);
    }
    for (const omitted of Object.values(learnerTextFixture)) {
      assert(!redactedHandoff.content.includes(omitted), "step 5 redacted Markdown handoff content", `redacted export leaked learner text: ${omitted}`);
    }
    await client.evaluate(`window.confirm = () => false`, "step 5 full packet declined confirmation setup");
    await click(client, 'input[name="handoff-mode"][value="full"]', "step 5 full packet declined confirmation");
    const remainsRedacted = await client.evaluate('document.querySelector(\'input[name="handoff-mode"][value="redacted"]\')?.checked', "step 5 full packet declined confirmation");
    assert(remainsRedacted, "step 5 full packet declined confirmation", "declining confirmation should keep the redacted packet selected");
    await client.evaluate(`window.confirm = () => true`, "step 5 full packet accepted confirmation setup");
    await click(client, 'input[name="handoff-mode"][value="full"]', "step 5 full packet accepted confirmation");
    await waitFor(client, 'document.querySelector(\'input[name="handoff-mode"][value="full"]\')?.checked === true', "step 5 full packet accepted confirmation");
    await click(client, ".download-handoff-button", "step 5 full Markdown handoff download");
    const firstHandoff = await client.evaluate(`(async () => ({
      filename: window.__handoffCapture.download,
      content: await window.__handoffCapture.textPromise,
    }))()`, "step 5 full Markdown handoff content");
    assert(firstHandoff.filename === handoffFilename, "step 5 full Markdown handoff filename", `expected deterministic filename ${handoffFilename}, got ${firstHandoff.filename}`);
    for (const expected of [
      "# Local Working Handoff",
      "- **Step:** 05 / The handoff",
      `Bounded claim:** ${learnerTextFixture.premiseClaim}`,
      "Selected revision:** V2 / honest revision",
      "Selected criterion:",
      "Synthesis outcome:** combine",
      `Synthesis sentence:** ${learnerTextFixture.councilNote}`,
      "Schema version:** 2",
      "Current ROY readout:** 5x",
      "- [x] The claim is clear before the diagram appears.",
      "Revision loopbacks:** Visible",
      "## Next test",
      learnerTextFixture.nextTest,
      "https://github.com/OKHP3/first-diagram-is-a-liar/tree/main/archive/editorial-cut",
    ]) {
      assert(firstHandoff.content.includes(expected), "step 5 full Markdown handoff content", `export is missing ${expected}`);
    }
    await waitFor(client, `document.querySelector(".copy-status")?.textContent.includes("Saved locally as ${handoffFilename}.")`, "step 5 local handoff feedback");
    await click(client, ".download-handoff-button", "step 5 deterministic Markdown handoff download");
    const secondHandoff = await client.evaluate(`(async () => ({
      filename: window.__handoffCapture.download,
      content: await window.__handoffCapture.textPromise,
    }))()`, "step 5 deterministic Markdown handoff content");
    assert(secondHandoff.filename === firstHandoff.filename && secondHandoff.content === firstHandoff.content, "step 5 deterministic Markdown handoff", "repeated exports did not produce the same filename and content");
    passed.push("local Markdown handoff full and redacted modes");

    await client.evaluate('history.replaceState({}, "", "#step-3")', "step 5 keyboard reload setup");
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 100));
    await reloadTutorial(client);
    await waitFor(client, 'document.readyState === "complete" && Boolean(document.querySelector(\'.step-rail nav .rail-step[data-step="5"]\'))', "step 5 persistence reload");
    await waitFor(client, 'document.querySelector(\'.rail-step[aria-current="step"]\')?.dataset.step === "3"', "step 5 keyboard reload starting section");
    await client.evaluate('document.querySelector(".skip-link")?.focus()', "step 5 keyboard focus starting point");
    for (let tabIndex = 0; tabIndex < 6; tabIndex += 1) {
      const stepFiveFocused = await client.evaluate('document.activeElement?.matches(\'.rail-step[data-step="5"]\') === true', "step 5 keyboard focus");
      if (stepFiveFocused) break;
      await pressKey(client, "Tab", "Tab", 9, "step 5 keyboard focus");
    }
    const completedRailFocused = await client.evaluate('document.activeElement?.matches(\'.rail-step[data-step="5"].is-complete\') === true', "step 5 keyboard focus");
    assert(completedRailFocused, "step 5 keyboard focus", "Tab navigation did not focus the completed step 5 rail button");
    await pressKey(client, " ", "Space", 32, "step 5 keyboard activation");
    await waitFor(client, 'document.querySelector(".section-intro h2")?.textContent.includes("Ship the proof")', "step 5 keyboard activation");
    await waitFor(client, 'document.activeElement === document.querySelector("#main-content")', "step 5 keyboard focus transfer");
    const openedLesson = await client.evaluate(`(() => {
      const main = document.querySelector("#main-content");
      return {
        currentStep: document.querySelector('.rail-step[aria-current="step"]')?.dataset.step,
        heading: main?.querySelector(".section-intro h2")?.textContent.trim(),
        focusInMain: document.activeElement === main,
        focusOnRail: document.activeElement?.matches(".rail-step") === true,
      };
    })()`, "step 5 keyboard focus destination");
    assert(openedLesson.currentStep === "5" && openedLesson.heading === "Ship the proof someone else can use.",
      "step 5 keyboard lesson destination", `keyboard activation did not open the matching lesson: ${JSON.stringify(openedLesson)}`);
    assert(openedLesson.focusInMain && !openedLesson.focusOnRail,
      "step 5 keyboard focus destination", "focus did not move to the opened lesson's main content or remained on the rail");
    const persisted = await client.evaluate(`(() => ({
      checked: document.querySelectorAll(".check-row input:checked").length,
      status: document.querySelector(".checklist-panel .panel-kicker")?.textContent.trim(),
      defaultHandoffMode: document.querySelector('input[name="handoff-mode"][value="redacted"]')?.checked,
      railComplete: document.querySelector('.rail-step[data-step="5"]')?.classList.contains("is-complete"),
      railNumber: document.querySelector('.rail-step[data-step="5"] .rail-step-number')?.textContent.trim(),
    }))()`, "step 5 checklist reload persistence");
    assert(persisted.checked === 5, "step 5 checklist reload persistence", `expected five checked items after reload, found ${persisted.checked}`);
    assert(persisted.status === "SHIP CHECK / 5 OF 5", "step 5 checklist reload persistence", `unexpected checklist status after reload: ${persisted.status}`);
    assert(persisted.defaultHandoffMode === true, "step 5 handoff mode default after reload", "redacted mode must remain the default after reload");
    assert(persisted.railComplete && persisted.railNumber === "✓", "step 5 rail completion after reload", "completed step 5 rail control lost its completion state after a full reload");
    passed.push("completed rail keyboard activation after reload");
    passed.push("keyboard rail navigation moves focus into the opened lesson");
    passed.push("checklist and rail reload persistence");

    await client.evaluate('location.hash = "#step-3"', "deep-link setup");
    await waitFor(client, 'document.querySelector(\'.rail-step[aria-current="step"]\')?.textContent.includes("Draw the truth")', "deep-link navigation");
    await waitFor(client, 'document.activeElement === document.querySelector("#main-content")', "deep-link focus transfer before history test");
    await client.evaluate('document.querySelector(".revision-tabs button:last-child")?.focus()', "browser back lesson control focus setup");
    await pressKey(client, " ", "Space", 32, "browser back lesson control interaction");
    const backStartingFocus = await client.evaluate(`(() => {
      const control = document.querySelector(".revision-tabs button:last-child");
      return Boolean(control && document.activeElement === control && control.getAttribute("aria-selected") === "true");
    })()`, "browser back lesson control focus");
    assert(backStartingFocus, "browser back lesson control focus", "history test must start on the activated V2 lesson control, not on main content");
    await client.evaluate('history.back()', "browser back navigation");
    await waitFor(client, 'document.querySelector(\'.rail-step[aria-current="step"]\')?.textContent.includes("Ship the proof")', "browser back navigation");
    await waitFor(client, `(() => {
      const main = document.querySelector("#main-content");
      return Boolean(main && document.activeElement === main
        && main.querySelector(".section-intro h2")?.textContent.trim() === "Ship the proof someone else can use."
        && document.querySelector('.rail-step[aria-current="step"]')?.dataset.step === "5"
        && location.hash === "#step-5");
    })()`, "browser back opened lesson focus");
    const backCompletion = await client.evaluate(`(() => {
      const stepFiveRail = document.querySelector('.rail-step[data-step="5"]');
      return {
        checked: document.querySelectorAll(".check-row input:checked").length,
        status: document.querySelector(".checklist-panel .panel-kicker")?.textContent.trim(),
        railComplete: stepFiveRail?.classList.contains("is-complete"),
        railNumber: stepFiveRail?.querySelector(".rail-step-number")?.textContent.trim(),
      };
    })()`, "step 5 completion after browser back");
    assert(backCompletion.checked === 5, "step 5 completion after browser back", `expected five checked items after returning, found ${backCompletion.checked}`);
    assert(backCompletion.status === "SHIP CHECK / 5 OF 5", "step 5 completion after browser back", `unexpected checklist status after returning: ${backCompletion.status}`);
    assert(backCompletion.railComplete && backCompletion.railNumber === "✓", "step 5 rail completion after browser back", "completed step 5 rail control lost its completion state after returning");
    await client.evaluate('document.querySelector(\'input[name="handoff-mode"][value="redacted"]\')?.focus()', "browser forward lesson control focus setup");
    await pressKey(client, " ", "Space", 32, "browser forward lesson control interaction");
    const forwardStartingFocus = await client.evaluate(`(() => {
      const control = document.querySelector('input[name="handoff-mode"][value="redacted"]');
      return Boolean(control && document.activeElement === control && control.checked);
    })()`, "browser forward lesson control focus");
    assert(forwardStartingFocus, "browser forward lesson control focus", "history test must start on the activated redacted lesson control, not on main content");
    await client.evaluate('history.forward()', "browser forward navigation");
    await waitFor(client, 'document.querySelector(\'.rail-step[aria-current="step"]\')?.textContent.includes("Draw the truth")', "browser forward navigation");
    await waitFor(client, `(() => {
      const main = document.querySelector("#main-content");
      return Boolean(main && document.activeElement === main
        && main.querySelector(".section-intro h2")?.textContent.includes("Draw the truth")
        && document.querySelector('.rail-step[aria-current="step"]')?.dataset.step === "3"
        && location.hash === "#step-3");
    })()`, "browser forward opened lesson focus");
    const forwardRailCompletion = await client.evaluate(`(() => {
      const stepFiveRail = document.querySelector('.rail-step[data-step="5"]');
      return {
        railComplete: stepFiveRail?.classList.contains("is-complete"),
        railNumber: stepFiveRail?.querySelector(".rail-step-number")?.textContent.trim(),
      };
    })()`, "step 5 rail completion after browser forward");
    assert(forwardRailCompletion.railComplete && forwardRailCompletion.railNumber === "✓", "step 5 rail completion after browser forward", "completed step 5 rail control lost its completion state after navigating forward");
    await client.evaluate('history.back()', "browser back restoration");
    await waitFor(client, 'document.querySelector(\'.rail-step[aria-current="step"]\')?.textContent.includes("Ship the proof")', "browser back restoration");
    passed.push("completion state survives browser back and forward navigation");
    passed.push("browser back and forward move focus from lesson controls into the opened lesson");

    await waitFor(client, `(() => {
      const saved = localStorage.getItem(${JSON.stringify(sessionStorageKey)});
      if (!saved) return false;
      const session = JSON.parse(saved);
      return session.activeStep === 4 && Object.keys(session.checklist).length === 5
        && Object.values(session.checklist).every((checked) => checked === true);
    })()`, "completed checklist saved before cancelled reset");
    const savedBeforeCancel = await client.evaluate(`localStorage.getItem(${JSON.stringify(sessionStorageKey)})`, "completed session before cancelled reset");
    await client.evaluate(`(() => {
      window.__resetConfirmCalls = [];
      window.confirm = (message) => { window.__resetConfirmCalls.push(message); return false; };
    })()`, "cancel reset confirmation setup");
    await click(client, ".session-status button", "cancel reset of completed session");
    await client.evaluate("new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))", "cancelled reset render settled");
    const cancelledReset = await client.evaluate(`(() => {
      const stepFiveRail = document.querySelector('.rail-step[data-step="5"]');
      const saved = localStorage.getItem(${JSON.stringify(sessionStorageKey)});
      return {
        confirmations: window.__resetConfirmCalls,
        saved,
        activeStep: document.querySelector('.rail-step[aria-current="step"]')?.dataset.step,
        hash: location.hash,
        checked: document.querySelectorAll(".check-row input:checked").length,
        unchecked: document.querySelectorAll(".check-row input:not(:checked)").length,
        status: document.querySelector(".checklist-panel .panel-kicker")?.textContent.trim(),
        railComplete: stepFiveRail?.classList.contains("is-complete"),
        railNumber: stepFiveRail?.querySelector(".rail-step-number")?.textContent.trim(),
        resetMessage: document.querySelector(".reset-message")?.textContent,
      };
    })()`, "cancelled reset state");
    assert(cancelledReset.confirmations.length === 1 && cancelledReset.confirmations[0]?.startsWith("Reset this local learning session?"), "cancelled reset confirmation", "reset did not request confirmation once");
    assert(cancelledReset.saved === savedBeforeCancel, "cancelled reset persistence", "declining reset changed the saved session");
    assert(cancelledReset.activeStep === "5" && cancelledReset.hash === "#step-5", "cancelled reset navigation", "declining reset moved the learner away from step 5");
    assert(cancelledReset.checked === 5 && cancelledReset.unchecked === 0 && cancelledReset.status === "SHIP CHECK / 5 OF 5", "cancelled reset checklist", "declining reset changed the completed checklist");
    assert(cancelledReset.railComplete && cancelledReset.railNumber === "✓", "cancelled reset rail", "declining reset removed the step 5 completion checkmark");
    assert(!cancelledReset.resetMessage, "cancelled reset feedback", "declining reset displayed the session-reset message");
    await reloadTutorial(client);
    await waitFor(client, 'document.querySelector(\'.rail-step[aria-current="step"]\')?.dataset.step === "5" && document.querySelectorAll(".check-row input:checked").length === 5', "cancelled reset reload");
    const cancelledResetReload = await client.evaluate(`(() => ({
      unchecked: document.querySelectorAll(".check-row input:not(:checked)").length,
      status: document.querySelector(".checklist-panel .panel-kicker")?.textContent.trim(),
      railComplete: document.querySelector('.rail-step[data-step="5"]')?.classList.contains("is-complete"),
      railNumber: document.querySelector('.rail-step[data-step="5"] .rail-step-number')?.textContent.trim(),
    }))()`, "cancelled reset reload state");
    assert(cancelledResetReload.unchecked === 0 && cancelledResetReload.status === "SHIP CHECK / 5 OF 5" && cancelledResetReload.railComplete && cancelledResetReload.railNumber === "✓", "cancelled reset reload state", "completed checklist or rail checkmark was lost after reload");
    passed.push("declining reset keeps completed checklist and rail state");

    await client.evaluate("window.confirm = () => true", "reset session confirmation setup");
    await click(client, ".session-status button", "reset completed session");
    await waitFor(client, `(() => {
      const saved = localStorage.getItem(${JSON.stringify(sessionStorageKey)});
      if (!saved) return false;
      const session = JSON.parse(saved);
      return session.activeStep === 0 && Object.keys(session.checklist).length === 0;
    })()`, "reset session persistence");
    const resetState = await client.evaluate(`(() => {
      const stepFiveRail = document.querySelector('.rail-step[data-step="5"]');
      const session = JSON.parse(localStorage.getItem(${JSON.stringify(sessionStorageKey)}));
      return {
        activeStep: document.querySelector('.rail-step[aria-current="step"]')?.dataset.step,
        heading: document.querySelector(".hero-section h1")?.textContent.trim(),
        checked: Object.keys(session.checklist).length,
        railComplete: stepFiveRail?.classList.contains("is-complete"),
        railNumber: stepFiveRail?.querySelector(".rail-step-number")?.textContent.trim(),
      };
    })()`, "reset completed session state");
    assert(resetState.checked === 0, "reset completed session state", `expected an empty checklist after reset, found ${resetState.checked} completed items`);
    assert(resetState.activeStep === "1" && resetState.heading?.includes("The first diagram"), "reset completed session state", "reset did not return the tutorial to step 1");
    assert(!resetState.railComplete && resetState.railNumber === "05", "reset completed session state", "reset left step 5 marked complete");
    await click(client, '.step-rail nav .rail-step[data-step="5"]', "step 5 navigation after reset");
    await waitFor(client, 'document.querySelectorAll(".check-row input:not(:checked)").length === 5', "empty checklist after reset");
    passed.push("reset clears checklist and completed rail state");

    await client.evaluate(`(() => {
      Storage.prototype.__firstDiagramOriginalSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function () { throw new Error("storage blocked"); };
      document.querySelector(".check-row input")?.click();
      return true;
    })()`, "storage blocked setup");
    await waitFor(client, 'document.querySelector(".session-status")?.textContent.includes("This session only")', "storage blocked fallback");
    await client.evaluate(`(() => {
      if (Storage.prototype.__firstDiagramOriginalSetItem) Storage.prototype.setItem = Storage.prototype.__firstDiagramOriginalSetItem;
      delete Storage.prototype.__firstDiagramOriginalSetItem;
      return true;
    })()`, "storage blocked cleanup");
    passed.push("storage-blocked session-only fallback");

    await client.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    const reducedMotion = await client.evaluate('getComputedStyle(document.querySelector(".button")).transitionDuration', "reduced-motion behavior");
    assert(reducedMotion === "0.01ms" || reducedMotion === "1e-05s", "reduced-motion behavior", `expected reduced transition duration, got ${reducedMotion}`);
    passed.push("reduced-motion preference");

    await client.send("Emulation.setDeviceMetricsOverride", {
      width: mobileWidth,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await waitFor(client, `document.documentElement.scrollWidth <= ${mobileWidth} && document.body.scrollWidth <= ${mobileWidth}`, "mobile width overflow");
    const mobileLayout = await client.evaluate(`(() => ({
      width: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
    }))()`, "mobile width overflow");
    assert(mobileLayout.width === mobileWidth, "mobile width overflow", `expected viewport width ${mobileWidth}, got ${mobileLayout.width}`);
    assert(mobileLayout.documentWidth <= mobileWidth && mobileLayout.bodyWidth <= mobileWidth, "mobile width overflow", `horizontal overflow at ${mobileWidth}px (${mobileLayout.documentWidth}px document, ${mobileLayout.bodyWidth}px body)`);
    passed.push(`responsive boundary at ${mobileWidth}px`);

    const archiveUrl = new URL(archivePath, appUrl).href;
    await client.send("Page.navigate", { url: archiveUrl });
    await waitFor(client, 'document.readyState === "complete" && document.querySelectorAll("[data-diagram-id]").length === 3', "archive startup");
    await waitFor(client, '[...document.querySelectorAll("[data-diagram-id] [data-diagram-status]")].every((status) => status.textContent.includes("Live render unavailable"))', "archive blocked-renderer fallback");
    const archiveFallback = await client.evaluate(`(() => {
      const expected = {
        "words-structure-understanding": "Words become structure, and structure becomes understanding.",
        "feedback-loop": "Words lead to structure, then understanding, with confusion telemetry feeding back into structure.",
        "replit-v2": "Replit V2 moves from spark through honest revision and council disagreement to an edited release.",
      };
      return [...document.querySelectorAll("[data-diagram-id]")].map((card) => {
        const id = card.dataset.diagramId;
        const fallback = card.querySelector(".diagram-fallback");
        const source = card.querySelector("[data-source]");
        const controls = card.querySelector(".diagram-actions");
        const actionLinks = [...(controls?.querySelectorAll("a") ?? [])];
        return {
          id,
          imageLoaded: fallback instanceof HTMLImageElement && fallback.naturalWidth > 0,
          alt: fallback?.alt ?? "",
          expectedAlt: expected[id] ?? "",
          status: card.querySelector("[data-diagram-status]")?.textContent.trim() ?? "",
          failureStage: card.querySelector("[data-diagram-status]")?.dataset.failureStage ?? "",
          fallbackVisible: fallback instanceof HTMLImageElement && !fallback.hidden,
          liveBlockHidden: card.querySelector(".mermaid")?.getAttribute("aria-hidden") === "true",
          fallbackClass: card.querySelector(".mermaid")?.classList.contains("mermaid--fallback") ?? false,
          hasViewFallback: actionLinks.some((link) => link.textContent.includes("View fallback") && link.getAttribute("href")?.endsWith(id + ".svg")),
          hasSourceDownload: actionLinks.some((link) => link.textContent.includes("Download source") && link.getAttribute("href")?.endsWith(id + ".mmd")),
          hasCopyControl: Boolean(controls?.querySelector("[data-copy-diagram]")),
          hasSvgDownload: actionLinks.some((link) => link.textContent.includes("Download SVG") && link.getAttribute("href")?.endsWith(id + ".svg")),
          hasSourceDisclosure: Boolean(card.querySelector("details.diagram-source [data-source]") && source?.textContent.trim()),
        };
      });
    })()`, "archive blocked-renderer fallback");
    assert(archiveFallback.length === 3, "archive blocked-renderer fallback", `expected three featured diagrams, found ${archiveFallback.length}`);
    for (const diagram of archiveFallback) {
      assert(diagram.imageLoaded, `archive ${diagram.id} static image`, "static fallback image did not load");
      assert(diagram.alt === diagram.expectedAlt && diagram.alt.length > 0, `archive ${diagram.id} alt text`, "static fallback image lost its readable alt text");
      assert(diagram.status === "Live render unavailable — static fallback shown", `archive ${diagram.id} failure status`, `unexpected fallback status: ${diagram.status}`);
      assert(diagram.failureStage === "import", `archive ${diagram.id} blocked-import diagnosis`, `expected import-stage fallback, got ${diagram.failureStage || "no stage"}`);
      assert(diagram.fallbackVisible && diagram.liveBlockHidden && diagram.fallbackClass, `archive ${diagram.id} fallback visibility`, "failed live-render block was not hidden while the static image remained available");
      assert(diagram.hasViewFallback && diagram.hasSourceDownload && diagram.hasCopyControl && diagram.hasSvgDownload && diagram.hasSourceDisclosure,
        `archive ${diagram.id} source controls`, "one or more fallback, source, copy, SVG, or source-disclosure controls are missing");
    }
    passed.push("archive static fallbacks under blocked Mermaid import");

    const archiveSourceDownloads = await client.evaluate(`(async () => {
      const cards = [...document.querySelectorAll("[data-diagram-id]")];
      return Promise.all(cards.map(async (card) => {
        const sourceLink = [...card.querySelectorAll(".diagram-actions a")]
          .find((link) => link.textContent.includes("Download source"));
        if (!sourceLink) throw new Error("archive source download link missing");
        const response = await fetch(sourceLink.href);
        return {
          id: card.dataset.diagramId,
          responseOk: response.ok,
          downloadedSource: (await response.text()).replace(/\\r\\n/g, "\\n").trim(),
          disclosedSource: card.querySelector("[data-source]")?.textContent.trim() ?? "",
        };
      }));
    })()`, "archive source downloads");
    assert(archiveSourceDownloads.length === 3, "archive source downloads", `expected three featured diagrams, found ${archiveSourceDownloads.length}`);
    for (const diagram of archiveSourceDownloads) {
      assert(diagram.responseOk, `archive ${diagram.id} source download`, "source download request failed");
      assert(diagram.downloadedSource.length > 0 && diagram.downloadedSource === diagram.disclosedSource,
        `archive ${diagram.id} source download`, "downloaded Mermaid source did not match the readable source disclosure");
    }
    passed.push("archive source downloads match readable Mermaid");

    await client.evaluate(`Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined })`, "archive keyboard clipboard fallback setup");
    const archiveKeyboardFocusOrder = [];
    for (const [index, expected] of archiveFallback.entries()) {
      const sourceFocusStart = await client.evaluate(`(() => {
        const card = [...document.querySelectorAll("[data-diagram-id]")][${index}];
        const source = card?.querySelector("details.diagram-source summary");
        const svgDownload = [...(card?.querySelectorAll(".diagram-actions a") ?? [])]
          .find((link) => link.textContent.includes("Download SVG"));
        if (!card || !source || !svgDownload) throw new Error("archive source control or preceding SVG link missing");
        const style = getComputedStyle(source);
        const sourceOutlineBefore = {
          width: style.outlineWidth,
          style: style.outlineStyle,
          color: style.outlineColor,
          offset: style.outlineOffset,
        };
        svgDownload.focus();
        return {
          id: card.dataset.diagramId,
          precedingControlFocused: document.activeElement === svgDownload,
          sourceOutlineBefore,
        };
      })()`, `archive ${expected.id} source control keyboard focus setup`);
      assert(sourceFocusStart.id === expected.id && sourceFocusStart.precedingControlFocused,
        `archive ${expected.id} source control keyboard focus setup`, "could not focus the control immediately before the source disclosure");
      await pressKey(client, "Tab", "Tab", 9, `archive ${expected.id} source control keyboard focus`);
      const focused = await client.evaluate(`(() => {
        const card = [...document.querySelectorAll("[data-diagram-id]")][${index}];
        const source = card?.querySelector("details.diagram-source summary");
        const copy = card?.querySelector("[data-copy-diagram]");
        if (!card || !source || !copy) throw new Error("archive source or copy control missing");
        const style = getComputedStyle(source);
        const sourceOutline = {
          width: style.outlineWidth,
          style: style.outlineStyle,
          color: style.outlineColor,
          offset: style.outlineOffset,
        };
        return {
          id: card.dataset.diagramId,
          sourceFocused: document.activeElement === source,
          sourceFocusVisible: source.matches(":focus-visible"),
          sourceHovered: source.matches(":hover"),
          sourceOutline,
          sourceText: card.querySelector("[data-source]")?.textContent.trim() ?? "",
          copyLabelBefore: copy.textContent.trim(),
        };
      })()`, `archive ${expected.id} source control focus`);
      assert(focused.id === expected.id, `archive ${expected.id} keyboard order`, `expected diagram ${expected.id}, got ${focused.id}`);
      assert(focused.sourceFocused, `archive ${expected.id} source control focus`, "readable source control could not receive focus");
      assert(focused.sourceFocusVisible && !focused.sourceHovered,
        `archive ${expected.id} source control visible keyboard focus`, "source focus was not keyboard-visible or depended on pointer hover");
      assert(focused.sourceOutline.style === "solid" && Number.parseFloat(focused.sourceOutline.width) >= 2
        && focused.sourceOutline.color !== "transparent"
        && JSON.stringify(focused.sourceOutline) !== JSON.stringify(sourceFocusStart.sourceOutlineBefore),
      `archive ${expected.id} source control visible keyboard focus`, "source disclosure did not gain a distinct, measurable focus outline");
      archiveKeyboardFocusOrder.push(`${focused.id}:source`);

      await pressKey(client, " ", "Space", 32, `archive ${expected.id} source control keyboard activation`);
      await waitFor(client, `document.querySelectorAll("[data-diagram-id]")[${index}]?.querySelector("details.diagram-source")?.open === true`, `archive ${expected.id} source disclosure keyboard activation`);

      const copyFocusStart = await client.evaluate(`(() => {
        const card = [...document.querySelectorAll("[data-diagram-id]")][${index}];
        const copy = card?.querySelector("[data-copy-diagram]");
        const sourceDownload = [...(card?.querySelectorAll(".diagram-actions a") ?? [])]
          .find((link) => link.textContent.includes("Download source"));
        if (!card || !copy || !sourceDownload) throw new Error("archive copy control or preceding source link missing");
        const style = getComputedStyle(copy);
        const copyOutlineBefore = {
          width: style.outlineWidth,
          style: style.outlineStyle,
          color: style.outlineColor,
          offset: style.outlineOffset,
        };
        sourceDownload.focus();
        return {
          id: card.dataset.diagramId,
          precedingControlFocused: document.activeElement === sourceDownload,
          copyOutlineBefore,
        };
      })()`, `archive ${expected.id} copy control keyboard focus setup`);
      assert(copyFocusStart.id === expected.id && copyFocusStart.precedingControlFocused,
        `archive ${expected.id} copy control keyboard focus setup`, "could not focus the control immediately before the copy button");
      await pressKey(client, "Tab", "Tab", 9, `archive ${expected.id} copy control keyboard focus`);
      const copyFocused = await client.evaluate(`(() => {
        const card = [...document.querySelectorAll("[data-diagram-id]")][${index}];
        const copy = card?.querySelector("[data-copy-diagram]");
        if (!card || !copy) throw new Error("archive copy control missing");
        const style = getComputedStyle(copy);
        return {
          id: card.dataset.diagramId,
          copyFocused: document.activeElement === copy,
          copyFocusVisible: copy.matches(":focus-visible"),
          copyHovered: copy.matches(":hover"),
          copyOutline: {
            width: style.outlineWidth,
            style: style.outlineStyle,
            color: style.outlineColor,
            offset: style.outlineOffset,
          },
        };
      })()`, `archive ${expected.id} copy control focus`);
      assert(copyFocused.id === expected.id, `archive ${expected.id} keyboard order`, `expected diagram ${expected.id}, got ${copyFocused.id}`);
      assert(copyFocused.copyFocused, `archive ${expected.id} copy control focus`, "copy control could not receive focus");
      assert(copyFocused.copyFocusVisible && !copyFocused.copyHovered,
        `archive ${expected.id} copy control visible keyboard focus`, "copy focus was not keyboard-visible or depended on pointer hover");
      assert(copyFocused.copyOutline.style === "solid" && Number.parseFloat(copyFocused.copyOutline.width) >= 2
        && copyFocused.copyOutline.color !== "transparent"
        && JSON.stringify(copyFocused.copyOutline) !== JSON.stringify(copyFocusStart.copyOutlineBefore),
      `archive ${expected.id} copy control visible keyboard focus`, "copy button did not gain a distinct, measurable focus outline");
      archiveKeyboardFocusOrder.push(`${copyFocused.id}:copy`);

      await pressKey(client, " ", "Space", 32, `archive ${expected.id} copy control keyboard activation`);
      await waitFor(client, `document.querySelectorAll("[data-diagram-id]")[${index}]?.querySelector("[data-copy-diagram]")?.textContent.trim() === "Copy unavailable"`, `archive ${expected.id} keyboard clipboard fallback`);
      const afterKeyboard = await client.evaluate(`(() => {
        const card = [...document.querySelectorAll("[data-diagram-id]")][${index}];
        const fallback = card?.querySelector(".diagram-fallback");
        return {
          source: card?.querySelector("[data-source]")?.textContent.trim() ?? "",
          sourceDisclosure: Boolean(card?.querySelector("details.diagram-source[open] [data-source]")),
          fallbackVisible: fallback instanceof HTMLImageElement && !fallback.hidden,
          liveBlockHidden: card?.querySelector(".mermaid")?.getAttribute("aria-hidden") === "true",
        };
      })()`, `archive ${expected.id} keyboard fallback state`);
      assert(afterKeyboard.source.length > 0 && afterKeyboard.source === focused.sourceText && afterKeyboard.sourceDisclosure,
        `archive ${expected.id} readable source after keyboard interaction`, "readable source was hidden or changed after keyboard interaction");
      assert(afterKeyboard.fallbackVisible && afterKeyboard.liveBlockHidden,
        `archive ${expected.id} fallback after keyboard interaction`, "static fallback was hidden or changed after keyboard interaction");
    }
    const expectedKeyboardFocusOrder = archiveFallback.flatMap(({ id }) => [`${id}:source`, `${id}:copy`]);
    assert(JSON.stringify(archiveKeyboardFocusOrder) === JSON.stringify(expectedKeyboardFocusOrder),
      "archive keyboard focus order", `expected ${expectedKeyboardFocusOrder.join(", ")}, got ${archiveKeyboardFocusOrder.join(", ")}`);
    passed.push("archive source and copy keyboard recovery under blocked Mermaid import");

    const archiveCopyFallback = await client.evaluate(`(async () => {
      const cards = [...document.querySelectorAll("[data-diagram-id]")];
      const before = cards.map((card) => ({
        id: card.dataset.diagramId,
        source: card.querySelector("[data-source]")?.textContent ?? "",
      }));
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
      for (const card of cards) {
        card.querySelector("[data-copy-diagram]")?.click();
        await new Promise((resolveDelay) => setTimeout(resolveDelay, 0));
      }
      return cards.map((card, index) => ({
        id: card.dataset.diagramId,
        copyLabel: card.querySelector("[data-copy-diagram]")?.textContent.trim() ?? "",
        source: card.querySelector("[data-source]")?.textContent ?? "",
        sourceDisclosure: Boolean(card.querySelector("details.diagram-source [data-source]")),
        fallbackVisible: card.querySelector(".diagram-fallback") instanceof HTMLImageElement && !card.querySelector(".diagram-fallback").hidden,
        liveBlockHidden: card.querySelector(".mermaid")?.getAttribute("aria-hidden") === "true",
        sourceBefore: before[index]?.source ?? "",
      }));
    })()`, "archive clipboard-unavailable copy fallback");
    assert(archiveCopyFallback.length === 3, "archive clipboard-unavailable copy fallback", `expected three featured diagrams, found ${archiveCopyFallback.length}`);
    for (const diagram of archiveCopyFallback) {
      assert(diagram.copyLabel === "Copy unavailable", `archive ${diagram.id} clipboard-unavailable copy fallback`, `expected Copy unavailable, got ${diagram.copyLabel}`);
      assert(diagram.source.length > 0 && diagram.source === diagram.sourceBefore && diagram.sourceDisclosure,
        `archive ${diagram.id} readable source after copy failure`, "readable source was hidden or changed after clipboard access failed");
      assert(diagram.fallbackVisible && diagram.liveBlockHidden,
        `archive ${diagram.id} fallback after copy failure`, "static fallback was hidden or changed after clipboard access failed");
    }
    passed.push("archive copy fallback without clipboard access");

    const archiveCopySuccess = await client.evaluate(`(async () => {
      const cards = [...document.querySelectorAll("[data-diagram-id]")];
      const copiedSources = [];
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText(value) {
            copiedSources.push(value);
            return Promise.resolve();
          },
        },
      });
      const before = cards.map((card) => ({
        id: card.dataset.diagramId,
        source: card.querySelector("[data-source]")?.textContent.trim() ?? "",
        sourceDisclosure: Boolean(card.querySelector("details.diagram-source [data-source]")),
        fallbackVisible: card.querySelector(".diagram-fallback") instanceof HTMLImageElement && !card.querySelector(".diagram-fallback").hidden,
        liveBlockHidden: card.querySelector(".mermaid")?.getAttribute("aria-hidden") === "true",
      }));
      for (const card of cards) {
        card.querySelector("[data-copy-diagram]")?.click();
        await new Promise((resolveDelay) => setTimeout(resolveDelay, 0));
      }
      const successLabels = cards.map((card) =>
        card.querySelector("[data-copy-diagram]")?.textContent.trim() ?? ""
      );
      await new Promise((resolveDelay) => setTimeout(resolveDelay, 1700));
      return cards.map((card, index) => ({
        id: card.dataset.diagramId,
        copiedSource: copiedSources[index] ?? "",
        successLabel: successLabels[index] ?? "",
        resetLabel: card.querySelector("[data-copy-diagram]")?.textContent.trim() ?? "",
        source: card.querySelector("[data-source]")?.textContent.trim() ?? "",
        sourceDisclosure: Boolean(card.querySelector("details.diagram-source [data-source]")),
        fallbackVisible: card.querySelector(".diagram-fallback") instanceof HTMLImageElement && !card.querySelector(".diagram-fallback").hidden,
        liveBlockHidden: card.querySelector(".mermaid")?.getAttribute("aria-hidden") === "true",
        before: before[index],
      }));
    })()`, "archive clipboard copy success");
    assert(archiveCopySuccess.length === 3, "archive clipboard copy success", `expected three featured diagrams, found ${archiveCopySuccess.length}`);
    for (const diagram of archiveCopySuccess) {
      assert(diagram.successLabel === "Copied", `archive ${diagram.id} clipboard copy success`, `expected Copied, got ${diagram.successLabel}`);
      assert(diagram.resetLabel === "Copy source", `archive ${diagram.id} clipboard copy reset`, `expected Copy source after success timeout, got ${diagram.resetLabel}`);
      assert(diagram.source.length > 0 && diagram.copiedSource === diagram.source && diagram.source === diagram.before.source,
        `archive ${diagram.id} copied readable source after feedback reset`, "clipboard received source that did not match the disclosed Mermaid source");
      assert(diagram.sourceDisclosure === diagram.before.sourceDisclosure && diagram.sourceDisclosure,
        `archive ${diagram.id} source disclosure after feedback reset`, "readable source disclosure was hidden or changed after copying");
      assert(diagram.fallbackVisible === diagram.before.fallbackVisible && diagram.liveBlockHidden === diagram.before.liveBlockHidden,
        `archive ${diagram.id} fallback after feedback reset`, "static fallback was hidden or changed after copying");
    }
    passed.push("archive copy feedback resets without changing source or fallback");

    await client.send("Network.setBlockedURLs", { urls: [] });
    await client.send("Page.navigate", { url: archiveUrl });
    await waitFor(client, 'document.readyState === "complete" && document.querySelectorAll("[data-diagram-id]").length === 3', "archive live-render startup");
    try {
      await waitFor(
        client,
        '[...document.querySelectorAll("[data-diagram-id] [data-diagram-status]")].every((status) => status.textContent.includes("Live Mermaid render")) && [...document.querySelectorAll("[data-diagram-id]")].every((card) => Boolean(card.querySelector(".mermaid svg")))',
        "archive all-featured-diagrams-rendered prerequisite",
      );
    } catch (error) {
      let liveRenderState = [];
      try {
        liveRenderState = await client.evaluate(`(() => [...document.querySelectorAll("[data-diagram-id]")].map((card) => ({
          id: card.dataset.diagramId,
          status: card.querySelector("[data-diagram-status]")?.textContent.trim() ?? "",
          failureStage: card.querySelector("[data-diagram-status]")?.dataset.failureStage ?? "",
          renderedSvg: Boolean(card.querySelector(".mermaid svg")),
        })))()`, "archive live-render failure classification");
      } catch { /* Keep the render prerequisite failure if page inspection is unavailable. */ }
      const detail = error instanceof Error ? error.message : String(error);
      const diagnosis = archiveLiveRenderDiagnosis(liveRenderState.map(({ failureStage }) => failureStage));
      throw new Error(`Acceptance failure [archive ${diagnosis}]: all three featured diagrams must render before live keyboard checks; ${detail}; state=${JSON.stringify(liveRenderState)}`);
    }
    const archiveLive = await client.evaluate(`(() => [...document.querySelectorAll("[data-diagram-id]")].map((card) => ({
      id: card.dataset.diagramId,
      source: card.querySelector("[data-source]")?.textContent.trim() ?? "",
      status: card.querySelector("[data-diagram-status]")?.textContent.trim() ?? "",
      renderedSvg: Boolean(card.querySelector(".mermaid svg")),
      svgRole: card.querySelector(".mermaid svg")?.getAttribute("role") ?? "",
      svgName: card.querySelector(".mermaid svg")?.getAttribute("aria-label")?.trim() ?? "",
      svgRoleDescription: card.querySelector(".mermaid svg")?.getAttribute("aria-roledescription") ?? "",
      fallbackVisible: card.querySelector(".diagram-fallback") instanceof HTMLImageElement && !card.querySelector(".diagram-fallback").hidden,
      fallbackAlt: card.querySelector(".diagram-fallback")?.getAttribute("alt")?.trim() ?? "",
      sourceDisclosure: Boolean(card.querySelector("details.diagram-source [data-source]")),
      sourceDisclosureSummary: card.querySelector("details.diagram-source summary")?.textContent.trim() ?? "",
      failureStage: card.querySelector("[data-diagram-status]")?.dataset.failureStage ?? "",
    })))()`, "archive live-render state");
    assert(archiveLive.length === 3, "archive live-render state", `expected three featured diagrams, found ${archiveLive.length}`);
    for (const diagram of archiveLive) {
      assert(diagram.status === "Live Mermaid render" && diagram.renderedSvg && !diagram.fallbackVisible,
        `archive ${diagram.id} live-render state`, "Mermaid output did not replace the fallback image");
      assert(diagram.failureStage === "", `archive ${diagram.id} live-render diagnostic reset`, `unexpected failure stage after render: ${diagram.failureStage}`);
      assert(diagram.svgRole === "img" && diagram.svgRoleDescription === "diagram",
        `archive ${diagram.id} live Mermaid SVG role`, `expected a named image role for the rendered diagram, got ${diagram.svgRole || "no role"}`);
      assert(diagram.svgName.length > 0 && diagram.svgName === diagram.fallbackAlt,
        `archive ${diagram.id} live Mermaid SVG name`, "rendered SVG is missing the descriptive name from its static alternative");
      assert(diagram.source.length > 0 && diagram.sourceDisclosure && diagram.sourceDisclosureSummary === "Read Mermaid source",
        `archive ${diagram.id} live-render textual alternative`, "the readable Mermaid source disclosure is missing, unnamed, or empty after live rendering");
    }
    passed.push("archive live Mermaid SVG names and source alternatives");
    passed.push("archive live Mermaid rendering");

    await client.evaluate(`Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined })`, "archive live keyboard clipboard fallback setup");
    const archiveLiveKeyboardFocusOrder = [];
    for (const [index, expected] of archiveLive.entries()) {
      const focused = await client.evaluate(`(() => {
        const card = [...document.querySelectorAll("[data-diagram-id]")][${index}];
        const source = card?.querySelector("details.diagram-source summary");
        const copy = card?.querySelector("[data-copy-diagram]");
        if (!card || !source || !copy) throw new Error("archive live source or copy control missing");
        source.focus();
        return {
          id: card.dataset.diagramId,
          sourceFocused: document.activeElement === source,
          sourceText: card.querySelector("[data-source]")?.textContent.trim() ?? "",
        };
      })()`, `archive ${expected.id} live keyboard source control focus`);
      assert(focused.id === expected.id, `archive ${expected.id} live keyboard order`, `expected diagram ${expected.id}, got ${focused.id}`);
      assert(focused.sourceFocused, `archive ${expected.id} live keyboard source control focus`, "readable source control could not receive focus");
      archiveLiveKeyboardFocusOrder.push(`${focused.id}:source`);

      await pressKey(client, " ", "Space", 32, `archive ${expected.id} live source control keyboard activation`);
      await waitFor(client, `document.querySelectorAll("[data-diagram-id]")[${index}]?.querySelector("details.diagram-source")?.open === true`, `archive ${expected.id} live source disclosure keyboard activation`);

      const copyFocused = await client.evaluate(`(() => {
        const card = [...document.querySelectorAll("[data-diagram-id]")][${index}];
        const copy = card?.querySelector("[data-copy-diagram]");
        if (!copy) throw new Error("archive live copy control missing");
        copy.focus();
        return {
          id: card.dataset.diagramId,
          copyFocused: document.activeElement === copy,
        };
      })()`, `archive ${expected.id} live keyboard copy control focus`);
      assert(copyFocused.id === expected.id, `archive ${expected.id} live keyboard order`, `expected diagram ${expected.id}, got ${copyFocused.id}`);
      assert(copyFocused.copyFocused, `archive ${expected.id} live keyboard copy control focus`, "copy control could not receive focus");
      archiveLiveKeyboardFocusOrder.push(`${copyFocused.id}:copy`);

      await pressKey(client, " ", "Space", 32, `archive ${expected.id} live copy control keyboard activation`);
      await waitFor(client, `document.querySelectorAll("[data-diagram-id]")[${index}]?.querySelector("[data-copy-diagram]")?.textContent.trim() === "Copy unavailable"`, `archive ${expected.id} live keyboard clipboard fallback`);
      const afterKeyboard = await client.evaluate(`(() => {
        const card = [...document.querySelectorAll("[data-diagram-id]")][${index}];
        return {
          source: card?.querySelector("[data-source]")?.textContent.trim() ?? "",
          sourceDisclosure: Boolean(card?.querySelector("details.diagram-source[open] [data-source]")),
          renderedSvg: Boolean(card?.querySelector(".mermaid svg")),
          fallbackVisible: card?.querySelector(".diagram-fallback") instanceof HTMLImageElement && !card?.querySelector(".diagram-fallback").hidden,
        };
      })()`, `archive ${expected.id} live keyboard state`);
      assert(afterKeyboard.source.length > 0 && afterKeyboard.source === focused.sourceText && afterKeyboard.sourceDisclosure,
        `archive ${expected.id} readable source after live keyboard interaction`, "readable source was hidden or changed after keyboard interaction");
      assert(afterKeyboard.renderedSvg && !afterKeyboard.fallbackVisible,
        `archive ${expected.id} live diagram after keyboard interaction`, "rendered Mermaid output was hidden or changed after keyboard interaction");
    }
    const expectedLiveKeyboardFocusOrder = archiveLive.flatMap(({ id }) => [`${id}:source`, `${id}:copy`]);
    assert(JSON.stringify(archiveLiveKeyboardFocusOrder) === JSON.stringify(expectedLiveKeyboardFocusOrder),
      "archive live keyboard focus order", `expected ${expectedLiveKeyboardFocusOrder.join(", ")}, got ${archiveLiveKeyboardFocusOrder.join(", ")}`);
    passed.push("archive live-render source and copy keyboard recovery");

    console.log(`Browser acceptance: PASS (${passed.length} checks)`);
    passed.forEach((check) => console.log(`- ${check}`));
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    let pageDetail = "";
    if (client) {
      try {
        const page = await client.evaluate('({readyState: document.readyState, url: location.href, text: document.body?.innerText.slice(0, 1000)})', "failure diagnostics");
        pageDetail = `\nPage state: ${JSON.stringify(page)}\nRuntime errors: ${JSON.stringify(client.runtimeErrors.slice(-5))}`;
      } catch { /* Preserve the original failure when the browser is unavailable. */ }
    }
    const serverDetail = serverOutput ? `\nVite output:\n${serverOutput.slice(-4000)}` : "";
    const browserDetail = browserOutput ? `\nChromium output:\n${browserOutput.slice(-4000)}` : "";
    throw new Error(`${detail}${pageDetail}${serverDetail}${browserDetail}`);
  } finally {
    if (client) {
      try { await client.send("Browser.close"); } catch { /* Browser may already be gone after a failed assertion. */ }
    }
    await terminateProcess(chromium);
    await terminateProcess(server);
    await rm(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

try {
  await runAcceptance();
} catch (error) {
  console.error(`Browser acceptance: FAIL — ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
