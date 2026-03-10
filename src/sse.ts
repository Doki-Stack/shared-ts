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
