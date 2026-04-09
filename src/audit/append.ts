import fs from "node:fs";
import path from "node:path";
import type { AuditEvent } from "./types.js";

export function appendAuditLine(projectRoot: string, event: AuditEvent): void {
  const dir = path.join(projectRoot, ".orchestrator", "audit");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "events.jsonl");
  fs.appendFileSync(file, `${JSON.stringify(event)}\n`, "utf8");
}
