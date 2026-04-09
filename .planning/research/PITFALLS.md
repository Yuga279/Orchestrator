# Pitfalls Research

**Domain:** AI SDLC orchestration  
**Researched:** 2026-04-09  
**Confidence:** MEDIUM

## Pitfall 1: Unbounded Auto-Execution

**Warning signs:** Commands run without audit; arbitrary `rm`/`curl`; secrets in env.  
**Prevention:** Allowlists, sandboxing, confirmation mode, full command audit in append-only log.  
**Phase:** Address in foundation phase (policy + execution runtime).

## Pitfall 2: Spec Drift

**Warning signs:** Code and spec disagree; plans reference stale REQ-IDs.  
**Prevention:** Spec versioning; diff on change; require explicit “spec updated” events.  
**Phase:** Spec layer + traceability (early).

## Pitfall 3: Log Sprawl Without Correlation

**Warning signs:** Cannot tie a log line to a plan step or requirement.  
**Prevention:** Run ID + step ID on every log event; structured JSON; correlation IDs.  
**Phase:** Log & trace component.

## Pitfall 4: Fake TDD

**Warning signs:** Tests written after code but labeled TDD; no coverage linkage.  
**Prevention:** Enforce test-first ordering in plan templates where mode=TDD; link tests to REQ-IDs.  
**Phase:** Test & quality integration.

## Pitfall 5: Research Hallucination as Fact

**Warning signs:** Market research stored without sources or confidence.  
**Prevention:** Require citations + confidence field; human review flag for high-stakes decisions.  
**Phase:** Research module.

## Pitfall 6: Hook Failure Cascades

**Warning signs:** One bad hook crashes entire run.  
**Prevention:** Isolate hooks; timeouts; failure policy (fail vs warn).  
**Phase:** Skills + hooks.

---
*Research completed: 2026-04-09*
