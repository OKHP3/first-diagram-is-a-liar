import { execFile } from "node:child_process";
import { lstat, readFile, realpath } from "node:fs/promises";
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const scriptsDirectory = dirname(fileURLToPath(import.meta.url));
const root = resolve(scriptsDirectory, "..");
const fixtureDirectory = join(scriptsDirectory, "campaign-evidence-fixtures");
const manifestPath = join(fixtureDirectory, "manifest.json");
const guardPath = join(scriptsDirectory, "check-campaign-evidence.mjs");
const categories = new Map([
  ["safe", 0],
  ["blocked", 1],
]);

function isWithinDirectory(directory, path) {
  const relativePath = relative(directory, path);
  return (
    relativePath !== ".." &&
    !relativePath.startsWith(`..${sep}`) &&
    !isAbsolute(relativePath)
  );
}

function resolveFixturePath(path) {
  const fixturePath = resolve(fixtureDirectory, path);
  return fixturePath !== fixtureDirectory && isWithinDirectory(fixtureDirectory, fixturePath)
    ? fixturePath
    : null;
}

async function readManifest() {
  const source = await readFile(manifestPath, "utf8");
  const manifest = JSON.parse(source);
  if (
    !manifest ||
    typeof manifest !== "object" ||
    Array.isArray(manifest) ||
    Object.keys(manifest).some((category) => !categories.has(category)) ||
    [...categories.keys()].some((category) => !Array.isArray(manifest[category]))
  ) {
    throw new Error("manifest categories are malformed");
  }

  const fixturePaths = new Set();
  const fixtureLabels = new Set();
  const fixtures = [];
  for (const [category, expectedExitCode] of categories) {
    for (const fixture of manifest[category]) {
      const fixturePath =
        typeof fixture?.path === "string" && fixture.path.trim() !== ""
          ? resolveFixturePath(fixture.path)
          : null;
      if (
        !fixture ||
        typeof fixture !== "object" ||
        Array.isArray(fixture) ||
        !fixturePath ||
        typeof fixture.label !== "string" ||
        fixture.label.trim() === "" ||
        // Keep failure labels on one printable line: C0/C1 controls include
        // terminal escape sequences, and Unicode separators also break lines.
        /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u.test(fixture.label) ||
        fixturePaths.has(fixturePath) ||
        fixtureLabels.has(fixture.label)
      ) {
        throw new Error("manifest entries are malformed or duplicated");
      }

      fixturePaths.add(fixturePath);
      fixtureLabels.add(fixture.label);
      fixtures.push({ ...fixture, fixturePath, expectedExitCode });
    }
  }

  return fixtures;
}

async function findMissingFixtures(fixtures) {
  const missing = [];
  const realFixtureDirectory = await realpath(fixtureDirectory);
  for (const fixture of fixtures) {
    try {
      // lstat only checks the final entry; resolve linked parents before any
      // fixture contents are read or child checks are started.
      const realParent = await realpath(dirname(fixture.fixturePath));
      if (!isWithinDirectory(realFixtureDirectory, realParent)) {
        missing.push(fixture.label);
        continue;
      }
      const fixtureStat = await lstat(fixture.fixturePath);
      if (!fixtureStat.isFile()) {
        missing.push(fixture.label);
      }
    } catch {
      missing.push(fixture.label);
    }
  }
  return missing;
}

async function runFixture(fixture) {
  const source = await readFile(fixture.fixturePath, "utf8");
  const contentLines = source
    .split(/\r?\n/u)
    .map((line) => line.trim())
    .filter(Boolean);
  // A CSV column name may also appear in the filename or reason; its sample
  // values must not. The header itself is not a fixture value.
  if (extname(fixture.fixturePath).toLowerCase() === ".csv") contentLines.shift();
  const placeholderValues = source.match(/\bfixture-(?:contact|network|coordinate)-\d+\b/gu) ?? [];
  const privateContent = [...contentLines, ...placeholderValues];

  try {
    const { stdout, stderr } = await execFileAsync(
      process.execPath,
      [guardPath, "--fixture", fixture.fixturePath],
      { cwd: root, encoding: "utf8" },
    );
    return {
      exitCode: 0,
      leakedContent: privateContent.some((line) =>
        `${stdout}${stderr}`.includes(line),
      ),
    };
  } catch (error) {
    const output = `${error?.stdout ?? ""}${error?.stderr ?? ""}`;
    return {
      exitCode: typeof error?.code === "number" ? error.code : null,
      leakedContent: privateContent.some((line) => output.includes(line)),
    };
  }
}

let fixtures;
try {
  fixtures = await readManifest();
} catch {
  console.error("Campaign evidence fixture check: FAIL — invalid manifest");
  process.exit(1);
}

if (fixtures.length === 0) {
  console.error("Campaign evidence fixture check: FAIL — manifest has no fixtures");
  process.exit(1);
}

const failures = await findMissingFixtures(fixtures);
if (failures.length) {
  console.error("Campaign evidence fixture check: FAIL");
  for (const label of failures) {
    console.error(`- ${label}`);
  }
  process.exit(1);
}

for (const fixture of fixtures) {
  const result = await runFixture(fixture);
  if (result.exitCode !== fixture.expectedExitCode || result.leakedContent) {
    failures.push(fixture.label);
  }
}

if (failures.length) {
  console.error("Campaign evidence fixture check: FAIL");
  for (const label of failures) {
    console.error(`- ${label}`);
  }
  process.exit(1);
}

const blockedCount = fixtures.filter(
  (fixture) => fixture.expectedExitCode === 1,
).length;
console.log(
  `Campaign evidence fixture check: PASS (${fixtures.length} maintained fixtures; ` +
    `${blockedCount} restricted cases rejected)`,
);