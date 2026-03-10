# shared-ts Implementation Plan — Type Definitions

This document contains the **complete** type definitions for all modules. These are the authoritative contracts.

---

## errors.ts

```typescript
export interface ErrorEnvelope {
  error_code: string;
  message: string;
  trace_id?: string;
  org_id?: string;
  retryable: boolean;
}

export type ErrorCode =
  | 'POLICY_UNAVAILABLE'
  | 'POLICY_VIOLATION'
  | 'POLICY_INGEST_INVALID'
  | 'SCANNER_FAILED'
  | 'SCANNER_TIMEOUT'
  | 'EXECUTION_FAILED'
  | 'EXECUTION_TIMEOUT'
  | 'EXECUTION_DENIED'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'TOKEN_EXPIRED'
  | 'AGENT_FAILED'
  | 'AGENT_TIMEOUT'
  | 'INTERNAL_ERROR'
  | 'NOT_FOUND'
  | 'BAD_REQUEST'
  | 'RATE_LIMITED'
  | 'CONFLICT'
  | 'LICENSE_REQUIRED'
  | 'LICENSE_EXPIRED'
  | 'QUOTA_EXCEEDED'
  | 'CROSS_ORG_DENIED'
  | 'TASK_NOT_FOUND'
  | 'TASK_ALREADY_APPROVED'
  | 'PLAN_NOT_FOUND';
```

---

## api.ts

```typescript
import type { ErrorEnvelope } from './errors.js';

export interface ApiResponse<T> {
  data?: T;
  error?: ErrorEnvelope;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  page_size: number;
}
```

---

## users.ts

```typescript
export type UserRole = 'admin' | 'operator' | 'viewer' | 'approver' | 'platform_owner';

export interface User {
  id: string;
  org_id: string;
  email: string;
  name: string;
  role: UserRole;
  created_at: string;
  updated_at?: string;
}

export interface OrgMembership {
  org_id: string;
  org_name: string;
  role: UserRole;
}
```

---

## tasks.ts

```typescript
export type TaskStatus =
  | 'pending'
  | 'running'
  | 'completed'
  | 'failed'
  | 'cancelled';

export interface TaskCreate {
  org_id: string;
  request: string;
  requester_id?: string;
}

export interface Task {
  id: string;
  org_id: string;
  status: TaskStatus;
  request: string;
  requester_id?: string;
  created_at: string;
  updated_at: string;
}

export interface TaskDetail extends Task {
  plan_id?: string;
  error?: string;
  retry_count?: number;
}
```

---

## plans.ts

```typescript
export type PlanType = 'terraform' | 'ansible';

export type PlanStatus =
  | 'draft'
  | 'pending_approval'
  | 'approved'
  | 'rejected'
  | 'expired'
  | 'applied'
  | 'failed';

export interface ResourceChange {
  address: string;
  action: 'create' | 'update' | 'delete' | 'read';
  change_summary?: string;
}

export interface PlanStep {
  step_id: string;
  description: string;
  resource_changes: ResourceChange[];
}

export interface PlanDiff {
  raw?: string;
  resource_changes: ResourceChange[];
}

export interface Plan {
  id: string;
  org_id: string;
  task_id: string;
  plan_type: PlanType;
  status: PlanStatus;
  steps: PlanStep[];
  diff?: PlanDiff;
  resource_changes: ResourceChange[];
  artifact_path?: string;
  expires_at?: string;
  created_at: string;
  updated_at: string;
}
```

---

## approvals.ts

```typescript
export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'expired';

export interface Approval {
  id: string;
  org_id: string;
  plan_id: string;
  approver_id: string;
  status: ApprovalStatus;
  comment?: string;
  decided_at?: string;
  created_at: string;
}
```

---

## audit.ts

```typescript
export type ActorType = 'user' | 'agent' | 'system';

export type AuditAction =
  | 'task.created'
  | 'task.updated'
  | 'task.completed'
  | 'task.failed'
  | 'plan.generated'
  | 'plan.approved'
  | 'plan.rejected'
  | 'plan.expired'
  | 'approval.approved'
  | 'approval.rejected'
  | string;

export interface AuditLogEntry {
  id: string;
  org_id: string;
  user_id?: string;
  actor_type: ActorType;
  action: AuditAction;
  resource_type: string;
  resource_id?: string;
  details: Record<string, unknown>;
  ip_address?: string;
  created_at: string;
}

export interface AuditLog {
  entries: AuditLogEntry[];
  total: number;
  page: number;
  page_size: number;
}
```

---

## sse.ts

```typescript
import type { PlanStep, ResourceChange } from './plans.js';
import type { TaskStatus } from './tasks.js';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export type SSEEventType =
  | 'agent_message'
  | 'parameter_request'
  | 'plan_created'
  | 'step_update'
  | 'approval_required'
  | 'escalation_required'
  | 'rollback_approval_required'
  | 'done';

export interface SSEEvent {
  type: SSEEventType;
}

export interface AgentMessageEvent extends SSEEvent {
  type: 'agent_message';
  message: string;
  timestamp: string;
}

export interface ParameterField {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'select';
  label: string;
  required: boolean;
  default?: string;
  options?: string[];
}

export interface ParameterRequestEvent extends SSEEvent {
  type: 'parameter_request';
  fields: ParameterField[];
}

export interface PlanCreatedEvent extends SSEEvent {
  type: 'plan_created';
  plan_id: string;
  steps: PlanStep[];
  resource_changes: ResourceChange[];
  risk_level: RiskLevel;
}

export interface StepUpdateEvent extends SSEEvent {
  type: 'step_update';
  step: string;
  status: 'running' | 'completed' | 'failed';
  output?: string;
}

export interface ApprovalRequiredEvent extends SSEEvent {
  type: 'approval_required';
  plan_id: string;
  risk_level: RiskLevel;
  changes: ResourceChange[];
  expires_at: string;
}

export interface EscalationRequiredEvent extends SSEEvent {
  type: 'escalation_required';
  task_id: string;
  reason: string;
  retry_count: number;
}

export interface RollbackApprovalRequiredEvent extends SSEEvent {
  type: 'rollback_approval_required';
  plan_id: string;
  task_id: string;
  risk_level: RiskLevel;
  changes: ResourceChange[];
}

export interface DoneEvent extends SSEEvent {
  type: 'done';
  task_id: string;
  final_status: TaskStatus;
  summary?: string;
}
```

---

## mcp.ts

```typescript
export interface McpTool {
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
}

export interface McpToolResult {
  tool: string;
  success: boolean;
  output?: string;
  error?: string;
}

export interface McpServer {
  id: string;
  name: string;
  tools: McpTool[];
}
```

---

## index.ts — Re-exports

```typescript
// errors
export type { ErrorEnvelope, ErrorCode } from './errors.js';

// api
export type { ApiResponse, PaginatedResponse } from './api.js';

// users
export type { User, UserRole, OrgMembership } from './users.js';

// tasks
export type { Task, TaskStatus, TaskDetail, TaskCreate } from './tasks.js';

// plans
export type {
  Plan,
  PlanDiff,
  PlanStep,
  PlanStatus,
  PlanType,
  ResourceChange,
} from './plans.js';

// approvals
export type { Approval, ApprovalStatus } from './approvals.js';

// audit
export type {
  AuditLog,
  AuditLogEntry,
  AuditAction,
  ActorType,
} from './audit.js';

// sse
export type {
  SSEEvent,
  SSEEventType,
  AgentMessageEvent,
  ParameterRequestEvent,
  ParameterField,
  PlanCreatedEvent,
  StepUpdateEvent,
  ApprovalRequiredEvent,
  EscalationRequiredEvent,
  RollbackApprovalRequiredEvent,
  DoneEvent,
  RiskLevel,
} from './sse.js';

// mcp
export type { McpTool, McpToolResult, McpServer } from './mcp.js';
```

---

## Cross-Module Dependencies

```
errors (base)
  └── api
users (standalone)
tasks (standalone)
plans (standalone)
  └── sse (imports PlanStep, ResourceChange)
tasks
  └── sse (imports TaskStatus)
approvals (standalone)
audit (standalone)
mcp (standalone)
```

**Note:** `sse.ts` imports from `plans.ts` and `tasks.ts`. Ensure `plans` and `tasks` are defined before `sse` in the implementation order.
