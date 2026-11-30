
export const queryKeys = {
  me: ["me"] as const,

  issues: {
    list: (pid: string, filters: unknown) =>
      ["issues", pid, filters] as const,
    board: (pid: string) =>
      ["issues", pid, "board"] as const,
    detail: (id: string) => ["issue", id] as const,
    comments: (id: string) => ["comments", id] as const,
    activity: (id: string) => ["activity", id] as const,
    attachments: (id: string) => ["attachments", id] as const,
  },

  workspaces: ["workspaces"] as const,
  members: (slug: string) => ["members", slug] as const,
  projects: (slug: string) => ["projects", slug] as const,
  projectMembers: (pid: string) => ["project-members", pid] as const,
  states: (pid: string) => ["states", pid] as const,
  labels: (pid: string) => ["labels", pid] as const,
  cycles: (pid: string) => ["cycles", pid] as const,
  cycle: (cid: string) => ["cycle", cid] as const,
  modules: (pid: string) => ["modules", pid] as const,
  module: (mid: string) => ["module", mid] as const,
  notifications: (slug: string) =>
    ["notifications", slug] as const,
  invite: (token: string) => ["invite", token] as const,
};
