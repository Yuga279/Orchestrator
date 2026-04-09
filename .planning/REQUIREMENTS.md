# Requirements: SDLC Orchestrator (Spec-Driven Agent Platform)

**Defined:** 2026-04-09  
**Core Value:** One orchestrated loop from vague intent to verified software—with specs, tests, execution, and observability in one place.

## v1 Requirements

### Spec & intake

- [ ] **SPEC-01**: User can create or import a project spec from a one-liner, structured outline, or full SRS-style document.
- [ ] **SPEC-02**: System normalizes intake into a canonical spec artifact with versioning and stable identifiers for downstream traceability.
- [ ] **SPEC-03**: User can view diffs when the spec changes and see which plans or tests are impacted.

### Planning & collaboration

- [ ] **PLAN-01**: System generates phased plans from the spec with dependencies and success criteria per phase.
- [ ] **PLAN-02**: User can run a structured clarification loop (questions, answers, decisions) persisted with the project.
- [ ] **PLAN-03**: User can approve, adjust, or reject a plan before execution according to mode (e.g. interactive vs auto).

### Research & feasibility

- [ ] **RSCH-01**: System can produce a feasibility / market research memo tied to the spec with sources and confidence level.
- [ ] **RSCH-02**: Research outputs are stored and linkable from roadmap and requirements (no orphaned markdown).

### Quality: edge cases & tests

- [ ] **QUAL-01**: System can enumerate edge cases derived from the spec and requirements.
- [ ] **QUAL-02**: System can generate or suggest test cases linked to requirements (REQ ↔ test mapping).
- [ ] **QUAL-03**: TDD mode enforces test-first ordering for applicable tasks when enabled for a phase.

### Execution & automation

- [ ] **EXEC-01**: System can run approved terminal commands with explicit policy (allowlist, cwd, timeouts, env rules).
- [ ] **EXEC-02**: Every executed command is recorded in an append-only audit trail with correlation to run and plan step.
- [ ] **EXEC-03**: User can see streaming output for long-running commands.

### Debug & recovery

- [ ] **DBG-01**: On test or build failure, system captures errors and relevant logs in a structured failure record.
- [ ] **DBG-02**: System supports an analyze → propose fix → apply → re-run loop with bounded retries and escalation to the user.

### Observability & logs

- [ ] **OBS-01**: User can query unified logs for a run with filters (time, level, step, requirement).
- [ ] **OBS-02**: Log backend supports at least: local files, embedded DB (e.g. SQLite), and a pluggable adapter for an external sink (e.g. HTTP or vendor SDK stub).

### Extensions: skills & hooks

- [ ] **EXT-01**: User can attach **skills** (reusable instruction/procedure packs) to a project or phase.
- [ ] **EXT-02**: System exposes **hooks** at defined lifecycle events (e.g. before/after plan, before/after test run) with timeout and failure policy.

### Host & editor (Cursor)

- [ ] **HOST-01**: User can drive orchestrator workflows from **Cursor** (rules, commands, and/or MCP) using the **editor-hosted model** (e.g. Cursor Claude); **no separate LLM API key** (OpenAI or otherwise) is required solely to use the orchestrator’s SDLC flows in the IDE.

## v2 Requirements

### Multiplayer & governance

- **GOV-01**: Role-based access for plans and execution (viewer, editor, executor).
- **GOV-02**: Organization-wide policy templates and shared allowlists.

### Deeper integrations

- **INT-01**: First-class CI export (GitHub Actions / generic YAML snippets) from plans.
- **INT-02**: Editor or LSP companion for in-IDE triggers beyond Cursor-first **HOST-01** (other IDEs, deeper LSP).

## Out of Scope

| Feature | Reason |
|---------|--------|
| Fully unattended production deploy without gates | Safety; policy and human approval remain required for destructive or prod actions in v1 |
| Certified compliance verdicts | Assist with evidence only; legal sign-off stays human unless explicitly scoped |
| Replacing Git or the user’s test runner | Interop, not replacement |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| SPEC-01 | Phase 2 | Pending |
| SPEC-02 | Phase 2 | Pending |
| SPEC-03 | Phase 2 | Pending |
| PLAN-01 | Phase 3 | Pending |
| PLAN-02 | Phase 3 | Pending |
| PLAN-03 | Phase 3 | Pending |
| RSCH-01 | Phase 4 | Pending |
| RSCH-02 | Phase 4 | Pending |
| QUAL-01 | Phase 4 | Pending |
| QUAL-02 | Phase 4 | Pending |
| QUAL-03 | Phase 5 | Pending |
| EXEC-01 | Phase 1 | Pending |
| EXEC-02 | Phase 1 | Pending |
| EXEC-03 | Phase 1 | Pending |
| DBG-01 | Phase 5 | Pending |
| DBG-02 | Phase 5 | Pending |
| OBS-01 | Phase 6 | Pending |
| OBS-02 | Phase 6 | Pending |
| EXT-01 | Phase 6 | Pending |
| EXT-02 | Phase 6 | Pending |
| HOST-01 | Phase 01.1 | Pending |

**Coverage:**
- v1 requirements: 21 total
- Mapped to phases: 21
- Unmapped: 0 ✓

---
*Requirements defined: 2026-04-09*  
*Last updated: 2026-04-09 after inserting Phase 01.1 + HOST-01*
