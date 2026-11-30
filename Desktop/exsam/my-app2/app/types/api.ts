export type User = { id: string; email: string; display_name: string; avatar_url: string | null };
export type Role = "owner" | "admin" | "member" | "guest" | "viewer";
export type Priority = "none" | "low" | "medium" | "high" | "urgent";
export type StateGroup = "backlog" | "unstarted" | "started" | "completed" | "cancelled";

export type Workspace = { id: string; name: string; slug: string; owner_id: string };
export type Member = { user_id: string; role: Role; user: User };
export type Project = {
  id: string; name: string; identifier: string;
  description: string | null; lead_id: string | null; is_archived: boolean;
};
export type State = { id: string; name: string; color: string; group: StateGroup; order: number; is_default: boolean };
export type Label = { id: string; name: string; color: string };

export type Issue = {
  id: string; sequence_id: number; title: string; description: string | null;
  state_id: string; priority: Priority; parent_id: string | null; due_date: string | null;
  assignees: { user_id: string; user: User }[];
  labels: { label: Label }[];
};
export type IssuePage = { data: Issue[]; next_cursor: string | null; groups?: { key: string | null; issues: Issue[] }[] };

type Author = { id: string; display_name: string; avatar_url: string | null };
export type IssueComment = { id: string; body: string; created_at: string; deleted_at: string | null; author: Author };
export type Attachment = { id: string; file_name: string; file_size: number; download_url: string };

export type Progress = { total: number; completed: number; completion_percentage: number };
export type Cycle = { id: string; name: string; start_date: string | null; end_date: string | null; status: "upcoming" | "active" | "completed" };
export type CycleDetail = Cycle & { progress: Progress };

export type AppNotification = {
  id: string; type: "issue_assigned" | "comment_added" | "mentioned";
  issue_id: string | null; is_read: boolean; created_at: string; actor: Author | null;
};
export type NotificationPage = { data: AppNotification[]; unread_count: number; next_cursor: string | null };

export type InviteInfo = {
  id: string; email: string; role: Role; expires_at: string;
  workspace: { id: string; name: string; slug: string };
  invited_by: { id: string; display_name: string; email: string };
};