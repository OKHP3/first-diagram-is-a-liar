import assert from "node:assert/strict";
import { test } from "node:test";
import { auditContractRule } from "./audit-contract-rule.mjs";

const requiredRule = {
  type: "required_status_checks",
  parameters: { required_status_checks: [{ context: "contracts" }] },
};

function check(rules, status = 200) {
  return auditContractRule({
    repository: "example/tutorial",
    token: "test-token",
    fetchImpl: async (url, options) => {
      assert.equal(url, "https://api.github.com/repos/example/tutorial/rules/branches/main");
      assert.equal(options.headers.Authorization, "Bearer test-token");
      return { ok: status === 200, status, json: async () => rules };
    },
  });
}

test("accepts a contracts check in the effective rules", async () => {
  assert.match(await check([requiredRule]), /effectively requires/);
});

test("rejects removed or inactive rulesets (absent from effective rules)", async () => {
  await assert.rejects(check([]), /does not effectively require/);
});

test("rejects other required checks and malformed rule parameters", async () => {
  await assert.rejects(check([{ type: "required_status_checks", parameters: { required_status_checks: [{ context: "build" }] } }]), /does not effectively require/);
  await assert.rejects(check([{ type: "required_status_checks" }]), /does not effectively require/);
});

test("fails closed when GitHub access fails or the response is unexpected", async () => {
  await assert.rejects(check([], 403), /HTTP 403/);
  await assert.rejects(check({ message: "unexpected" }), /unexpected effective/);
});

test("requires a repository and token", async () => {
  await assert.rejects(auditContractRule({ repository: "invalid", token: "x" }), /owner\/repo/);
  await assert.rejects(auditContractRule({ repository: "example/tutorial" }), /GH_TOKEN/);
});