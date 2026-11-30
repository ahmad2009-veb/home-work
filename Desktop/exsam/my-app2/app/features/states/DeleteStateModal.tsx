"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useUI } from "@/store/ui";
import { getError } from "@/lib/utils";
import type { State } from "@/types/api";
import { useDeleteState, useStates } from "./hooks";

type Props = { slug: string; pid: string; state: State };

export function DeleteStateModal({ slug, pid, state }: Props) {
  const { data: states = [] } = useStates(slug, pid);
  const del = useDeleteState(slug, pid);
  const closeModal = useUI((s) => s.closeModal);
  const [target, setTarget] = useState("");

  return (
    <Modal name="delete-state" title={`«${state.name}»-ро нест кунем?`}>
      <p className="mb-2 text-sm">Вазифаҳои ин статус ба куҷо гузаранд?</p>
      <select value={target} onChange={(e) => setTarget(e.target.value)} className="input">
        <option value="">Интихоб кунед…</option>
        {states.filter((s) => s.id !== state.id).map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
      <p className="error">{getError(del.error)}</p>
      <button
        disabled={!target || del.isPending}
        onClick={() => del.mutate({ id: state.id, transferTo: target }, { onSuccess: closeModal })}
        className="btn mt-3 bg-red-600"
      >
        Нест кардан
      </button>
    </Modal>
  );
}
