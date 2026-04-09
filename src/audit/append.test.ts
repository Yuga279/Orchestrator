import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { appendAuditLine } from "./append.js";
import type { AuditEvent } from "./types.js";

describe("appendAuditLine", () => {
  const tmpDirs: string[] = [];

  afterEach(() => {
    for (const d of tmpDirs) {
      fs.rmSync(d, { recursive: true, force: true });
    }
    tmpDirs.length = 0;
  });

  it("writes valid JSON lines parseable with JSON.parse", () => {
    const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), "orch-audit-"));
    tmpDirs.push(projectRoot);

    const base: Omit<AuditEvent, "ended_at"> = {
      run_id: "run-1",
      step_id: "step-1",
      outcome: "executed",
      argv: ["node", "-v"],
      cwd: projectRoot,
      started_at: new Date().toISOString(),
      correlation_id: "corr-1",
    };

    appendAuditLine(projectRoot, {
      ...base,
      ended_at: new Date().toISOString(),
      exit_code: 0,
    });
    appendAuditLine(projectRoot, {
      ...base,
      step_id: "step-2",
      outcome: "blocked_by_policy",
      ended_at: new Date().toISOString(),
    });

    const file = path.join(
      projectRoot,
      ".orchestrator",
      "audit",
      "events.jsonl",
    );
    const raw = fs.readFileSync(file, "utf8");
    const lines = raw.trim().split("\n");
    expect(lines.length).toBe(2);
    for (const line of lines) {
      const parsed = JSON.parse(line) as AuditEvent;
      expect(parsed.run_id).toBe("run-1");
      expect(["executed", "blocked_by_policy"]).toContain(parsed.outcome);
    }
  });
});
