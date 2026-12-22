import { cpSync, existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

export const SKILL_ID = "workflow_opencode";
export const SKILL_FILES = ["SKILL.md", "LICENSE", "phases", "references"];

export function resolveTarget({
  project = false,
  cwd = process.cwd(),
  home = homedir(),
} = {}) {
  if (project) {
    return path.join(cwd, ".opencode", "skills", SKILL_ID);
  }

  return path.join(home, ".config", "opencode", "skills", SKILL_ID);
}

export function installSkill({ packageRoot, targetDir }) {
  mkdirSync(targetDir, { recursive: true });

  for (const item of SKILL_FILES) {
    const source = path.join(packageRoot, item);
    const destination = path.join(targetDir, item);

    if (!existsSync(source)) {
      throw new Error(`Missing package asset: ${item}`);
    }

    if (path.resolve(source) === path.resolve(destination)) {
      continue;
    }

    cpSync(source, destination, { recursive: true, force: true });
  }

  return targetDir;
}
