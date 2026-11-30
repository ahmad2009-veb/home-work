"use client";
import Link from "next/link";
import { useUI } from "@/store/ui";
import { useWorkspaces } from "@/features/workspaces/hooks";
import { CreateWorkspaceModal } from "@/features/workspaces/CreateWorkspaceModal";

export default function WorkspacesPage() {
  const { data: workspaces = [], isLoading } = useWorkspaces();
  const openModal = useUI((s) => s.openModal);

  if (isLoading) return <p className="p-6">Бор шуда истодааст…</p>;

  return (
    <div className="mx-auto w-full max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Workspace-ҳо</h1>
        <button onClick={() => openModal("create-workspace")} className="btn shrink-0">+ Workspace</button>
      </div>
      {workspaces.length === 0 ? (
        <p className="text-sm text-gray-500">Ҳанӯз ягон workspace нест.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          {workspaces.map((w) => (
            <Link key={w.id} href={`/${w.slug}/projects`} className="rounded-xl border p-4 hover:border-brand">
              <h3 className="font-medium">{w.name}</h3>
              <span className="text-xs text-gray-500">/{w.slug}</span>
            </Link>
          ))}
        </div>
      )}
      <CreateWorkspaceModal />
    </div>
  );
}
