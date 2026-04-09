# Phase 1: Foundation & safe execution - Context

**Gathered:** 2026-04-09  
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver a **run/session model**, **policy-gated subprocess execution**, **streaming command output**, and an **append-only audit trail** that records both successful runs and policy **rejections**. This phase satisfies **EXEC-01**, **EXEC-02**, **EXEC-03** and directly mitigates **Pitfall 1 (Unbounded auto-execution)** from `.planning/research/PITFALLS.md`. It also establishes **run_id** and **step_id** on execution-related events so later phases can attach unified logs without log sprawl (**Pitfall 3** foundation).

Discussion was completed in-session by locking product-facing behaviors (policy, audit, streaming); implementation mechanics remain for research/planning.

</domain>

<decisions>
## Implementation Decisions

### Policy model (EXEC-01)

- **Invocation shape:** Prefer **argv arrays** (executable + args). **No** implicit `shell: true` / arbitrary shell one-liners unless the project policy explicitly allows a **named** wrapper script on the allowlist (reduces injection and “surprise” `sh -c`).
- **Allowlist:** Policy defines **allowed executable basenames** and, where needed, **allowed argument patterns** (e.g. `npm run <script>` only where `<script>` exists in `package.json`). Disallowed invocations are **rejected before spawn** (no silent rewrite).
- **Working directory:** Policy pins **cwd** to the project root or an **explicit allowlisted subpath**; reject paths that escape the project root via `..` or symlink tricks (best-effort at OS path resolution).
- **Timeouts:** Every execution has a **default max wall-clock**; policy may set **per-command overrides** (short for `lint`, longer for `build`).
- **Environment:** Policy may define an **allowlist** of env var names to pass through; **block** or **redact** values matching common secret patterns in logs (e.g. `*_TOKEN`, `*_KEY`, `*_SECRET`) — exact regex list is implementation detail (**Claude's discretion**).

### Audit trail (EXEC-02)

- **Append-only** store (e.g. JSONL or equivalent) — no in-place edits to historical records.
- **Every outcome is recorded:** `executed`, `blocked_by_policy`, `timeout`, `spawn_error`, with **run_id**, **step_id**, **correlation_id** (optional but recommended for cross-system tracing), **argv** (or hash if too large), **cwd**, **start/end**, **exit_code** when applicable.
- **Blocks are first-class:** A rejected command produces an audit row the same way a successful run does (proves the policy layer actually ran).

### Streaming output (EXEC-03)

- **stdout/stderr** are streamed to the active session/UI as they arrive.
- Output is **persisted in chunks** (or line-delimited) keyed by **run_id** + **step_id** so operators can replay or query later without re-running commands.

### Modes vs product “YOLO”

- **Config `mode: yolo`** in `.planning/config.json` applies to **GSD planning workflows**, not necessarily to **on-machine command execution**. For the execution runtime, ship **policy files** that can still require **confirm** for a first-seen command fingerprint or for paths outside cwd — product may default to **strict policy + optional confirm** until the user sets “trusted project” (document in planner).

### Claude's Discretion

- Exact on-disk format for policy (YAML vs JSON), choice of structured logging library, and subprocess API details (`child_process` vs thin wrappers).
- Redaction regex catalog and maximum captured output size before truncation.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project scope and constraints

- `.planning/PROJECT.md` — Vision, safety constraint on terminal auto-execution, observability expectations.
- `.planning/REQUIREMENTS.md` — **EXEC-01**, **EXEC-02**, **EXEC-03** acceptance bar; traceability to Phase 1.
- `.planning/ROADMAP.md` — Phase 1 goal, success criteria, dependencies (none).

### Pitfalls and mitigation alignment

- `.planning/research/PITFALLS.md` — **Pitfall 1** (this phase), **Pitfall 3** (correlation IDs in audit/events for later unified logs).

### Configuration

- `.planning/config.json` — Workflow mode and agent toggles (execution policy is separate, to be added in codebase).

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets

- None yet — repository contains planning artifacts only (greenfield implementation).

### Established Patterns

- None in `src/` — follow stack chosen in `/gsd:plan-phase 1` research (see `.planning/research/STACK.md`).

### Integration Points

- Future phases will attach **spec events**, **plan steps**, and **log backends** to the same **run_id** / **step_id** scheme defined here.

</code_context>

<specifics>
## Specific Ideas

- Align execution audit with **Pitfall 1** prevention: if it is not logged, it did not happen.
- Treat **blocked** commands as success of the safety layer, not silent absence.

</specifics>

<deferred>
## Deferred Ideas

- **Docker / full VM sandbox** for execution — powerful but heavy; not required to satisfy EXEC-01 v1 if argv policy + cwd + timeouts are strict (note for backlog / Phase 6+).
- **Organization-wide shared allowlists** — v2 (**GOV-02** in REQUIREMENTS.md).

</deferred>

---

*Phase: 01-foundation-safe-execution*  
*Context gathered: 2026-04-09*
