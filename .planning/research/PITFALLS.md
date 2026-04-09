# Pitfalls Research

**Domain:** AI SDLC orchestration  
**Researched:** 2026-04-09  
**Updated:** 2026-04-09 (traceability + mitigation mapping)

**Confidence:** MEDIUM

## Index

| # | Pitfall | Primary phase | Key requirements | Mitigation summary |
|---|---------|----------------|------------------|-------------------|
| 1 | Unbounded auto-execution | 1 — Foundation & safe execution | EXEC-01, EXEC-02 | Policy, argv/shell rules, audit incl. blocks |
| 2 | Spec drift | 2 — Spec & traceability | SPEC-02, SPEC-03 | Versioning, diffs, impact markers |
| 3 | Log sprawl without correlation | 1 (IDs) + 6 (unified query) | EXEC-02, OBS-01 | run_id, step_id, structured events |
| 4 | Fake TDD | 5 — TDD & debug loop | QUAL-03, QUAL-02 | Enforce test-first rules, REQ ↔ test links |
| 5 | Research hallucination as fact | 4 — Research & quality | RSCH-01, RSCH-02 | Citations, confidence, review flag |
| 6 | Hook failure cascades | 6 — Observability & extensions | EXT-02 | Isolate, timeout, fail vs warn policy |

---

## Pitfall 1: Unbounded auto-execution

**Warning signs:** Commands run without audit; arbitrary `rm` / `curl`; secrets in env or logs.

**Prevention:** Allowlists; avoid implicit shell; sandbox or confirm where needed; **append-only** command audit (including **blocked** attempts).

**Mapped requirements:** EXEC-01, EXEC-02

**Phase:** Foundation (policy + execution runtime). See **Phase 1** context: `.planning/phases/01-foundation-safe-execution/01-CONTEXT.md`.

---

## Pitfall 2: Spec drift

**Warning signs:** Code and spec disagree; plans reference stale REQ-IDs.

**Prevention:** Spec versioning; diff on change; explicit “spec updated” events and impact hints.

**Mapped requirements:** SPEC-02, SPEC-03

**Phase:** Spec layer + traceability (Phase 2).

---

## Pitfall 3: Log sprawl without correlation

**Warning signs:** Cannot tie a log line to a plan step or requirement.

**Prevention:** **run_id** + **step_id** (and optional **correlation_id**) on every log and audit event; structured JSON; unified query in Phase 6.

**Mapped requirements:** EXEC-02 (audit), OBS-01 (query)

**Phase:** Emit consistent IDs in Phase 1; full unified query in Phase 6.

---

## Pitfall 4: Fake TDD

**Warning signs:** Tests written after code but labeled TDD; no coverage linkage.

**Prevention:** Enforce test-first ordering in plan templates where mode=TDD; link tests to REQ-IDs.

**Mapped requirements:** QUAL-03, QUAL-02

**Phase:** Test & quality integration (Phase 5; groundwork in Phase 4).

---

## Pitfall 5: Research hallucination as fact

**Warning signs:** Market research stored without sources or confidence.

**Prevention:** Require citations + confidence field; human review flag for high-stakes decisions.

**Mapped requirements:** RSCH-01, RSCH-02

**Phase:** Research module (Phase 4).

---

## Pitfall 6: Hook failure cascades

**Warning signs:** One bad hook crashes entire run.

**Prevention:** Isolate hooks; timeouts; failure policy (fail vs warn).

**Mapped requirements:** EXT-02

**Phase:** Skills + hooks (Phase 6).

---

*Research completed: 2026-04-09*
