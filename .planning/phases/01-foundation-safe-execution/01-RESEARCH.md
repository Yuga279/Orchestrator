# Phase 1 — Technical research

**Phase:** Foundation & safe execution  
**Researched:** 2026-04-09  
**Requirement IDs:** EXEC-01, EXEC-02, EXEC-03

## Questions answered

1. **Runtime:** Node.js 20+ LTS with TypeScript 5.x — matches `.planning/research/STACK.md`; `child_process.spawn` with `stdio: 'pipe'` for streaming without implicit shell.
2. **Policy representation:** JSON or YAML file under repo (e.g. `orchestrator.policy.json`) validated with **Zod** at load time; argv as `string[]`; deny implicit `shell: true` unless a named allowlisted script path is used.
3. **Audit store:** Append-only **JSONL** under `.orchestrator/audit/` (or `data/audit/`) — one JSON object per line; never rewrite rows.
4. **IDs:** `run_id` and `step_id` as UUID v4 or `ulid` strings generated at run/step start; optional `correlation_id` for future OTLP.
5. **Streaming persistence:** Chunk stdout/stderr to rotating line buffer files keyed by `run_id` + `step_id`, or single JSONL stream log — v1 can use newline-delimited file per step.

## Libraries (pinned at implementation)

| Concern | Choice | Notes |
|---------|--------|--------|
| Validation | `zod` | Policy schema + env |
| Tests | `vitest` | Fast, TS-native |
| Process | Node `child_process` | No `zx` required for v1 |

## Risks

| Risk | Mitigation |
|------|------------|
| Windows vs POSIX argv | Use `process.execPath` tests; avoid shell on Windows for security |
| Large output | Truncate persisted chunks with max bytes in policy |

## Validation Architecture

This section exists so Nyquist **Dimension 8** can be satisfied: plans must reference automated verification dimensions.

### Dimension coverage (Phase 1)

| Dimension | How we verify |
|-----------|----------------|
| Policy gate | Unit tests: blocked argv never spawns child; allowed argv passes |
| Audit | Integration test: JSONL line count increases; schema fields present |
| Streaming | Test: mock slow stream; chunks received order; file persistence |
| Regression | `vitest run` in CI; no `watch` in verify commands |

### Quick vs full commands

- **Quick:** `npm test` (or `npx vitest run` scoped to `src/policy`)
- **Full:** `npx vitest run`

### Wave 0 (test stubs)

Before implementation tasks: add `src/**/*.test.ts` stubs that fail until implementation exists, or empty test files with `describe.todo` — executor fills during Wave 1 per plan.

---

## RESEARCH COMPLETE
