# SDLC Orchestrator (Spec-Driven Agent Platform)

## What This Is

A unified application that runs an end-to-end software development lifecycle: it ingests requirements from a one-liner through a full SRS, plans work, facilitates discussion and clarification, performs market and feasibility research, authors edge cases and test cases, follows a test-driven development discipline for implementation, and when errors appear it analyzes, debugs, fixes, and repeats until resolved. The system is built around **spec-driven development**, **skills** (reusable capability packs), **hooks** (lifecycle integration points), and **plans** that can **auto-execute terminal commands** by deciding safe, context-appropriate commands itself. Operators can **access logs from anywhere** the system is wired to: local debug files, databases, or external log sinks.

## Core Value

**One orchestrated loop from vague intent to verified software**—with specs, tests, execution, and observability in one place, minimizing context switching and handoffs.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Ingest requirements at any granularity (one-liner through full SRS) and normalize them into a working spec.
- [ ] Produce plans, run structured discussion, and ask clarifying questions before irreversible work.
- [ ] Run market / feasibility research and record conclusions for roadmap decisions.
- [ ] Author edge cases and test cases; drive development with TDD (tests first where applicable).
- [ ] On failure: analyze, debug, fix, and repeat until the phase goal is met.
- [ ] Unify access to logs and diagnostics (files, DB, external log systems) for any run or phase.
- [ ] Support spec-driven development workflows, skills, hooks, and autonomous (policy-gated) terminal execution.
- [ ] Run orchestrator SDLC flows from **Cursor** using the editor-hosted model (no separate LLM API key for normal use) — see **HOST-01**.

### Out of Scope

- **Fully unattended production changes without policy gates** — auto-execution must remain within explicit allowlists, approvals, or sandbox rules; the product promotes autonomy with safety boundaries, not unchecked root on arbitrary networks.
- **Certified compliance sign-off** (SOC2, HIPAA, etc.) as an automated output — can assist evidence collection; legal/compliance remains human-owned unless explicitly scoped later.

## Context

- **Motivation:** Replace fragmented tools (chat, CI, local scripts, wikis) with a single SDLC handler that mirrors how strong teams work: spec → plan → verify → ship → observe.
- **Users:** Individual developers, small teams, and platform engineers who want repeatable agentic workflows with auditability.
- **Key mechanisms:** Specifications as source of truth; skills for repeatable procedures; hooks for integrating with repos, CI, and editors; plans that compile to executable steps including terminal operations when permitted.

## Constraints

- **Safety**: **Terminal auto-execution** must be policy-bound (allowlist, sandbox, confirmation mode, or equivalent)—constraints are product requirements, not afterthoughts.
- **Observability**: Log and trace contracts must be **portable** (work with files, SQL, or external vendors without lock-in to one store).
- **Ecosystem**: Should interoperate with existing repos, package managers, and test runners rather than replacing them wholesale.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Spec-driven + TDD as default delivery loop | Aligns implementation with verifiable requirements | — Pending |
| Skills + hooks as extension model | Avoid monolith; allow domain packs and CI/editor integration | — Pending |
| Unified logging abstraction | User requirement: logs “anywhere” | — Pending |

---
*Last updated: 2026-04-09 after initialization*
