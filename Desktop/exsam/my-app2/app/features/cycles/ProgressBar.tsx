import type { Progress } from "@/types/api";

export function ProgressBar({ p }: { p: Progress }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span>{p.completed} аз {p.total} иҷро шуд</span>
        <b>{p.completion_percentage}%</b>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-100">
        <div className="h-full bg-brand" style={{ width: `${p.completion_percentage}%` }} />
      </div>
    </div>
  );
}
