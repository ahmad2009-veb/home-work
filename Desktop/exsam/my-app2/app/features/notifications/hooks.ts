import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { NotificationPage } from "@/types/api";

const notifUrl = (slug: string) => `/workspaces/${slug}/notifications/`;

export const useNotifications = (slug: string) =>
  useQuery({
    queryKey: ["notifications", slug],
    queryFn: () => api.get<NotificationPage>(notifUrl(slug), { params: { limit: 20 } }).then((r) => r.data),
    refetchInterval: 30_000,
  });

export function useReadNotification(slug: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id?: string) => api.post(id ? `${notifUrl(slug)}${id}/read` : `${notifUrl(slug)}read-all`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications", slug] }),
  });
}