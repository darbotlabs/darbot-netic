const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const frontendRoot = path.resolve(__dirname, "..");
const gatsby = path.join(frontendRoot, "node_modules", ".bin", process.platform === "win32" ? "gatsby.cmd" : "gatsby");
const destination = path.resolve(frontendRoot, "..", "src", "magentic_ui", "backend", "web", "ui");

function run(args) {
  const result = spawnSync(gatsby, args, {
    cwd: frontendRoot,
    env: { ...process.env, PREFIX_PATH_VALUE: "" },
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(["clean"]);
fs.rmSync(destination, { recursive: true, force: true });
run(["build", "--prefix-paths"]);
fs.cpSync(path.join(frontendRoot, "public"), destination, {
  recursive: true,
  force: true,
});
console.log(`Copied frontend build to ${destination}`);
