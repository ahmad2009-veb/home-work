"use client";
import { useParams } from "next/navigation";
import type { AppNotification } from "@/types/api";
import { useNotifications, useReadNotification } from "@/features/notifications/hooks";

const TEXT: Record<AppNotification["type"], string> = {
  issue_assigned: "шуморо ба вазифа таъин кард",
  comment_added: "коммент навишт",
  mentioned: "шуморо ёд кард",
};

export default function NotificationsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading } = useNotifications(slug);
  const read = useReadNotification(slug);

  if (isLoading) return <p>Бор шуда истодааст…</p>;
  const list = data?.data ?? [];

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">
          Уведомления {data?.unread_count ? `(${data.unread_count})` : ""}
        </h1>
        {!!data?.unread_count && (
          <button onClick={() => read.mutate(undefined)} disabled={read.isPending} className="btn-ghost">
            Ҳамаро хондам
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <p className="text-sm text-gray-500">Огоҳиҳо нестанд.</p>
      ) : (
        <div className="divide-y rounded-xl border">
          {list.map((n) => (
            <button
              key={n.id}
              onClick={() => !n.is_read && read.mutate(n.id)}
              className={`block w-full p-4 text-left text-sm ${n.is_read ? "text-gray-400" : "bg-gray-50"}`}
            >
              <b>{n.actor?.display_name ?? "Корбар"}</b> {TEXT[n.type]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
