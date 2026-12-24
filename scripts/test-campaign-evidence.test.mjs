import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { access, copyFile, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const sourceScripts = dirname(fileURLToPath(import.meta.url));
const fixturePath = "safe/aggregate-summary.md";
const safe = { path: fixturePath, label: "approved aggregate summary" };
const blocked = { path: "blocked/email-address.txt", label: "email address" };
const markerGuard = `import { writeFile } from "node:fs/promises";
await writeFile("child-started", "yes");
`;

async function withRunner(manifest, guard, verify, extraFixtures = [], setup = async () => {}) {
  const root = await mkdtemp(join(tmpdir(), "campaign-manifest-test-"));
  const scripts = join(root, "scripts");
  const fixtures = join(scripts, "campaign-evidence-fixtures");
  try {
    await mkdir(join(fixtures, "safe"), { recursive: true });
    await mkdir(join(fixtures, "blocked"), { recursive: true });
    await copyFile(join(sourceScripts, "test-campaign-evidence.mjs"), join(scripts, "test-campaign-evidence.mjs"));
    await writeFile(join(scripts, "check-campaign-evidence.mjs"), guard);
    await writeFile(join(fixtures, "manifest.json"), JSON.stringify(manifest));
    await copyFile(join(sourceScripts, "campaign-evidence-fixtures", fixturePath), join(fixtures, fixturePath));
    await copyFile(join(sourceScripts, "campaign-evidence-fixtures", blocked.path), join(fixtures, blocked.path));
    for (const path of extraFixtures) {
      await mkdir(dirname(join(fixtures, path)), { recursive: true });
      await copyFile(join(sourceScripts, "campaign-evidence-fixtures", path), join(fixtures, path));
    }
    await setup({ root, fixtures });

    let result;
    try {
      const output = await execFileAsync(process.execPath, [join(scripts, "test-campaign-evidence.mjs")], {
        cwd: root,
        encoding: "utf8",
      });
      result = { code: 0, ...output };
    } catch (error) {
      result = { code: error.code, stdout: error.stdout, stderr: error.stderr };
    }
    await verify(result, root);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

async function assertNoChild(result, root, reason) {
  assert.equal(result.code, 1, reason);
  await assert.rejects(access(join(root, "child-started")), { code: "ENOENT" }, reason);
}

test("malformed categories, blank or duplicate labels, duplicate and aliased paths, and escaping paths stop before child checks", async (t) => {
  const cases = [
    ["unexpected category", { safe: [safe], blocked: [blocked], other: [] }],
    ["missing category", { safe: [safe] }],
    ["non-array category", { safe: [safe], blocked: {} }],
    ["blank label", { safe: [safe], blocked: [{ ...blocked, label: "  " }] }],
    ["duplicate label across categories", { safe: [safe], blocked: [{ ...blocked, label: safe.label }] }],
    ["duplicate label within category", { safe: [safe, { ...blocked, label: safe.label }], blocked: [] }],
    ["duplicate path across categories", { safe: [safe], blocked: [{ ...blocked, path: fixturePath }] }],
    ["aliased path", { safe: [safe], blocked: [{ ...blocked, path: "safe/../safe/aggregate-summary.md" }] }],
    ["escaping path", { safe: [safe], blocked: [{ ...blocked, path: "../outside.txt" }] }],
  ];
  for (const [reason, manifest] of cases) {
    await t.test(reason, async () => {
      await withRunner(manifest, markerGuard, async (result, root) => {
        assert.equal(result.stdout, "");
        assert.equal(result.stderr.trim(), "Campaign evidence fixture check: FAIL — invalid manifest");
        await assertNoChild(result, root, reason);
      });
    });
  }
});

test("line breaks and terminal controls in labels reject the whole manifest before child checks", async (t) => {
  const codePoints = [
    ...Array.from({ length: 32 }, (_, index) => index),
    ...Array.from({ length: 33 }, (_, index) => 0x7f + index),
    0x2028,
    0x2029,
  ];
  const labels = codePoints.map((codePoint) => [
    `U+${codePoint.toString(16).toUpperCase().padStart(4, "0")}`,
    `private-label${String.fromCodePoint(codePoint)}hidden-entry`,
  ]);
  labels.push(
    ["CRLF forged entry", "private-label\r\n- forged entry"],
    ["ANSI erase and cursor movement", "private-label\u001b[2K\u001b[1A"],
    ["C1 erase sequence", "private-label\u009b2K"],
  );
  for (const [reason, label] of labels) {
    await t.test(reason, async () => {
      await withRunner(
        { safe: [safe], blocked: [{ ...blocked, label }] },
        markerGuard,
        async (result, root) => {
          assert.equal(result.stdout, "");
          // Exact output also proves labels, paths and fixture contents stay private.
          assert.equal(result.stderr, "Campaign evidence fixture check: FAIL — invalid manifest\n");
          await assertNoChild(result, root, reason);
        },
      );
    });
  }
});

test("printable Unicode and punctuation remain usable in failure labels", async () => {
  const label = "Résumé — 日本語 evidence (review #1)";
  const missing = { path: "blocked/private-export.csv", label };
  await withRunner({ safe: [safe], blocked: [missing] }, markerGuard, async (result, root) => {
    assert.equal(result.stdout, "");
    assert.equal(result.stderr, `Campaign evidence fixture check: FAIL\n- ${label}\n`);
    await assertNoChild(result, root, "printable label on missing fixture");
  });
});

test("missing files are reported by label, not path, before any child checks", async () => {
  const missing = { path: "blocked/private-export.csv", label: "restricted export for review" };
  await withRunner({ safe: [safe], blocked: [missing] }, markerGuard, async (result, root) => {
    assert.match(result.stderr, /Campaign evidence fixture check: FAIL/);
    assert.match(result.stderr, /- restricted export for review/);
    assert.doesNotMatch(`${result.stdout}${result.stderr}`, /private-export\.csv|blocked\//);
    await assertNoChild(result, root, "missing fixture");
  });
});

test("valid safe and blocked fixtures retain their expected behavior", async () => {
  const guard = await readFile(join(sourceScripts, "check-campaign-evidence.mjs"), "utf8");
  await withRunner({ safe: [safe], blocked: [blocked] }, guard, async (result) => {
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /PASS \(2 maintained fixtures; 1 restricted cases rejected\)/);
  });
});

test("UTF-8 BOM-prefixed CSV is rejected by its first-column header without leaking values, while prose passes", async () => {
  const path = "blocked/alias-email-address-bom.csv";
  const prosePath = "safe/event-contract-prose-bom.md";
  const source = await readFile(join(sourceScripts, "campaign-evidence-fixtures", path));
  assert.deepEqual([...source.subarray(0, 3)], [0xef, 0xbb, 0xbf], "fixture must retain its UTF-8 signature");
  const guard = await readFile(join(sourceScripts, "check-campaign-evidence.mjs"), "utf8");
  await withRunner(
    {
      safe: [{ path: prosePath, label: "BOM-prefixed ordinary prose" }],
      blocked: [{ path, label: "BOM-prefixed restricted CSV header" }],
    },
    guard,
    async (result, root) => {
      assert.equal(result.code, 0, result.stderr);
      assert.match(result.stdout, /PASS \(2 maintained fixtures; 1 restricted cases rejected\)/);
      await assert.rejects(
        execFileAsync(process.execPath, [
          join(root, "scripts", "check-campaign-evidence.mjs"),
          "--fixture",
          join(root, "scripts", "campaign-evidence-fixtures", path),
        ], { cwd: root, encoding: "utf8" }),
        (error) => {
          assert.equal(error.code, 1);
          assert.equal(error.stdout, "");
          assert.equal(
            error.stderr,
            "Campaign evidence privacy check: FAIL\n" +
            "Restricted analytics or attachment signals must stay out of shared evidence:\n" +
            `- scripts/campaign-evidence-fixtures/${path}:1 — possible contact, network or precise-location CSV header\n`,
          );
          assert.doesNotMatch(error.stderr, /fixture-contact-001|fixture-summary-001|raw-looking|filename/);
          return true;
        },
      );
    },
    [path, prosePath],
  );
});

test("linked parent directories outside the fixture root stop all child checks", async (t) => {
  for (const path of ["linked/private.txt", "safe/linked/nested/private.txt"]) {
    await t.test(path, async () => {
      const escaped = { path, label: "linked external fixture" };
      await withRunner(
        { safe: [safe, escaped], blocked: [blocked] },
        markerGuard,
        async (result, root) => {
          assert.equal(result.stdout, "");
          assert.equal(result.stderr, "Campaign evidence fixture check: FAIL\n- linked external fixture\n");
          assert.doesNotMatch(`${result.stdout}${result.stderr}`, /external-content-sentinel|private\.txt/);
          await assertNoChild(result, root, "external fixture must not be scanned, even after a valid fixture");
        },
        [],
        async ({ fixtures }) => {
          // A sibling with the same prefix also catches unsafe prefix comparisons.
          const outside = `${fixtures}-outside`;
          await mkdir(join(outside, "nested"), { recursive: true });
          await writeFile(join(outside, "private.txt"), "external-content-sentinel");
          await writeFile(join(outside, "nested/private.txt"), "external-content-sentinel");
          const link = path.startsWith("safe/") ? "safe/linked" : "linked";
          await symlink(outside, join(fixtures, link), process.platform === "win32" ? "junction" : "dir");
        },
      );
    });
  }
});

test("linked parent directories that resolve inside the fixture root remain usable", async () => {
  const guard = await readFile(join(sourceScripts, "check-campaign-evidence.mjs"), "utf8");
  await withRunner(
    { safe: [{ ...safe, path: "linked/aggregate-summary.md" }], blocked: [blocked] },
    guard,
    async (result) => {
      assert.equal(result.code, 0, result.stderr);
      assert.match(result.stdout, /PASS \(2 maintained fixtures; 1 restricted cases rejected\)/);
    },
    [],
    async ({ fixtures }) => {
      await symlink(join(fixtures, "safe"), join(fixtures, "linked"), process.platform === "win32" ? "junction" : "dir");
    },
  );
});

const unrelatedNdjson = {
  path: "blocked/evidence/sample-records.ndjson",
  label: "NDJSON evidence attachment with unrelated keys",
};

test("unrelated NDJSON keys are rejected only by the evidence attachment policy", async () => {
  const guard = await readFile(join(sourceScripts, "check-campaign-evidence.mjs"), "utf8");
  await withRunner(
    { safe: [safe], blocked: [unrelatedNdjson] },
    guard,
    async (result, root) => {
      assert.equal(result.code, 0, result.stderr);
      assert.equal(result.stderr, "");
      assert.match(result.stdout, /PASS \(2 maintained fixtures; 1 restricted cases rejected\)/);
      const guardPath = join(root, "scripts", "check-campaign-evidence.mjs");
      const sourcePath = join(root, "scripts", "campaign-evidence-fixtures", unrelatedNdjson.path);
      await assert.rejects(
        execFileAsync(process.execPath, [guardPath, "--fixture", sourcePath], { cwd: root, encoding: "utf8" }),
        (error) => {
          assert.equal(error.code, 1);
          assert.equal(error.stdout, "");
          assert.equal(
            error.stderr,
            "Campaign evidence privacy check: FAIL\n" +
            "Restricted analytics or attachment signals must stay out of shared evidence:\n" +
            `- scripts/campaign-evidence-fixtures/${unrelatedNdjson.path} — raw-looking NDJSON attachment in campaign evidence\n`,
          );
          return true;
        },
      );

      // Identical content outside an evidence directory must pass: content
      // rules and suspicious filenames cannot explain the rejection above.
      const controlPath = join(root, "scripts", "campaign-evidence-fixtures", "safe", "sample-records.ndjson");
      await copyFile(sourcePath, controlPath);
      const control = await execFileAsync(process.execPath, [guardPath, "--fixture", controlPath], {
        cwd: root,
        encoding: "utf8",
      });
      assert.equal(control.stderr, "");
      assert.match(control.stdout, /Campaign evidence privacy check: PASS/);
    },
    [unrelatedNdjson.path],
  );
});

test("a leaked NDJSON sample value fails with category-label-only runner output", async () => {
  const leakingGuard = `import { readFile } from "node:fs/promises";
const source = await readFile(process.argv.at(-1), "utf8");
console.error(JSON.parse(source.split("\\n")[0]).widget);
process.exit(1);
`;
  await withRunner(
    { safe: [], blocked: [unrelatedNdjson] },
    leakingGuard,
    async (result) => {
      assert.equal(result.code, 1);
      assert.equal(result.stdout, "");
      assert.equal(
        result.stderr,
        `Campaign evidence fixture check: FAIL\n- ${unrelatedNdjson.label}\n`,
      );
    },
    [unrelatedNdjson.path],
  );
});

const unrelatedJson = {
  path: "blocked/evidence/sample-record.json",
  label: "JSON evidence attachment with unrelated keys",
};

test("unrelated JSON keys are rejected only by the evidence attachment policy", async () => {
  const guard = await readFile(join(sourceScripts, "check-campaign-evidence.mjs"), "utf8");
  await withRunner(
    { safe: [safe], blocked: [unrelatedJson] },
    guard,
    async (result, root) => {
      assert.equal(result.code, 0, result.stderr);
      assert.equal(result.stderr, "");
      assert.match(result.stdout, /PASS \(2 maintained fixtures; 1 restricted cases rejected\)/);
      const guardPath = join(root, "scripts", "check-campaign-evidence.mjs");
      const sourcePath = join(root, "scripts", "campaign-evidence-fixtures", unrelatedJson.path);
      await assert.rejects(
        execFileAsync(process.execPath, [guardPath, "--fixture", sourcePath], { cwd: root, encoding: "utf8" }),
        (error) => {
          assert.equal(error.code, 1);
          assert.equal(error.stdout, "");
          assert.equal(
            error.stderr,
            "Campaign evidence privacy check: FAIL\n" +
            "Restricted analytics or attachment signals must stay out of shared evidence:\n" +
            `- scripts/campaign-evidence-fixtures/${unrelatedJson.path} — raw-looking JSON attachment in campaign evidence\n`,
          );
          assert.doesNotMatch(error.stderr, /fixture-contact-903/);
          return true;
        },
      );

      // Identical content outside an evidence directory must pass in fixture mode.
      const controlPath = join(root, "scripts", "campaign-evidence-fixtures", "safe", "sample-record.json");
      await copyFile(sourcePath, controlPath);
      const control = await execFileAsync(process.execPath, [guardPath, "--fixture", controlPath], {
        cwd: root,
        encoding: "utf8",
      });
      assert.equal(control.stderr, "");
      assert.match(control.stdout, /Campaign evidence privacy check: PASS/);
    },
    [unrelatedJson.path],
  );
});

test("a leaked JSON sample value fails with category-label-only runner output", async () => {
  const leakingGuard = `import { readFile } from "node:fs/promises";
const source = await readFile(process.argv.at(-1), "utf8");
console.error(JSON.parse(source).widget);
process.exit(1);
`;
  await withRunner(
    { safe: [], blocked: [unrelatedJson] },
    leakingGuard,
    async (result) => {
      assert.equal(result.code, 1);
      assert.equal(result.stdout, "");
      assert.equal(
        result.stderr,
        `Campaign evidence fixture check: FAIL\n- ${unrelatedJson.label}\n`,
      );
      assert.doesNotMatch(result.stderr, /fixture-contact-903|sample-record\.json/);
    },
    [unrelatedJson.path],
  );
});

test("spreadsheet and archive evidence attachments are rejected without printing their contents", async () => {
  const guard = await readFile(join(sourceScripts, "check-campaign-evidence.mjs"), "utf8");
  const attachments = [
    { path: "blocked/evidence/sample-sheet.xls", label: "XLS evidence attachment" },
    { path: "blocked/evidence/sample-workbook.xlsx", label: "XLSX evidence attachment" },
    { path: "blocked/evidence/sample-bundle.zip", label: "ZIP evidence attachment" },
  ];
  await withRunner(
    { safe: [safe], blocked: attachments },
    guard,
    async (result) => {
      assert.equal(result.code, 0, result.stderr);
      assert.match(result.stdout, /PASS \(4 maintained fixtures; 3 restricted cases rejected\)/);
      assert.doesNotMatch(`${result.stdout}${result.stderr}`, /fixture-(?:spreadsheet|archive)-/);
    },
    attachments.map(({ path }) => path),
  );
});

test("leaked attachment content fails by label without echoing the content", async () => {
  const attachment = { path: "blocked/evidence/sample-bundle.zip", label: "ZIP evidence attachment" };
  const leakingGuard = `import { readFile } from "node:fs/promises";
process.stderr.write(await readFile(process.argv.at(-1)));
process.exit(1);
`;
  await withRunner(
    { safe: [], blocked: [attachment] },
    leakingGuard,
    async (result) => {
      assert.equal(result.code, 1);
      assert.match(result.stderr, /- ZIP evidence attachment/);
      assert.doesNotMatch(`${result.stdout}${result.stderr}`, /fixture-archive-zip-placeholder-only|sample-bundle\.zip/);
    },
    [attachment.path],
  );
});

const renamedBinaryFixtures = [
  { path: "blocked/evidence/sample-notes.md", label: "binary Markdown evidence" },
  { path: "blocked/evidence/sample-notes.txt", label: "binary text evidence" },
];

test("binary attachments under text extensions are rejected without printing their contents", async () => {
  const guard = await readFile(join(sourceScripts, "check-campaign-evidence.mjs"), "utf8");
  await withRunner(
    { safe: [safe], blocked: renamedBinaryFixtures },
    guard,
    async (result) => {
      assert.equal(result.code, 0, result.stderr);
      assert.equal(result.stderr, "");
      assert.match(result.stdout, /PASS \(3 maintained fixtures; 2 restricted cases rejected\)/);
      assert.doesNotMatch(result.stdout, /fixture-renamed-binary|sample-notes/);
    },
    renamedBinaryFixtures.map(({ path }) => path),
  );
});

test("leaked binary content fails with label-only runner output", async () => {
  const leakingGuard = `import { readFile } from "node:fs/promises";
process.stderr.write(await readFile(process.argv.at(-1)));
process.exit(1);
`;
  await withRunner(
    { safe: [], blocked: renamedBinaryFixtures },
    leakingGuard,
    async (result) => {
      assert.equal(result.code, 1);
      assert.equal(result.stdout, "");
      assert.equal(
        result.stderr,
        "Campaign evidence fixture check: FAIL\n- binary Markdown evidence\n- binary text evidence\n",
      );
    },
    renamedBinaryFixtures.map(({ path }) => path),
  );
});

test("normal campaign evidence paths reject disguised binaries without fixture mode", async () => {
  const root = await mkdtemp(join(tmpdir(), "campaign-binary-test-"));
  try {
    for (const extension of [".md", ".txt"]) {
      const path = join(root, "docs", "campaign-evidence", `notes${extension}`);
      await mkdir(dirname(path), { recursive: true });
      await copyFile(
        join(sourceScripts, "campaign-evidence-fixtures", `blocked/evidence/sample-notes${extension}`),
        path,
      );
    }
    await assert.rejects(
      execFileAsync(process.execPath, [join(sourceScripts, "check-campaign-evidence.mjs"), "docs"], {
        cwd: root,
        encoding: "utf8",
      }),
      (error) => {
        assert.equal(error.code, 1);
        assert.equal(error.stdout, "");
        for (const extension of [".md", ".txt"]) {
          assert.ok(error.stderr.includes(
            `docs/campaign-evidence/notes${extension} — binary content under a text extension in campaign evidence`,
          ));
        }
        assert.doesNotMatch(error.stderr, /fixture-renamed-binary|\u0000/);
        return true;
      },
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});