# shared-ts — High-Level Design

## Overview

`shared-ts` is a TypeScript types-only library. It defines the data structures that flow between the API server and the frontend applications. No backend logic, no runtime dependencies — just types.

## Architecture

```
shared-ts/
├── src/
│   ├── index.ts               # Re-exports all types
│   ├── task.ts                # Task, TaskStatus, TaskRequest
│   ├── plan.ts                # Plan, PlanDiff, ApprovalStatus
│   ├── user.ts                # User, Role, OrgMembership
│   ├── audit.ts               # AuditEntry, AuditAction
│   ├── api.ts                 # ApiResponse, ApiError, PaginatedResponse
│   └── mcp.ts                 # McpTool, McpToolResult
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

## Key Design Decisions

1. **Types only** — No runtime code, no HTTP clients, no business logic. This keeps the package tiny and free of transitive dependencies.
2. **Kept in sync with OpenAPI** — Types mirror the `openapi.yaml` spec from `api-server`. When the API changes, types are updated here.
3. **Zod optional** — Runtime validation schemas can be derived from these types using zod, but the base package is types-only.

## Consumers

| Service | How It Uses |
|---------|------------|
| `platform-ui` | Import types for API calls and component props |
| `ee-ui-extensions` | Import types for EE components |
