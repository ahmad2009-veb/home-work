"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getError } from "@/lib/utils";
import { useDeleteProject, useProjects, useUpdateProject } from "@/features/projects/hooks";
import { StatesList } from "@/features/states/StatesList";
import { STATE_GROUPS, stateSchema, useSaveState, type StateForm } from "@/features/states/hooks";
import { NewLabel } from "@/features/labels/NewLabel";
import { useDeleteLabel, useLabels } from "@/features/labels/hooks";
import { useProjectMembers } from "@/features/members/hooks";

export default function ProjectSettingsPage() {
  const { slug, pid } = useParams<{ slug: string; pid: string }>();
  const router = useRouter();
  const { data: projects = [] } = useProjects(slug);
  const project = projects.find((p) => p.id === pid);

  const updateProject = useUpdateProject(slug, pid);
  const deleteProject = useDeleteProject(slug);
  const saveState = useSaveState(slug, pid);
  const { data: labels = [] } = useLabels(slug, pid);
  const deleteLabel = useDeleteLabel(slug, pid);
  const { data: members = [] } = useProjectMembers(slug, pid);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (project) {
      setName(project.name);
      setDescription(project.description ?? "");
    }
  }, [project]);

  const stateForm = useForm<StateForm>({
    resolver: zodResolver(stateSchema),
    defaultValues: { color: "#5b47e0", group: "unstarted" },
  });

  return (
    <div className="max-w-2xl space-y-8">
      <section className="space-y-3">
        <h1 className="text-xl font-semibold">Танзимоти проект</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateProject.mutate({ name, description: description || null });
          }}
          className="space-y-3"
        >
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Номи проект" className="input" />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Тавсиф"
            className="input"
            rows={3}
          />
          <p className="error">{getError(updateProject.error)}</p>
          <div className="flex gap-2">
            <button disabled={updateProject.isPending || !name.trim()} className="btn">Захира</button>
            {project && (
              <button
                type="button"
                disabled={updateProject.isPending}
                onClick={() => updateProject.mutate({ is_archived: !project.is_archived })}
                className="btn-ghost"
              >
                {project.is_archived ? "Аз архив баровардан" : "Ба архив гузоштан"}
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="space-y-3 border-t pt-6">
        <h2 className="text-lg font-semibold">Статусҳо</h2>
        <form
          onSubmit={stateForm.handleSubmit((v) =>
            saveState.mutate(v, { onSuccess: () => stateForm.reset({ color: "#5b47e0", group: "unstarted", name: "" }) })
          )}
          className="flex flex-wrap gap-2"
        >
          <input type="color" {...stateForm.register("color")} className="h-9 w-9" />
          <input {...stateForm.register("name")} placeholder="Номи статус" className="input flex-1" />
          <select {...stateForm.register("group")} className="input w-auto">
            {STATE_GROUPS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <button disabled={saveState.isPending} className="btn">Илова</button>
          <p className="error w-full">{stateForm.formState.errors.name?.message ?? getError(saveState.error)}</p>
        </form>
        <StatesList slug={slug} pid={pid} />
      </section>

      <section className="space-y-3 border-t pt-6">
        <h2 className="text-lg font-semibold">Label-ҳо</h2>
        <NewLabel slug={slug} pid={pid} />
        <div className="divide-y">
          {labels.map((l) => (
            <div key={l.id} className="flex items-center gap-2 py-2 text-sm">
              <span className="h-3 w-3 rounded-full" style={{ background: l.color }} />
              <span className="flex-1">{l.name}</span>
              <button onClick={() => deleteLabel.mutate(l.id)} className="text-red-600">Нест</button>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-2 border-t pt-6">
        <h2 className="text-lg font-semibold">Аъзоёни проект ({members.length})</h2>
        {members.length === 0 ? (
          <p className="text-sm text-gray-500">Аъзоён нестанд.</p>
        ) : (
          <div className="divide-y text-sm">
            {members.map((m) => (
              <div key={m.user_id} className="flex justify-between py-2">
                <span>{m.user.display_name}</span>
                <span className="text-gray-500">{m.role}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-2 border-t pt-6">
        <h2 className="text-lg font-semibold text-red-600">Нест кардани проект</h2>
        <p className="error">{getError(deleteProject.error)}</p>
        <button
          disabled={deleteProject.isPending}
          onClick={() => deleteProject.mutate(pid, { onSuccess: () => router.replace(`/${slug}/projects`) })}
          className="btn bg-red-600"
        >
          Нест кардан
        </button>
      </section>
    </div>
  );
}
