# Features Research

**Domain:** AI SDLC orchestration  
**Researched:** 2026-04-09  
**Confidence:** MEDIUM

## Table Stakes (Must Have)

- **Spec intake** — Accept one-liner through structured SRS; produce a single canonical spec artifact.
- **Planning** — Decompose into phases/plans with dependencies and success criteria.
- **Clarification loop** — Ask questions; block or defer until critical unknowns are resolved (configurable).
- **Execution** — Run tests, builds, and approved terminal commands with streaming output.
- **TDD path** — Represent tests as first-class; link tests to requirements and plans.
- **Failure loop** — Capture errors, stack traces, logs; retry with bounded attempts and escalation.
- **Observability** — Read logs from local files, DB tables, and pluggable external sinks (e.g. HTTP, OTLP).
- **Extensions** — Skills (packaged procedures), hooks (before/after events), policy for auto-execution.

## Differentiators (Competitive)

- **Unified SDLC graph** — Single artifact graph: spec → plan → tests → code → run → logs → feedback.
- **Spec-driven development** — Specs are the contract; diffs to spec trigger re-planning.
- **Market research module** — Structured feasibility memos and citations stored with the project.
- **Edge case / test case library** — Generated and maintained alongside requirements.

## Anti-Features (Deliberately Not Table Stakes for v1)

- Full IDE replacement inside the product.
- Guaranteed optimal market research without human review of sources.
- Unbounded autonomous internet access without policy.

## Complexity Notes

| Feature | Complexity | Dependencies |
|---------|------------|--------------|
| Safe terminal execution | High | Policy engine, sandbox, audit log |
| Multi-log backends | Medium | Adapter pattern, schema for log events |
| Full SRS parsing | Medium | Templates, parsers, validation |

## Feature Dependencies

- **Auto-execution** depends on **policy + allowlist** and **audit logging**.
- **TDD** depends on **test runner integration** and **requirement ↔ test mapping**.

---
*Research completed: 2026-04-09*
