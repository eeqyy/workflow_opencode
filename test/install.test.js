import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { installSkill, resolveTarget, SKILL_ID } from "../lib/install.js";

const packageRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const binPath = path.join(packageRoot, "bin", "workflow-opencode.js");

test("resolveTarget uses the global OpenCode skills directory", () => {
  const target = resolveTarget({ home: "/tmp/home" });

  assert.equal(
    target,
    path.join("/tmp/home", ".config", "opencode", "skills", SKILL_ID),
  );
});

test("resolveTarget uses the project skills directory when requested", () => {
  const target = resolveTarget({
    project: true,
    cwd: "/tmp/project",
    home: "/tmp/home",
  });

  assert.equal(
    target,
    path.join("/tmp/project", ".opencode", "skills", SKILL_ID),
  );
});

test("installSkill copies the skill bundle", () => {
  const temp = mkdtempSync(path.join(tmpdir(), "workflow-opencode-"));
  const target = path.join(temp, "skill");

  try {
    installSkill({ packageRoot, targetDir: target });

    for (const file of [
      "SKILL.md",
      "LICENSE",
      "phases/planning.md",
      "references/token-efficiency.md",
    ]) {
      assert.equal(existsSync(path.join(target, file)), true, file);
    }

    assert.match(
      readFileSync(path.join(target, "SKILL.md"), "utf8"),
      /^---\nname: workflow_opencode/,
    );
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test("CLI installs into the project skill directory", () => {
  const temp = mkdtempSync(path.join(tmpdir(), "workflow-opencode-cli-"));

  try {
    execFileSync(process.execPath, [binPath, "install", "--project"], {
      cwd: temp,
    });

    assert.equal(
      existsSync(
        path.join(
          temp,
          ".opencode",
          "skills",
          "workflow_opencode",
          "SKILL.md",
        ),
      ),
      true,
    );
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
