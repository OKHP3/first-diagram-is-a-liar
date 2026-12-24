import { spawnSync } from "node:child_process";

if (process.platform === "win32") {
  console.error("Unsupported workflow lint platform: Windows (the pinned checker requires a Unix shell).");
  process.exit(1);
}

const result = spawnSync("bash", ["scripts/check-workflows.sh"], { stdio: "inherit" });

if (result.error) {
  console.error(`Unable to run the workflow lint script: ${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);
