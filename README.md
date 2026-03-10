# shared-ts

Shared TypeScript types for the Doki Stack platform. Provides API response interfaces used by the Platform UI and EE UI extensions.

## Purpose

This library contains TypeScript interfaces and types that define the API contract between the frontend applications and the backend services. It ensures type safety in the UI layer without coupling to any backend implementation.

## Technology Stack

| Component | Technology |
|-----------|-----------|
| Language | TypeScript 5+ |
| Package Manager | pnpm |
| Build | tsup |
| Validation | zod (optional runtime validation) |

## What's Included

- **Task Types** — Task, TaskStatus, TaskRequest, TaskResponse
- **Plan Types** — Plan, PlanDiff, PlanStatus, ApprovalStatus
- **User Types** — User, Role, OrgMembership
- **Audit Types** — AuditEntry, AuditAction
- **API Envelope** — ApiResponse, ApiError, PaginatedResponse
- **MCP Types** — McpTool, McpToolResult

## Package

```bash
pnpm add @doki-stack/shared
```

## Implementation Phase

**Phase 0** — Foundation. Built early so the Platform UI has typed API contracts from day one.

## License

Apache License 2.0 — see [LICENSE](LICENSE)
