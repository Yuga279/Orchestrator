export type Outcome =
  | "executed"
  | "blocked_by_policy"
  | "timeout"
  | "spawn_error";

export type AuditEvent = {
  run_id: string;
  step_id: string;
  outcome: Outcome;
  argv: string[];
  cwd: string;
  started_at: string;
  ended_at: string;
  exit_code?: number;
  correlation_id?: string;
};
