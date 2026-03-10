# shared-ts Implementation Plan — Overview

## 1. Package Identity

| Attribute | Value |
|-----------|-------|
| **Package name** | `@doki-stack/shared` |
| **Language** | TypeScript 5+ |
| **Package manager** | pnpm |
| **Build tool** | tsup |
| **License** | Apache 2.0 |
| **Phase** | Phase 0 (foundation) |

## 2. Purpose

`shared-ts` is a **types-only** library for the Doki Stack platform. It provides TypeScript interfaces, types, and enums that mirror API contracts from backend services (api-server, MCP servers). Frontend applications import these types for type safety when calling APIs and rendering data.

**CRITICAL: shared-ts is TYPES ONLY.**

- Pure TypeScript interfaces, types, and string union types
- No runtime code, no utility functions, no middleware
- No runtime dependencies (only devDependencies)
- Optional: lightweight zod schemas for runtime validation

## 3. Directory Structure

```
shared-ts/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── .github/workflows/ci.yml
├── src/
│   ├── index.ts
│   ├── tasks.ts
│   ├── plans.ts
│   ├── approvals.ts
│   ├── audit.ts
│   ├── errors.ts
│   ├── api.ts
│   ├── sse.ts
│   ├── mcp.ts
│   └── users.ts
└── docs/
    ├── design.md
    └── implementation-plan/
        ├── 00-overview.md
        ├── 01-project-setup.md
        ├── 02-type-definitions.md
        └── 03-testing-and-ci.md
```

## 4. Type Module Summary

| Module | Exports | Purpose |
|--------|---------|---------|
| `errors.ts` | `ErrorEnvelope`, `ErrorCode` | Standard error response structure |
| `api.ts` | `ApiResponse<T>`, `PaginatedResponse<T>` | API response wrappers |
| `users.ts` | `User`, `UserRole`, `OrgMembership` | User and org context |
| `tasks.ts` | `Task`, `TaskStatus`, `TaskDetail`, `TaskCreate` | Task lifecycle |
| `plans.ts` | `Plan`, `PlanDiff`, `ResourceChange`, `PlanStep`, `PlanStatus`, `PlanType` | Execution plans |
| `approvals.ts` | `Approval`, `ApprovalStatus` | HITL approval records |
| `audit.ts` | `AuditLog`, `AuditLogEntry`, `AuditAction`, `ActorType` | Audit trail |
| `sse.ts` | `SSEEvent`, `SSEEventType`, `AgentMessageEvent`, `ParameterRequestEvent`, `ParameterField`, `PlanCreatedEvent`, `StepUpdateEvent`, `ApprovalRequiredEvent`, `EscalationRequiredEvent`, `RollbackApprovalRequiredEvent`, `DoneEvent`, `RiskLevel` | SSE event types (ADR-007) |
| `mcp.ts` | `McpTool`, `McpToolResult`, `McpServer` | MCP tool definitions for management UI |

## 5. Consumer Matrix

| Consumer | Phase | Usage |
|----------|-------|-------|
| `platform-ui` | CE Phase 1 | API types, SSE event types, task/plan/approval types |
| `ee-ui-extensions` | EE Phase 3-4 | EE UI components, extended types |

## 6. Phase Mapping

```
Phase 0 (Foundation) → shared-ts types-only library
Phase 1 (MCP + UI)   → platform-ui consumes @doki-stack/shared
Phase 2 (Agents + HITL) → Full task/plan/approval flow in UI
Phase 3-4 (EE)       → ee-ui-extensions consumes shared types
```

## 7. Implementation Order

Dependency order (types that depend on others come later):

1. **errors** — Base error envelope
2. **api** — Depends on `ErrorEnvelope`
3. **users** — No dependencies
4. **tasks** — Depends on `TaskStatus`
5. **plans** — Depends on `PlanStep`, `ResourceChange`, `PlanDiff`
6. **approvals** — Depends on `ApprovalStatus`
7. **audit** — Depends on `AuditAction`, `ActorType`
8. **sse** — Depends on `PlanStep`, `ResourceChange`, `TaskStatus`, `RiskLevel`
9. **mcp** — No dependencies

## 8. Effort Estimate

| Activity | Estimate |
|----------|----------|
| Project setup (package.json, tsconfig, tsup) | 0.5 day |
| Type definitions (all 9 modules) | 1 day |
| Testing and CI | 0.5 day |
| **Total** | **1–2 days** |

## 9. Design Principles

| Principle | Rule |
|-----------|------|
| **Types only** | No runtime code, no utility functions, no middleware |
| **String unions** | Use `type X = 'a' \| 'b'` instead of TypeScript enums (better tree-shaking) |
| **IDs** | All IDs as `string` (UUID format) |
| **Timestamps** | All timestamps as `string` (ISO 8601) |
| **Tenant scope** | `org_id: string` on all tenant-scoped types |
| **API alignment** | Types match API contracts from api-server (Go) and MCP servers exactly |
| **No Doki Stack deps** | shared-ts has NO dependency on other Doki Stack repos |

## 10. ADR Context

| ADR | Relevance |
|-----|------------|
| ADR-001 | Monorepo — shared-ts lives in `packages/shared` |
| ADR-007 | SSE primary for real-time — `sse.ts` defines event types |
| ADR-008 | Drizzle in packages/db — NOT in shared-ts |
| ADR-010 | TS/Python boundary at HTTP — shared types via API contracts |
