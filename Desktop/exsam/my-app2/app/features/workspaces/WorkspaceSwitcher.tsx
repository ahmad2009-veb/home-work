"use client";
import { useParams, useRouter } from "next/navigation";
import { useWorkspaces } from "./hooks";

export function WorkspaceSwitcher() {
  const { slug } = useParams<{ slug: string }>();
  const { data: list = [] } = useWorkspaces();
  const router = useRouter();

  return (
    <select value={slug} onChange={(e) => router.push(`/${e.target.value}/projects`)} className="input">
      {list.map((w) => <option key={w.id} value={w.slug}>{w.name}</option>)}
    </select>
  );
}
