# Roadmap: SDLC Orchestrator

**Created:** 2026-04-09  
**Granularity:** standard (from `.planning/config.json`)

## Overview

| # | Phase | Goal | Requirements | Success criteria (count) |
|---|-------|------|--------------|---------------------------|
| 1 | Foundation & safe execution | Auditable runs and policy-gated commands | EXEC-01, EXEC-02, EXEC-03 | 3 |
| 01.1 | Cursor-native host integration (INSERTED) | Orchestrator usable from Cursor like GSD; no separate LLM API keys | HOST-01 | TBD |
| 2 | Spec & traceability | Canonical spec from one-liner to SRS | SPEC-01, SPEC-02, SPEC-03 | 3 |
| 3 | Planning & clarification | Plans + Q&A + approval paths | PLAN-01, PLAN-02, PLAN-03 | 3 |
| 4 | Research & quality artifacts | Feasibility memos; edge and test cases | RSCH-01, RSCH-02, QUAL-01, QUAL-02 | 4 |
| 5 | TDD & debug loop | Test-first enforcement where configured; failure loop | QUAL-03, DBG-01, DBG-02 | 3 |
| 6 | Observability & extensions | Unified logs; skills and hooks | OBS-01, OBS-02, EXT-01, EXT-02 | 4 |

**Total v1 requirements mapped:** 21 / 21 ✓

---

## Phase 1: Foundation & safe execution

**Goal:** Establish run/session model, policy-gated subprocess execution, streaming output, and append-only audit trail—before higher-level SDLC features.

**Requirements:** EXEC-01, EXEC-02, EXEC-03

**Success criteria:**
1. Operator can define an allowlist and cwd rules; disallowed commands are rejected without execution.
2. Every successful or attempted execution writes an audit record with run ID and step ID.
3. Long-running command output is visible incrementally (stream) and persisted for later query.

**Dependencies:** None (foundation).

---

### Phase 01.1: Cursor-native host integration — GSD-style workflows in Cursor without separate API keys (use Cursor Claude / editor host) (INSERTED)

**Goal:** Deliver repo-local GSD-like affordances (rules, slash commands, optional MCP) so the SDLC orchestrator runs **inside Cursor** using the **host** model only—**no** standalone OpenAI (or other) API key required for normal use.

**Requirements:** HOST-01

**Success criteria (draft — refine at plan time):**
1. Documented path to invoke orchestrator flows from Cursor without configuring an external chat API key for those flows.
2. Parity with “GSD in Cursor” expectations: workflows live in-repo; agent reads `.planning/` and project context like existing GSD commands.
3. Clear boundary: what uses Cursor’s model vs what uses local CLI only (no secret keys in repo).

**Depends on:** Phase 1 (execution + audit primitives).

**Plans:** 0 plans

Plans:
- [ ] TBD (run `/gsd:plan-phase 01.1` to break down)

## Phase 2: Spec & traceability

**Goal:** Ingest requirements at any granularity and maintain a canonical, versioned spec with impact analysis.

**Requirements:** SPEC-01, SPEC-02, SPEC-03

**Success criteria:**
1. User can start from one-liner, outline, or SRS-style input and store it as a canonical spec.
2. Spec has version identifiers; changes are recorded.
3. User can see which plans/tests are marked affected when the spec changes (mechanism can be rule-based in v1).

**Dependencies:** Phase 1 (logging/audit for spec change events optional but recommended).

---

## Phase 3: Planning & clarification

**Goal:** Generate phased plans from spec, persist Q&A and decisions, support approval gates.

**Requirements:** PLAN-01, PLAN-02, PLAN-03

**Success criteria:**
1. System produces a phased plan with dependencies and per-phase success criteria from the current spec.
2. Clarification questions and answers are stored and searchable.
3. User can approve or adjust a plan before execution; auto mode can be configured per policy.

**Dependencies:** Phase 2 (canonical spec).

---

## Phase 4: Research & quality artifacts

**Goal:** Feasibility/market research with citations; edge cases and test cases linked to requirements.

**Requirements:** RSCH-01, RSCH-02, QUAL-01, QUAL-02

**Success criteria:**
1. Research memo includes sources and confidence; linked from requirements view.
2. Edge cases are listed and trace to SPEC/REQ identifiers.
3. Test cases exist with REQ ↔ test mapping.

**Dependencies:** Phase 2–3 (spec and plan context).

---

## Phase 5: TDD & debug loop

**Goal:** Enforce TDD where configured; structured failure capture and fix/retry loop.

**Requirements:** QUAL-03, DBG-01, DBG-02

**Success criteria:**
1. For phases marked TDD, implementation tasks are blocked until linked tests exist (per defined rules).
2. Failures capture logs and error fingerprints in a structured record.
3. Bounded retry loop stops with a clear escalation to the user when limits are hit.

**Dependencies:** Phase 1 (execution), Phase 4 (tests mapping).

---

## Phase 6: Observability & extensions

**Goal:** Unified log query across backends; skills and lifecycle hooks.

**Requirements:** OBS-01, OBS-02, EXT-01, EXT-02

**Success criteria:**
1. User can filter unified logs by run, step, level, and requirement.
2. At least three backends work: file, embedded DB, external adapter (stub acceptable for vendor).
3. Skills can be attached and loaded for a project/phase.
4. Hooks run at defined events with timeout and configurable failure policy.

**Dependencies:** Phase 1 (logging model); Phase 3 (lifecycle events).

---

## Notes

- **Phase 01.1 (INSERTED):** Urgent insertion between Phase 1 and Phase 2. **Recommended order:** 1 → 01.1 → 2 so execution and audit exist before binding the SDLC UX to Cursor (rules, commands, MCP, or extension — to be decided in `/gsd:plan-phase 01.1`). No separate OpenAI (or other) API keys for the host model: use **Cursor’s built-in agent / Claude** and editor affordances only.
- **Parallelization:** Phases are sequential by dependency; tasks within a phase may be parallelized where independent (per config).
- **Research / plan-check / verifier:** Enabled in `config.json` for downstream `/gsd:plan-phase` and execution workflows.

---
*Last updated: 2026-04-09 after inserting Phase 01.1*
