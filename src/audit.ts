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
