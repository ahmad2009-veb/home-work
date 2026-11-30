import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { api } from "@/lib/api";
import type { Project } from "@/types/api";

export const projectSchema = z.object({
  name: z.string().min(1, "Ном лозим"),
  identifier: z.string().toUpperCase().regex(/^[A-Z0-9]{1,10}$/, "Ҳарф ва рақам, то 10"),
  description: z.string().max(500).optional(),
});
export type ProjectForm = z.infer<typeof projectSchema>;

const projectsUrl = (slug: string) => `/workspaces/${slug}/projects/`;

export const useProjects = (slug: string) =>
  useQuery({ queryKey: ["projects", slug], queryFn: () => api.get<Project[]>(projectsUrl(slug)).then((r) => r.data) });

export function useCreateProject(slug: string) {
  const qc = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: ProjectForm) => api.post<Project>(projectsUrl(slug), body).then((r) => r.data),
    onSuccess: (p) => {
      qc.invalidateQueries({ queryKey: ["projects", slug] });
      router.push(`/${slug}/projects/${p.id}/board`);
    },
  });
}

export function useUpdateProject(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<Project>) => api.patch(projectsUrl(slug) + pid, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects", slug] }),
  });
}

export function useDeleteProject(slug: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (pid: string) => api.delete(projectsUrl(slug) + pid),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects", slug] }),
  });
}