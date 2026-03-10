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
