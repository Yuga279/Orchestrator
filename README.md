# Orchestrator

Local execution policy, subprocess runner, and append-only audit trail.

## Audit log

Append-only JSONL events are written to:

`.orchestrator/audit/events.jsonl`

Each line is one JSON object (`AuditEvent`: `run_id`, `step_id`, `outcome`, `argv`, `cwd`, timestamps, optional `exit_code` and `correlation_id`). Policy blocks are recorded with `outcome: "blocked_by_policy"`.

## Run output

Per-step combined stdout/stderr chunks are persisted under:

`.orchestrator/runs/<run_id>/<step_id>.log`

## Scripts

- `npm test` — run Vitest
- `npm run build` — TypeScript compile
