# Project Research Summary

**Project:** SDLC Orchestrator (Spec-Driven Agent Platform)  
**Domain:** AI-assisted end-to-end software development orchestration  
**Researched:** 2026-04-09  
**Confidence:** MEDIUM

## Executive Summary

This product is a **control plane for agentic SDLC**: it holds the spec, breaks work into plans, executes tests and approved commands, and closes the loop with logs and debugging. The recommended implementation path is a **TypeScript/Node** core with a **clear policy layer** for any automation that touches the shell. **SQLite** (or optional **PostgreSQL**) backs run history and log index metadata; **structured logging** (e.g. JSON) is mandatory for correlating steps to requirements. The biggest risks are **unsafe command execution** and **spec drift**—both should be addressed in early phases, not as retrofits.

## Key Findings

### Recommended Stack

**Core technologies:**
- **TypeScript + Node (LTS):** Orchestrator, CLI, subprocess management — standard for agent tooling.
- **Schema validation (Zod or equivalent):** Specs and plans as validated data structures.
- **Vitest/Jest:** TDD for the engine itself.

**Must have (table stakes):**
- Spec intake (one-liner to SRS), planning, clarification, execution, TDD linkage, failure/debug loop, unified logging.

**Should have (competitive):**
- Spec graph, research memos with citations, edge/test case library, skills and hooks.

**Defer (v2+):**
- Full in-IDE replacement; deep enterprise RBAC unless explicitly scoped.

### Architecture Approach

**Major components:**
1. Orchestrator Core — lifecycle state machine.
2. Spec Layer — canonical spec + versioning.
3. Plan Engine — executable plans and dependencies.
4. Execution Runtime — policy-gated subprocess runner.
5. Log & Trace — append-only run log + pluggable backends.

### Critical Pitfalls

1. **Unbounded auto-execution** — Mitigate with allowlists, audit, sandbox.
2. **Spec drift** — Versioning and traceability to REQ-IDs.
3. **Uncorrelated logs** — Run/step IDs on every event.

## Implications for Roadmap

### Phase 1: Foundation & Safety
**Rationale:** No trustworthy SDLC without auditable execution.  
**Delivers:** Repo layout, core types, run/session model, policy-gated command runner, append-only log.  
**Addresses:** EXEC, LOG foundations.  
**Avoids:** Pitfall 1 (unbounded execution).

### Phase 2: Spec & Requirements
**Rationale:** Everything downstream hangs on a canonical spec.  
**Delivers:** Spec formats, intake from one-liner to SRS, REQ-ID mapping, traceability storage.  
**Addresses:** SPEC intake, requirement normalization.  
**Avoids:** Pitfall 2 (spec drift).

### Phase 3: Planning & Discussion
**Rationale:** Plans must be reviewable and clarifications captured.  
**Delivers:** Plan templates, phases, question/answer log, optional human approval gates.  
**Addresses:** PLAN, clarify loop.

### Phase 4: Research & Test Artifacts
**Rationale:** Feasibility and quality artifacts before heavy build.  
**Delivers:** Research memo module (citations, confidence), edge case and test case generators linked to REQ-IDs.  
**Addresses:** RESEARCH, TEST case authoring.  
**Avoids:** Pitfall 5 (research without sources).

### Phase 5: TDD & Debug Loop
**Rationale:** Close the loop from failure to fix.  
**Delivers:** Test runner adapters, failure capture, classify → fix → retry with bounds.  
**Addresses:** TDD, DEBUG.  
**Avoids:** Pitfall 4 (fake TDD).

### Phase 6: Skills, Hooks & Log Backends
**Rationale:** Extensibility and “logs anywhere.”  
**Delivers:** Skill packs, hooks with isolation, SQLite/Postgres and external log adapters.  
**Addresses:** SKILL, HOOK, full LOG.  
**Avoids:** Pitfall 6 (hook cascades) via timeouts and policies.

### Phase Ordering Rationale

Safety and spec come before AI embellishments; research and test artifacts before scaling; extensions last.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | MEDIUM | Pin versions at build; verify LTS |
| Features | HIGH | Directly from PROJECT.md |
| Architecture | MEDIUM | Validate with spike on subprocess policy |
| Pitfalls | HIGH | Common in agentic systems |

**Overall confidence:** MEDIUM

### Gaps to Address

- **Exact deployment target** (desktop vs server vs hybrid): decide in Phase 1 planning.
- **Auth model for multi-user**: defer unless v1 is explicitly multi-tenant.

## Sources

### Primary
- Node.js and TypeScript official documentation — runtime and tooling baselines.

### Secondary
- Industry patterns for agent CLIs, structured logging, and policy-gated execution (community consensus).

---
*Research completed: 2026-04-09*  
*Ready for roadmap: yes*
