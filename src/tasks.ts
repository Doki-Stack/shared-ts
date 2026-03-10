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
