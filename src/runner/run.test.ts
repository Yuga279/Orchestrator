import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import type { Policy } from "../policy/schema.js";
import { runCommand } from "./run.js";

describe("runCommand", () => {
  const tmpDirs: string[] = [];

  afterEach(() => {
    for (const d of tmpDirs) {
      fs.rmSync(d, { recursive: true, force: true });
    }
    tmpDirs.length = 0;
  });

  function mkProject(): { projectRoot: string; policy: Policy } {
    const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), "orch-run-"));
    tmpDirs.push(projectRoot);
    const policy: Policy = {
      allowedCommands: [{ exe: "node" }],
      defaultTimeoutMs: 60_000,
    };
    return { projectRoot, policy };
  }

  it("streams node output to log when policy allows node", async () => {
    const { projectRoot, policy } = mkProject();
    const run_id = "run-a";
    const step_id = "step-1";

    const result = await runCommand({
      policy,
      projectRoot,
      argv: ["node", "-e", "console.log('ok')"],
      cwd: projectRoot,
      run_id,
      step_id,
      timeoutMs: 10_000,
    });

    expect(result.outcome).toBe("executed");
    expect(result.exitCode).toBe(0);

    const logPath = path.join(
      projectRoot,
      ".orchestrator",
      "runs",
      run_id,
      `${step_id}.log`,
    );
    const logText = fs.readFileSync(logPath, "utf8");
    expect(logText).toContain("ok");
  });

  it("records blocked policy in audit and does not execute", async () => {
    const { projectRoot, policy } = mkProject();
    const run_id = "run-b";
    const step_id = "step-1";

    const result = await runCommand({
      policy,
      projectRoot,
      argv: ["deny-me"],
      cwd: projectRoot,
      run_id,
      step_id,
      timeoutMs: 10_000,
    });

    expect(result.outcome).toBe("blocked_by_policy");

    const auditPath = path.join(
      projectRoot,
      ".orchestrator",
      "audit",
      "events.jsonl",
    );
    const raw = fs.readFileSync(auditPath, "utf8");
    const line = raw.trim().split("\n").pop();
    expect(line).toBeDefined();
    const evt = JSON.parse(line!) as { outcome: string };
    expect(evt.outcome).toBe("blocked_by_policy");

    const logPath = path.join(
      projectRoot,
      ".orchestrator",
      "runs",
      run_id,
      `${step_id}.log`,
    );
    expect(fs.existsSync(logPath)).toBe(false);
  });
});
