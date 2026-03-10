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
