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
