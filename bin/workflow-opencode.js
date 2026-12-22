#!/usr/bin/env node
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { installSkill, resolveTarget } from "../lib/install.js";

const binDir = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(binDir, "..");
const pkg = JSON.parse(
  readFileSync(path.join(packageRoot, "package.json"), "utf8"),
);

const HELP = `workflow-opencode v${pkg.version}

Install the workflow_opencode skill for OpenCode.

Usage:
  workflow-opencode install [--project | --global]
  workflow-opencode --help
  workflow-opencode --version

Options:
  --project      Install into ./.opencode/skills/workflow_opencode
  --global       Install into ~/.config/opencode/skills/workflow_opencode (default)
  -h, --help     Show this help
  -v, --version  Show the version
`;

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

function main(argv) {
  if (argv.includes("-h") || argv.includes("--help") || argv[0] === "help") {
    console.log(HELP);
    return;
  }

  if (argv.includes("-v") || argv.includes("--version")) {
    console.log(pkg.version);
    return;
  }

  const command = argv[0] ?? "";
  const flags = argv.slice(1);

  if (command !== "install") {
    fail(`${command ? `Unknown command: ${command}\n` : ""}${HELP}`);
    return;
  }

  const allowed = new Set(["--project", "--global"]);
  const unknown = flags.filter((flag) => !allowed.has(flag));

  if (unknown.length > 0) {
    fail(`Invalid option(s): ${unknown.join(", ")}\n${HELP}`);
    return;
  }

  if (flags.includes("--project") && flags.includes("--global")) {
    fail(`Use either --project or --global, not both.\n${HELP}`);
    return;
  }

  const project = flags.includes("--project");
  const targetDir = resolveTarget({ project });

  try {
    installSkill({ packageRoot, targetDir });
  } catch (error) {
    fail(`Install failed: ${error.message}`);
    return;
  }

  console.log(`Installed workflow_opencode ${pkg.version} to:\n  ${targetDir}`);
  console.log(
    "\nActivate in OpenCode with:\n  @workflow_opencode Plan and build my app.\n\nIf it does not appear yet, run /reload in OpenCode.",
  );
}

main(process.argv.slice(2));
