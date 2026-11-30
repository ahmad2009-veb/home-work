"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCycle, useCycleIssueList, useCycleIssues } from "@/features/cycles/hooks";
import { ProgressBar } from "@/features/cycles/ProgressBar";

export default function CycleDetailPage() {
  const { slug, pid, cid } = useParams<{ slug: string; pid: string; cid: string }>();
  const { data: cycle, isLoading } = useCycle(slug, pid, cid);
  const { data: issues = [] } = useCycleIssueList(slug, pid, cid);
  const { remove } = useCycleIssues(slug, pid, cid);

  if (isLoading) return <p>Бор шуда истодааст…</p>;
  if (!cycle) return <p>Cycle ёфт нашуд.</p>;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link href={`/${slug}/projects/${pid}/cycles`} className="text-xs text-gray-500 hover:underline">
          ← Бозгашт ба Cycles
        </Link>
        <div className="mt-1 flex items-center gap-2">
          <h1 className="text-xl font-semibold">{cycle.name}</h1>
          <span className="rounded bg-gray-100 px-2 py-0.5 text-xs uppercase text-gray-600">{cycle.status}</span>
        </div>
        {cycle.start_date && cycle.end_date && (
          <p className="text-xs text-gray-500">
            {cycle.start_date.slice(0, 10)} — {cycle.end_date.slice(0, 10)}
          </p>
        )}
      </div>

      <ProgressBar p={cycle.progress} />

      <div className="space-y-2">
        <h2 className="font-semibold">Вазифаҳо ({issues.length})</h2>
        {issues.length === 0 ? (
          <p className="text-sm text-gray-500">Дар ин cycle ҳанӯз вазифа нест.</p>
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
