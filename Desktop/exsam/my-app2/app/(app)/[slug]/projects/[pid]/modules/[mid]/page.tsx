"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useModule, useModuleIssueList, useModuleIssues } from "@/features/modules/hooks";
import { ProgressBar } from "@/features/cycles/ProgressBar";

export default function ModuleDetailPage() {
  const { slug, pid, mid } = useParams<{ slug: string; pid: string; mid: string }>();
  const { data: mod, isLoading } = useModule(slug, pid, mid);
  const { data: issues = [] } = useModuleIssueList(slug, pid, mid);
  const { remove } = useModuleIssues(slug, pid, mid);

  if (isLoading) return <p>Бор шуда истодааст…</p>;
  if (!mod) return <p>Module ёфт нашуд.</p>;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link href={`/${slug}/projects/${pid}/modules`} className="text-xs text-gray-500 hover:underline">
          ← Бозгашт ба Modules
        </Link>
        <div className="mt-1 flex items-center gap-2">
          <h1 className="text-xl font-semibold">{mod.name}</h1>
          <span className="rounded bg-gray-100 px-2 py-0.5 text-xs uppercase text-gray-600">{mod.status}</span>
        </div>
        {mod.description && <p className="mt-1 text-sm text-gray-600">{mod.description}</p>}
      </div>

      <ProgressBar p={mod.progress} />

      <div className="space-y-2">
        <h2 className="font-semibold">Вазифаҳо ({issues.length})</h2>
        {issues.length === 0 ? (
          <p className="text-sm text-gray-500">Дар ин module ҳанӯз вазифа нест.</p>
        ) : (
          <div className="divide-y rounded-xl border">
            {issues.map((i) => (
              <div key={i.id} className="flex items-center justify-between p-3 text-sm">
                <span>
                  <span className="mr-2 text-xs text-gray-400">#{i.sequence_id}</span>
                  {i.title}
                </span>
                <button
                  disabled={remove.isPending}
                  onClick={() => remove.mutate(i.id)}
                  className="text-xs text-red-600"
                >
                  Хориҷ
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
