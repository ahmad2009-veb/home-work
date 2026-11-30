import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "@/lib/api";
import type { State } from "@/types/api";

export const STATE_GROUPS = ["backlog", "unstarted", "started", "completed", "cancelled"] as const;

export const stateSchema = z.object({
  name: z.string().min(1, "Ном лозим"),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Ранг: #RRGGBB"),
  group: z.enum(STATE_GROUPS),
});
export type StateForm = z.infer<typeof stateSchema>;

const statesUrl = (slug: string, pid: string) => `/workspaces/${slug}/projects/${pid}/states/`;

export const useStates = (slug: string, pid: string) =>
  useQuery({ queryKey: ["states", pid], queryFn: () => api.get<State[]>(statesUrl(slug, pid)).then((r) => r.data) });

export function useSaveState(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }: StateForm & { id?: string }) =>
      id ? api.patch(statesUrl(slug, pid) + id, body) : api.post(statesUrl(slug, pid), body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["states", pid] }),
  });
}

export function useDeleteState(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, transferTo }: { id: string; transferTo: string }) =>
      api.delete(statesUrl(slug, pid) + id, { data: { transfer_to_state_id: transferTo } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["states", pid] });
      qc.invalidateQueries({ queryKey: ["issues", pid] });
    },
  });
}