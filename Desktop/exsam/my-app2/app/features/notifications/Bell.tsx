"use client";
import { useState } from "react";
import type { AppNotification } from "@/types/api";
import { useNotifications, useReadNotification } from "./hooks";

const TEXT: Record<AppNotification["type"], string> = {
  issue_assigned: "шуморо ба вазифа таъин кард",
  comment_added: "коммент навишт",
  mentioned: "шуморо ёд кард",
};

export function Bell({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  const { data } = useNotifications(slug);
  const read = useReadNotification(slug);

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative rounded-lg border px-3 py-1.5 text-sm">
        Уведомления
        {!!data?.unread_count && (
          <span className="absolute -right-2 -top-2 rounded-full bg-red-500 px-1.5 text-xs text-white">
            {data.unread_count}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-2 w-80 rounded-xl border bg-white shadow-lg">
          <div className="flex justify-between border-b p-3 text-sm">
            <b>Уведомления</b>
            <button onClick={() => read.mutate(undefined)} className="text-brand">Ҳамаро хондам</button>
          </div>
          {data?.data.map((n) => (
            <button
              key={n.id}
              onClick={() => read.mutate(n.id)}
              className={`block w-full p-3 text-left text-sm ${n.is_read ? "text-gray-400" : ""}`}
            >
              <b>{n.actor?.display_name}</b> {TEXT[n.type]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
