import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export async function auditContractRule({ repository, token, fetchImpl = fetch }) {
  if (!repository || !/^[^/]+\/[^/]+$/.test(repository)) {
    throw new Error("GITHUB_REPOSITORY must be in owner/repo format.");
  }
  if (!token) {
    throw new Error("GH_TOKEN is required to inspect the effective branch rules.");
  }

  const [owner, repo] = repository.split("/");
  const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/rules/branches/main`;
  const response = await fetchImpl(url, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });
  if (!response.ok) {
    throw new Error(`GitHub could not read effective rules for main (HTTP ${response.status}). Check repository access and Metadata: read permission.`);
  }

  const rules = await response.json();
  if (!Array.isArray(rules)) {
    throw new Error("GitHub returned an unexpected effective branch rules response.");
  }
  const required = rules.some(
    (rule) =>
      rule.type === "required_status_checks" &&
      Array.isArray(rule.parameters?.required_status_checks) &&
      rule.parameters.required_status_checks.some((check) => check.context === "contracts"),
  );
  if (!required) {
    throw new Error("main does not effectively require the contracts status. Restore/activate the ruleset and require the contracts check.");
  }
  return "main effectively requires the contracts status.";
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  auditContractRule({ repository: process.env.GITHUB_REPOSITORY, token: process.env.GH_TOKEN })
    .then((message) => console.log(message))
    .catch((error) => {
      console.error(`Contract rule audit failed: ${error.message}`);
      process.exitCode = 1;
    });
}