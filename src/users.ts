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
