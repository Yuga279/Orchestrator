# Architecture Research

**Domain:** AI SDLC orchestration  
**Researched:** 2026-04-09  
**Confidence:** MEDIUM

## Major Components

1. **Orchestrator Core** — Session state machine: intake → plan → research → implement → verify → ship. Emits events to the log bus.
2. **Spec Layer** — Canonical spec format (markdown + JSON/YAML frontmatter or embedded schema). Versioning and diff.
3. **Plan Engine** — Compiles roadmap phases into executable plans; tracks tasks and dependencies.
4. **Agent Bridge** — Invokes LLM/tools with skills; applies hooks at lifecycle boundaries (e.g. `before_plan`, `after_test`).
5. **Execution Runtime** — Runs subprocesses; enforces policy (cwd, env, allowed binaries, timeouts); streams stdout/stderr.
6. **Test & Quality** — Test runner adapters (npm test, pytest, etc.); maps failures back to requirements.
7. **Debug Loop** — Error classifier; suggests fixes; re-runs until green or human escalation.
8. **Log & Trace** — Unified log API: append-only run log; optional SQLite/Postgres index; optional export to external systems.

## Data Flow

```
Intake → Spec store → Plan → (Research) → Tasks → Code/Test edits → Run commands →
  → Capture logs → If fail → Debug → Retry → If pass → Verify → Update spec state
```

## Component Boundaries

- **Policy** is separate from **execution** so policies can be tested without running real commands.
- **Skills** are read-only packs loaded into context; **hooks** are executable callbacks registered by config.

## Suggested Build Order

1. Core orchestration + run log + manual command execution (no AI).
2. Spec + plan schema + file persistence.
3. Policy-gated auto terminal + audit trail.
4. Skills + hooks + TDD integration.
5. Research module + edge-case/test-case generators.
6. Log backends (DB + external).

## Integration Points

- **Git** — Branch-aware plans, commit hooks optional.
- **CI** — Optional export of run summaries as CI artifacts.
- **Editor** — Optional LSP or extension for in-IDE triggers (later phase).

---
*Research completed: 2026-04-09*
