import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuth } from "@/store/auth";
import type { Member, Role } from "@/types/api";

const wsUrl = (slug: string) => `/workspaces/${slug}/members`;
const pjUrl = (slug: string, pid: string) => `/workspaces/${slug}/projects/${pid}/members`;

export const useMembers = (slug: string) =>
  useQuery({ queryKey: ["members", slug], queryFn: () => api.get<Member[]>(wsUrl(slug)).then((r) => r.data) });

export function useMyRole(slug: string) {
  const me = useAuth((s) => s.user);
  const { data: members = [] } = useMembers(slug);
  for (const m of members) {
    if (m.user_id === me?.id) return m.role;
  }
  return null;
}

export function useChangeRole(slug: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: Role }) =>
      api.patch(`${wsUrl(slug)}/${userId}`, { role }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["members", slug] }),
  });
}

export function useRemoveMember(slug: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => api.delete(`${wsUrl(slug)}/${userId}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["members", slug] }),
  });
}

export const useProjectMembers = (slug: string, pid: string) =>
  useQuery({ queryKey: ["project-members", pid], queryFn: () => api.get<Member[]>(pjUrl(slug, pid)).then((r) => r.data) });

export function useAddProjectMember(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: { user_id: string; role: "admin" | "member" | "viewer" }) => api.post(pjUrl(slug, pid), body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project-members", pid] }),
  });
}