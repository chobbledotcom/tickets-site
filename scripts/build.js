import { join } from "node:path";
import { validateCommittedEvidence } from "./evidence/store.js";
import { prep } from "./prepare-dev.js";
import { bun, fs, path, root } from "./utils.js";

const dev = path(".build", "dev");
const output = path("_site");

await validateCommittedEvidence({ root });
prep();

console.log("Building site...");

fs.rm(output);
const result = bun.run("build", dev, {
  env: { ...process.env, GIT_DATES_REPO: root },
});

if (result.exitCode !== 0) {
  console.error(`\n${"=".repeat(60)}`);
  console.error("BUILD FAILED");
  console.error("=".repeat(60));
  console.error("\nFix the error above and rebuild.\n");
  process.exit(result.exitCode);
}

fs.mv(join(dev, "_site"), output);

console.log("Built to _site/");
