import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "@/lib/api";
import type { InviteInfo } from "@/types/api";

export const inviteSchema = z.object({
  email: z.string().email("Email нодуруст"),
  role: z.enum(["admin", "member", "guest"]),
});
export type InviteForm = z.infer<typeof inviteSchema>;

export function useSendInvite(slug: string) {
  return useMutation({
    mutationFn: (body: InviteForm) =>
      api.post<{ token: string }>(`/workspaces/${slug}/members/invite`, body).then((r) => r.data),
  });
}

export const useInviteInfo = (token: string) =>
  useQuery({
    queryKey: ["invite", token],
    queryFn: () => api.get<InviteInfo>(`/invites/${token}`).then((r) => r.data),
    retry: false,
  });

export function useAcceptInvite(token: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => api.post(`/invites/${token}/accept`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workspaces"] }),
  });
}