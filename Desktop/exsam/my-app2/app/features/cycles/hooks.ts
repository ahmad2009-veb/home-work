import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toIso } from "@/lib/utils";
const issuesUrl = (slug: string, pid: string) => `/workspaces/${slug}/projects/${pid}/issues/`;
import type { Cycle, CycleDetail, IssuePage } from "@/types/api";
import type { CycleForm } from "./schema";

const cyclesUrl = (slug: string, pid: string) => `/workspaces/${slug}/projects/${pid}/cycles/`;

export const useCycles = (slug: string, pid: string) =>
  useQuery({ queryKey: ["cycles", pid], queryFn: () => api.get<Cycle[]>(cyclesUrl(slug, pid)).then((r) => r.data) });

export const useCycle = (slug: string, pid: string, cid: string) =>
  useQuery({ queryKey: ["cycle", cid], queryFn: () => api.get<CycleDetail>(cyclesUrl(slug, pid) + cid).then((r) => r.data) });

export function useCreateCycle(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: CycleForm) =>
      api.post(cyclesUrl(slug, pid), { ...v, start_date: toIso(v.start_date), end_date: toIso(v.end_date) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cycles", pid] }),
  });
}

export const useCycleIssueList = (slug: string, pid: string, cid: string) =>
  useQuery({
    queryKey: ["issues", pid, { cycle: cid }],
    queryFn: () => api.get<IssuePage>(issuesUrl(slug, pid), { params: { cycle: cid } }).then((r) => r.data.data),
  });

export function useCycleIssues(slug: string, pid: string, cid: string) {
  const qc = useQueryClient();
  const url = `${cyclesUrl(slug, pid)}${cid}/issues`;
  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["cycle", cid] });
    qc.invalidateQueries({ queryKey: ["issues", pid] });
  };
  const add = useMutation({ mutationFn: (issue_ids: string[]) => api.post(url, { issue_ids }), onSuccess: refresh });
  const remove = useMutation({ mutationFn: (issueId: string) => api.delete(`${url}/${issueId}`), onSuccess: refresh });
  return { add, remove };
}