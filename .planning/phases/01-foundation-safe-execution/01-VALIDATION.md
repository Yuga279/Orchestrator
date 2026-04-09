---
phase: "01"
slug: foundation-safe-execution
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-09
---

# Phase 01 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest (TypeScript) |
| **Config file** | `vitest.config.ts` (created in plan 01-01) |
| **Quick run command** | `npx vitest run src/policy` |
| **Full suite command** | `npx vitest run` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx vitest run` scoped to touched package paths when possible
- **After every plan wave:** Full suite `npx vitest run`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 120 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-01-T1 | 01-01 | 1 | EXEC-01 | unit | `npx vitest run src/policy` | pending W0 | pending |
| 01-02-T1 | 01-02 | 1 | EXEC-02, EXEC-03 | integration | `npx vitest run src/runner` | pending W0 | pending |

*Status: pending until execute-phase completes*

---

## Wave 0 Requirements

- [ ] `vitest.config.ts` — root config
- [ ] `src/policy/policy.test.ts` — stubs or todo tests for allowlist
- [ ] `package.json` scripts: `"test": "vitest run"`

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Real shell edge cases on developer OS | EXEC-01 | CI matrix may not cover all | Run orchestrator CLI against sample policy on Windows + Linux |

*If none for v1: focus on automated policy + audit tests.*

---

## Validation Sign-Off

- [ ] All tasks have automated verify or Wave 0 dependencies
- [ ] Sampling continuity maintained
- [ ] No watch-mode flags in CI verify
- [ ] `nyquist_compliant: true` set in frontmatter after execute-phase

**Approval:** pending

---

*Phase: 01-foundation-safe-execution*
