"use client";
import { useState } from "react";
import { useUI } from "@/store/ui";
import type { State } from "@/types/api";
import { STATE_GROUPS, useStates } from "./hooks";
import { DeleteStateModal } from "./DeleteStateModal";

export function StatesList({ slug, pid }: { slug: string; pid: string }) {
  const { data: states = [] } = useStates(slug, pid);
  const openModal = useUI((s) => s.openModal);
  const [toDelete, setToDelete] = useState<State | null>(null);

  const groups: Record<string, State[]> = {};
  for (const s of states) {
    if (!groups[s.group]) groups[s.group] = [];
    groups[s.group].push(s);
  }

  return (
    <div className="space-y-4">
      {STATE_GROUPS.map((g) => (
        <div key={g}>
          <h3 className="mb-1 text-xs font-semibold uppercase text-gray-500">{g}</h3>
          {(groups[g] ?? []).map((s) => (
            <div key={s.id} className="flex items-center gap-2 border-b py-2 text-sm">
              <span className="h-3 w-3 rounded-full" style={{ background: s.color }} />
              <span className="flex-1">{s.name}</span>
              {!s.is_default && (
                <button onClick={() => { setToDelete(s); openModal("delete-state"); }} className="text-red-600">Нест</button>
              )}
            </div>
          ))}
        </div>
      ))}
      {toDelete && <DeleteStateModal slug={slug} pid={pid} state={toDelete} />}
    </div>
  );
}
