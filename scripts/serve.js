import { prep } from "./prepare-dev.js";
import { bun, path, spawn } from "./utils.js";

const dev = path(".build", "dev");

prep();

console.log("Starting server...");

const watchProc = spawn(["bun", path("scripts", "watch.js")]);
const eleventyProc = bun.spawn("serve", dev, {
  env: { ...process.env, GIT_DATES_REPO: root },
});

process.on("SIGINT", () => {
  console.log("\nStopping...");
  watchProc.kill();
  eleventyProc.kill();
  process.exit();
});
