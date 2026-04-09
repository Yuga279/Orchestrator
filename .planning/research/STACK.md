# Stack Research

**Domain:** AI-assisted SDLC orchestration / agent platforms  
**Researched:** 2026-04-09  
**Confidence:** MEDIUM (patterns established; exact versions should be pinned at implementation time)

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| TypeScript | 5.x | Primary implementation language | Strong typing for plans, hooks, and policy; large ecosystem for CLI and tooling |
| Node.js | 22 LTS or 20 LTS | Runtime for orchestrator, subprocess execution | Mature `child_process`, streams, and cross-platform path handling |
| SQLite | 3.x (via better-sqlite3 or similar) | Local persistence for runs, specs, logs metadata | Zero-ops embedded DB for offline-first log index and run history |
| PostgreSQL | 16+ | Optional central store for teams | When multi-user or remote log aggregation is required |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zod or similar | latest stable | Spec validation | Validate SRS JSON/YAML and plan schemas |
| Vitest or Jest | latest stable | Unit and integration tests | TDD for core engine |
| Pino or Winston | latest stable | Structured logging | JSON logs to file or forwarders |
| simple-git or isomorphic-git | latest stable | Git operations | Repo-aware hooks and branch policies |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| ESLint + Prettier | TS quality | Enforce consistent agent-edited code style |
| OpenAPI / JSON Schema | External API contracts | If exposing HTTP control plane |

## Installation

```bash
# Core (illustrative — pin at lockfile time)
npm install typescript zod
npm install -D vitest eslint prettier
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| TypeScript + Node | Python + FastAPI | Team is Python-first; heavy ML in-process |
| SQLite local | Cloud-only DB | Strict org policy forbids local persistence |
| Monorepo orchestrator | Thin CLI over MCP | Minimal footprint; defer heavy UI |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Ad-hoc shell string concat | Injection and footguns | Parameterized command runner + allowlist |
| Single global mutable state | Untestable runs | Explicit run context + immutable event log |

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| Node 20+ | TypeScript 5.x | Align Node LTS with engine field in package.json |

## Confidence Levels

| Recommendation | Confidence | Notes |
|----------------|------------|-------|
| TS + Node for orchestrator core | HIGH | Industry default for agent CLIs |
| Postgres for teams | MEDIUM | Depends on deployment model |
| SQLite for single-user dev | HIGH | Simplest path to “logs in DB” |

---
*Research completed: 2026-04-09*
