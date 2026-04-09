import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import defaultPolicy from "./defaultPolicy.json" with { type: "json" };
import type { Policy } from "./schema.js";
import { validateInvocation } from "./validate.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe("validateInvocation", () => {
  const policy = defaultPolicy as Policy;
  const projectRoot = path.resolve(__dirname, "..", "..");

  it("rejects argv with disallowed executable", () => {
    const r = validateInvocation(policy, {
      argv: ["deny-me"],
      cwd: projectRoot,
      projectRoot,
    });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.reason).toMatch(/not allowed/);
    }
  });

  it("allows node -e when policy allows node", () => {
    const r = validateInvocation(policy, {
      argv: ["node", "-e", "1"],
      cwd: projectRoot,
      projectRoot,
    });
    expect(r).toEqual({ ok: true });
  });

  it("rejects cwd outside project root", () => {
    const outside = path.resolve(projectRoot, "..");
    const r = validateInvocation(policy, {
      argv: ["node", "-e", "1"],
      cwd: outside,
      projectRoot,
    });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.reason).toContain("cwd outside project root");
    }
  });
});
