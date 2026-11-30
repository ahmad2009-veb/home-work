import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { api } from "@/lib/api";
import type { Workspace } from "@/types/api";

export const workspaceSchema = z.object({
  name: z.string().min(1, "Ном лозим"),
  slug: z.string().min(2, "Камаш 2 аломат").regex(/^[a-z0-9-]+$/, "Танҳо a-z, 0-9 ва -"),
});
export type WorkspaceForm = z.infer<typeof workspaceSchema>;

export const useWorkspaces = () =>
  useQuery({ queryKey: ["workspaces"], queryFn: () => api.get<Workspace[]>("/workspaces/").then((r) => r.data) });

export function useCreateWorkspace() {
  const qc = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: WorkspaceForm) => api.post<Workspace>("/workspaces/", body).then((r) => r.data),
    onSuccess: (ws) => {
      qc.invalidateQueries({ queryKey: ["workspaces"] });
      router.push(`/${ws.slug}/projects`);
    },
  });
}

export function useUpdateWorkspace(slug: string) {
  const qc = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: Partial<WorkspaceForm>) =>
      api.patch<Workspace>(`/workspaces/${slug}`, body).then((r) => r.data),
    onSuccess: (ws) => {
      qc.invalidateQueries({ queryKey: ["workspaces"] });
      router.replace(`/${ws.slug}/settings`);
    },
  });
}

export function useLeaveOrDelete(slug: string, action: "leave" | "delete") {
  const qc = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: () =>
      action === "leave" ? api.post(`/workspaces/${slug}/leave`) : api.delete(`/workspaces/${slug}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workspaces"] });
      router.replace("/workspaces");
    },
  });
}