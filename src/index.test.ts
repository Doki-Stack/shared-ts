import { describe, it, expectTypeOf } from 'vitest';
import type {
  ErrorEnvelope,
  ErrorCode,
  ApiResponse,
  PaginatedResponse,
  User,
  UserRole,
  OrgMembership,
  Task,
  TaskStatus,
  TaskDetail,
  TaskCreate,
  Plan,
  PlanDiff,
  PlanStep,
  PlanStatus,
  PlanType,
  ResourceChange,
  Approval,
  ApprovalStatus,
  AuditLog,
  AuditLogEntry,
  AuditAction,
  ActorType,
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
  McpTool,
  McpToolResult,
  McpServer,
} from './index.js';

describe('@doki-stack/shared type exports', () => {
  describe('errors module', () => {
    it('ErrorEnvelope has required fields', () => {
      expectTypeOf<ErrorEnvelope>().toHaveProperty('error_code');
      expectTypeOf<ErrorEnvelope>().toHaveProperty('message');
      expectTypeOf<ErrorEnvelope>().toHaveProperty('retryable');
    });

    it('ErrorCode is a string union', () => {
      expectTypeOf<ErrorCode>().toBeString();
    });
  });

  describe('api module', () => {
    it('ApiResponse wraps data and error', () => {
      expectTypeOf<ApiResponse<string>>().toHaveProperty('data');
      expectTypeOf<ApiResponse<string>>().toHaveProperty('error');
    });

    it('PaginatedResponse extends ApiResponse', () => {
      expectTypeOf<PaginatedResponse<string>>().toHaveProperty('total');
      expectTypeOf<PaginatedResponse<string>>().toHaveProperty('page');
      expectTypeOf<PaginatedResponse<string>>().toHaveProperty('page_size');
      expectTypeOf<PaginatedResponse<string>>().toHaveProperty('data');
    });
  });

  describe('users module', () => {
    it('User has org_id for tenant scoping', () => {
      expectTypeOf<User>().toHaveProperty('id');
      expectTypeOf<User>().toHaveProperty('org_id');
      expectTypeOf<User>().toHaveProperty('email');
      expectTypeOf<User>().toHaveProperty('role');
    });

    it('UserRole is a string union', () => {
      expectTypeOf<UserRole>().toBeString();
    });

    it('OrgMembership has org context', () => {
      expectTypeOf<OrgMembership>().toHaveProperty('org_id');
      expectTypeOf<OrgMembership>().toHaveProperty('org_name');
      expectTypeOf<OrgMembership>().toHaveProperty('role');
    });
  });

  describe('tasks module', () => {
    it('Task has required fields', () => {
      expectTypeOf<Task>().toHaveProperty('id');
      expectTypeOf<Task>().toHaveProperty('org_id');
      expectTypeOf<Task>().toHaveProperty('status');
      expectTypeOf<Task>().toHaveProperty('request');
    });

    it('TaskStatus is a string union', () => {
      expectTypeOf<TaskStatus>().toBeString();
    });

    it('TaskDetail extends Task', () => {
      expectTypeOf<TaskDetail>().toHaveProperty('id');
      expectTypeOf<TaskDetail>().toHaveProperty('plan_id');
    });

    it('TaskCreate has org_id', () => {
      expectTypeOf<TaskCreate>().toHaveProperty('org_id');
      expectTypeOf<TaskCreate>().toHaveProperty('request');
    });
  });

  describe('plans module', () => {
    it('Plan has required fields', () => {
      expectTypeOf<Plan>().toHaveProperty('id');
      expectTypeOf<Plan>().toHaveProperty('org_id');
      expectTypeOf<Plan>().toHaveProperty('task_id');
      expectTypeOf<Plan>().toHaveProperty('plan_type');
      expectTypeOf<Plan>().toHaveProperty('status');
      expectTypeOf<Plan>().toHaveProperty('steps');
      expectTypeOf<Plan>().toHaveProperty('resource_changes');
    });

    it('PlanType is a string union', () => {
      expectTypeOf<PlanType>().toBeString();
    });

    it('PlanStatus is a string union', () => {
      expectTypeOf<PlanStatus>().toBeString();
    });

    it('ResourceChange has address and action', () => {
      expectTypeOf<ResourceChange>().toHaveProperty('address');
      expectTypeOf<ResourceChange>().toHaveProperty('action');
    });

    it('PlanStep has step_id and resource_changes', () => {
      expectTypeOf<PlanStep>().toHaveProperty('step_id');
      expectTypeOf<PlanStep>().toHaveProperty('resource_changes');
    });

    it('PlanDiff has resource_changes', () => {
      expectTypeOf<PlanDiff>().toHaveProperty('resource_changes');
    });
  });

  describe('approvals module', () => {
    it('Approval has required fields', () => {
      expectTypeOf<Approval>().toHaveProperty('id');
      expectTypeOf<Approval>().toHaveProperty('org_id');
      expectTypeOf<Approval>().toHaveProperty('plan_id');
      expectTypeOf<Approval>().toHaveProperty('approver_id');
      expectTypeOf<Approval>().toHaveProperty('status');
    });

    it('ApprovalStatus is a string union', () => {
      expectTypeOf<ApprovalStatus>().toBeString();
    });
  });

  describe('audit module', () => {
    it('AuditLogEntry has required fields', () => {
      expectTypeOf<AuditLogEntry>().toHaveProperty('id');
      expectTypeOf<AuditLogEntry>().toHaveProperty('org_id');
      expectTypeOf<AuditLogEntry>().toHaveProperty('actor_type');
      expectTypeOf<AuditLogEntry>().toHaveProperty('action');
      expectTypeOf<AuditLogEntry>().toHaveProperty('resource_type');
    });

    it('ActorType is a string union', () => {
      expectTypeOf<ActorType>().toBeString();
    });

    it('AuditLog has entries and pagination', () => {
      expectTypeOf<AuditLog>().toHaveProperty('entries');
      expectTypeOf<AuditLog>().toHaveProperty('total');
      expectTypeOf<AuditLog>().toHaveProperty('page');
    });
  });

  describe('sse module', () => {
    it('SSEEvent has type field', () => {
      expectTypeOf<SSEEvent>().toHaveProperty('type');
    });

    it('SSEEventType is a string union', () => {
      expectTypeOf<SSEEventType>().toBeString();
    });

    it('AgentMessageEvent has message and timestamp', () => {
      expectTypeOf<AgentMessageEvent>().toHaveProperty('message');
      expectTypeOf<AgentMessageEvent>().toHaveProperty('timestamp');
    });

    it('ParameterField has required fields', () => {
      expectTypeOf<ParameterField>().toHaveProperty('name');
      expectTypeOf<ParameterField>().toHaveProperty('type');
      expectTypeOf<ParameterField>().toHaveProperty('label');
      expectTypeOf<ParameterField>().toHaveProperty('required');
    });

    it('PlanCreatedEvent has plan_id and risk_level', () => {
      expectTypeOf<PlanCreatedEvent>().toHaveProperty('plan_id');
      expectTypeOf<PlanCreatedEvent>().toHaveProperty('risk_level');
      expectTypeOf<PlanCreatedEvent>().toHaveProperty('steps');
    });

    it('StepUpdateEvent has step and status', () => {
      expectTypeOf<StepUpdateEvent>().toHaveProperty('step');
      expectTypeOf<StepUpdateEvent>().toHaveProperty('status');
    });

    it('ApprovalRequiredEvent has plan_id and expires_at', () => {
      expectTypeOf<ApprovalRequiredEvent>().toHaveProperty('plan_id');
      expectTypeOf<ApprovalRequiredEvent>().toHaveProperty('expires_at');
      expectTypeOf<ApprovalRequiredEvent>().toHaveProperty('changes');
    });

    it('EscalationRequiredEvent has task_id and reason', () => {
      expectTypeOf<EscalationRequiredEvent>().toHaveProperty('task_id');
      expectTypeOf<EscalationRequiredEvent>().toHaveProperty('reason');
    });

    it('RollbackApprovalRequiredEvent has plan_id and task_id', () => {
      expectTypeOf<RollbackApprovalRequiredEvent>().toHaveProperty('plan_id');
      expectTypeOf<RollbackApprovalRequiredEvent>().toHaveProperty('task_id');
    });

    it('DoneEvent has task_id and final_status', () => {
      expectTypeOf<DoneEvent>().toHaveProperty('task_id');
      expectTypeOf<DoneEvent>().toHaveProperty('final_status');
    });

    it('RiskLevel is a string union', () => {
      expectTypeOf<RiskLevel>().toBeString();
    });
  });

  describe('mcp module', () => {
    it('McpTool has name and description', () => {
      expectTypeOf<McpTool>().toHaveProperty('name');
      expectTypeOf<McpTool>().toHaveProperty('description');
    });

    it('McpToolResult has tool and success', () => {
      expectTypeOf<McpToolResult>().toHaveProperty('tool');
      expectTypeOf<McpToolResult>().toHaveProperty('success');
    });

    it('McpServer has id, name, and tools', () => {
      expectTypeOf<McpServer>().toHaveProperty('id');
      expectTypeOf<McpServer>().toHaveProperty('name');
      expectTypeOf<McpServer>().toHaveProperty('tools');
    });
  });
});
