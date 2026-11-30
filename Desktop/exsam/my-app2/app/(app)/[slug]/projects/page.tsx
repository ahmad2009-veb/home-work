"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useUI } from "@/store/ui";
import { useProjects } from "@/features/projects/hooks";
import { CreateProjectModal } from "@/features/projects/CreateProjectModal";
import type { Project } from "@/types/api";

export default function ProjectsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: projects = [], isLoading } = useProjects(slug);
  const openModal = useUI((s) => s.openModal);

  const active: Project[] = [];
  const archived: Project[] = [];
  for (const p of projects) {
    if (p.is_archived) archived.push(p);
    else active.push(p);
  }

  if (isLoading) return <p>Бор шуда истодааст…</p>;
  return (
    <div>
      <div className="mb-4 flex justify-between">
        <h1 className="text-xl font-semibold">Проектҳо</h1>
        <button onClick={() => openModal("create-project")} className="btn">+ Проект</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {active.map((p) => (
          <Link key={p.id} href={`/${slug}/projects/${p.id}/board`} className="rounded-xl border p-4">
            <span className="text-xs text-gray-500">{p.identifier}</span>
            <h3 className="font-medium">{p.name}</h3>
          </Link>
        ))}
      </div>
      {archived.length > 0 && <p className="mt-4 text-sm text-gray-500">Дар архив: {archived.length}</p>}
      <CreateProjectModal slug={slug} />
    </div>
  );
}
