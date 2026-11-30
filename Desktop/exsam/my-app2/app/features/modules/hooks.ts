import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "@/lib/api";
import { toIso } from "@/lib/utils";
import { MODULE_STATUSES, moduleSchema } from "@/features/cycles/schema";
import type { IssuePage, Progress } from "@/types/api";

export type ModuleStatus = (typeof MODULE_STATUSES)[number];
export type ModuleForm = z.infer<typeof moduleSchema>;
export type Module = {
  id: string;
  name: string;
  description: string | null;
  status: ModuleStatus;
  lead_id: string | null;
  start_date: string | null;
  target_date: string | null;
};
export type ModuleDetail = Module & { progress: Progress };

const modulesUrl = (slug: string, pid: string) => `/workspaces/${slug}/projects/${pid}/modules/`;
const issuesUrl = (slug: string, pid: string) => `/workspaces/${slug}/projects/${pid}/issues/`;

export const useModules = (slug: string, pid: string) =>
  useQuery({
    queryKey: ["modules", pid],
    queryFn: () => api.get<Module[]>(modulesUrl(slug, pid)).then((r) => r.data),
  });

export const useModule = (slug: string, pid: string, mid: string) =>
  useQuery({
    queryKey: ["module", mid],
    queryFn: () => api.get<ModuleDetail>(modulesUrl(slug, pid) + mid).then((r) => r.data),
  });

export function useCreateModule(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: ModuleForm) =>
      api.post(modulesUrl(slug, pid), {
        ...v,
        start_date: toIso(v.start_date),
        target_date: toIso(v.target_date),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["modules", pid] }),
  });
}

export const useModuleIssueList = (slug: string, pid: string, mid: string) =>
  useQuery({
    queryKey: ["issues", pid, { module: mid }],
    queryFn: () => api.get<IssuePage>(issuesUrl(slug, pid), { params: { module: mid } }).then((r) => r.data.data),
  });

export function useModuleIssues(slug: string, pid: string, mid: string) {
  const qc = useQueryClient();
  const url = `${modulesUrl(slug, pid)}${mid}/issues`;
  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["module", mid] });
    qc.invalidateQueries({ queryKey: ["issues", pid] });
  };
  const add = useMutation({ mutationFn: (issue_ids: string[]) => api.post(url, { issue_ids }), onSuccess: refresh });
  const remove = useMutation({ mutationFn: (issueId: string) => api.delete(`${url}/${issueId}`), onSuccess: refresh });
  return { add, remove };
}
