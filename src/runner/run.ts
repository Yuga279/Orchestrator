import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { appendAuditLine } from "../audit/append.js";
import type { AuditEvent } from "../audit/types.js";
import type { Policy } from "../policy/schema.js";
import { validateInvocation } from "../policy/validate.js";

export type RunResult = {
  outcome: AuditEvent["outcome"];
  exitCode?: number;
  stdout: string;
  stderr: string;
};

export async function runCommand(input: {
  policy: Policy;
  projectRoot: string;
  argv: string[];
  cwd: string;
  run_id: string;
  step_id: string;
  timeoutMs: number;
  correlation_id?: string;
}): Promise<RunResult> {
  const startedAt = new Date().toISOString();
  const correlation_id = input.correlation_id ?? crypto.randomUUID();

  const validation = validateInvocation(input.policy, {
    argv: input.argv,
    cwd: input.cwd,
    projectRoot: input.projectRoot,
  });

  if (!validation.ok) {
    const endedAt = new Date().toISOString();
    appendAuditLine(input.projectRoot, {
      run_id: input.run_id,
      step_id: input.step_id,
      outcome: "blocked_by_policy",
      argv: input.argv,
      cwd: input.cwd,
      started_at: startedAt,
      ended_at: endedAt,
      correlation_id,
    });
    return { outcome: "blocked_by_policy", stdout: "", stderr: "" };
  }

  const logDir = path.join(
    input.projectRoot,
    ".orchestrator",
    "runs",
    input.run_id,
  );
  fs.mkdirSync(logDir, { recursive: true });
  const logPath = path.join(logDir, `${input.step_id}.log`);

  return new Promise<RunResult>((resolve) => {
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let done = false;

    const child = spawn(input.argv[0]!, input.argv.slice(1), {
      cwd: input.cwd,
      stdio: "pipe",
      shell: false,
    });

    const timeoutId = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
    }, input.timeoutMs);

    function finalize(
      outcome: AuditEvent["outcome"],
      exitCode?: number,
    ): void {
      if (done) {
        return;
      }
      done = true;
      clearTimeout(timeoutId);
      const endedAt = new Date().toISOString();
      appendAuditLine(input.projectRoot, {
        run_id: input.run_id,
        step_id: input.step_id,
        outcome,
        argv: input.argv,
        cwd: input.cwd,
        started_at: startedAt,
        ended_at: endedAt,
        exit_code: exitCode,
        correlation_id,
      });
      resolve({ outcome, exitCode, stdout, stderr });
    }

    child.stdout?.on("data", (chunk: Buffer) => {
      const s = chunk.toString();
      stdout += s;
      fs.appendFileSync(logPath, s, "utf8");
    });
    child.stderr?.on("data", (chunk: Buffer) => {
      const s = chunk.toString();
      stderr += s;
      fs.appendFileSync(logPath, s, "utf8");
    });

    child.on("error", () => {
      finalize("spawn_error", undefined);
    });

    child.on("close", (code) => {
      if (done) {
        return;
      }
      if (timedOut) {
        finalize("timeout", code ?? undefined);
      } else {
        finalize("executed", code ?? undefined);
      }
    });
  });
}
