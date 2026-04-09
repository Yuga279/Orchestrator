import path from "node:path";
import type { Policy } from "./schema.js";

function normalizeExeBasename(argv0: string): string {
  const base = path.basename(argv0);
  return base.replace(/\.(cmd|exe|bat|ps1)$/i, "") || base;
}

function isCwdUnderProjectRoot(projectRoot: string, cwd: string): boolean {
  const root = path.resolve(projectRoot);
  const resolved = path.resolve(cwd);
  const rel = path.relative(root, resolved);
  if (rel.startsWith("..") || path.isAbsolute(rel)) {
    return false;
  }
  return true;
}

function isCwdAllowedBySubpaths(
  policy: Policy,
  projectRoot: string,
  cwd: string,
): boolean {
  const subpaths = policy.cwdSubpaths;
  if (!subpaths || subpaths.length === 0) {
    return true;
  }
  const root = path.resolve(projectRoot);
  const resolved = path.resolve(cwd);
  if (resolved === root) {
    return true;
  }
  return subpaths.some((sub) => {
    const allowed = path.resolve(root, sub);
    const rel = path.relative(allowed, resolved);
    return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
  });
}

export function validateInvocation(
  policy: Policy,
  input: { argv: string[]; cwd: string; projectRoot: string },
): { ok: true } | { ok: false; reason: string } {
  if (input.argv.length === 0) {
    return { ok: false, reason: "empty argv" };
  }

  const exeName = normalizeExeBasename(input.argv[0]!);
  const entry = policy.allowedCommands.find((c) => c.exe === exeName);
  if (!entry) {
    return { ok: false, reason: `executable not allowed: ${exeName}` };
  }

  if (entry.argsPrefix && entry.argsPrefix.length > 0) {
    const rest = input.argv.slice(1);
    const prefix = entry.argsPrefix;
    if (rest.length < prefix.length) {
      return { ok: false, reason: "args prefix mismatch" };
    }
    for (let i = 0; i < prefix.length; i++) {
      if (rest[i] !== prefix[i]) {
        return { ok: false, reason: "args prefix mismatch" };
      }
    }
  }

  if (!isCwdUnderProjectRoot(input.projectRoot, input.cwd)) {
    return { ok: false, reason: "cwd outside project root" };
  }

  if (!isCwdAllowedBySubpaths(policy, input.projectRoot, input.cwd)) {
    return { ok: false, reason: "cwd not in allowlisted subpaths" };
  }

  return { ok: true };
}
