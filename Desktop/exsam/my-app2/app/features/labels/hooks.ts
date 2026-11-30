import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "@/lib/api";
import type { Label } from "@/types/api";

export const labelSchema = z.object({
  name: z.string().min(1, "Ном лозим"),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Ранг: #RRGGBB"),
});
export type LabelForm = z.infer<typeof labelSchema>;

const labelsUrl = (slug: string, pid: string) => `/workspaces/${slug}/projects/${pid}/labels/`;

export const useLabels = (slug: string, pid: string) =>
  useQuery({ queryKey: ["labels", pid], queryFn: () => api.get<Label[]>(labelsUrl(slug, pid)).then((r) => r.data) });

export function useSaveLabel(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }: LabelForm & { id?: string }) =>
      id ? api.patch(labelsUrl(slug, pid) + id, body) : api.post(labelsUrl(slug, pid), body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["labels", pid] }),
  });
}

export function useDeleteLabel(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(labelsUrl(slug, pid) + id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["labels", pid] });
      qc.invalidateQueries({ queryKey: ["issues", pid] });
    },
  });
}