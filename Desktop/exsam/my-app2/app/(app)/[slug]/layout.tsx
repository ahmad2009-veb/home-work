"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { WorkspaceSwitcher } from "@/features/workspaces/WorkspaceSwitcher";
import { Bell } from "@/features/notifications/Bell";
import { useProjects } from "@/features/projects/hooks";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { slug } = useParams<{ slug: string }>();
  const { data: projects = [] } = useProjects(slug);

  return (
    <div className="grid h-screen grid-cols-[240px_1fr]">
      <aside className="flex flex-col gap-4 border-r bg-gray-50 p-3">
        <WorkspaceSwitcher />
        <nav className="space-y-1 text-sm">
          <Link href={`/${slug}/projects`} className="block rounded-lg px-2 py-1.5 hover:bg-gray-100">Проектҳо</Link>
          <Link href={`/${slug}/notifications`} className="block rounded-lg px-2 py-1.5 hover:bg-gray-100">Уведомления</Link>
          <Link href={`/${slug}/settings`} className="block rounded-lg px-2 py-1.5 hover:bg-gray-100">Танзимот</Link>
        </nav>
        {projects.length > 0 && (
          <div className="space-y-2 border-t pt-3 text-sm">
            <p className="px-2 text-xs font-semibold uppercase text-gray-500">Проектҳо</p>
            {projects.filter((p) => !p.is_archived).map((p) => (
              <div key={p.id} className="space-y-0.5">
                <p className="px-2 font-medium">{p.name}</p>
                <div className="space-y-0.5 pl-4 text-xs text-gray-600">
                  <Link href={`/${slug}/projects/${p.id}/cycles`} className="block rounded px-2 py-1 hover:bg-gray-100">Cycles</Link>
                  <Link href={`/${slug}/projects/${p.id}/modules`} className="block rounded px-2 py-1 hover:bg-gray-100">Modules</Link>
                  <Link href={`/${slug}/projects/${p.id}/settings`} className="block rounded px-2 py-1 hover:bg-gray-100">Танзимот</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
      <div className="flex min-w-0 flex-col">
        <header className="flex items-center justify-end gap-3 border-b px-4 py-2">
          <Bell slug={slug} />
        </header>
        <main className="min-h-0 flex-1 overflow-auto p-4">{children}</main>
      </div>
    </div>
  );
}
