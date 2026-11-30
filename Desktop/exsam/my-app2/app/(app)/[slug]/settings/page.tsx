"use client";
import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUI } from "@/store/ui";
import { getError } from "@/lib/utils";
import {
  useLeaveOrDelete,
  useUpdateWorkspace,
  useWorkspaces,
  workspaceSchema,
  type WorkspaceForm,
} from "@/features/workspaces/hooks";
import { useMyRole } from "@/features/members/hooks";
import { MembersTable } from "@/features/members/MembersTable";
import { InviteModal } from "@/features/invites/InviteModal";

export default function WorkspaceSettingsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: workspaces = [] } = useWorkspaces();
  const current = workspaces.find((w) => w.slug === slug);
  const myRole = useMyRole(slug);
  const canEdit = myRole === "owner" || myRole === "admin";
  const isOwner = myRole === "owner";

  const update = useUpdateWorkspace(slug);
  const leaveOrDelete = useLeaveOrDelete(slug, isOwner ? "delete" : "leave");
  const openModal = useUI((s) => s.openModal);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<WorkspaceForm>({
    resolver: zodResolver(workspaceSchema),
    defaultValues: { name: "", slug },
  });

  useEffect(() => {
    if (current) reset({ name: current.name, slug: current.slug });
  }, [current, reset]);

  return (
    <div className="max-w-2xl space-y-8">
      <section className="space-y-3">
        <h1 className="text-xl font-semibold">Танзимоти workspace</h1>
        <form onSubmit={handleSubmit((v) => update.mutate(v))} className="space-y-3">
          <div>
            <input {...register("name")} disabled={!canEdit} placeholder="Ном" className="input" />
            <p className="error">{errors.name?.message}</p>
          </div>
          <div>
            <input {...register("slug")} disabled={!canEdit} placeholder="slug" className="input" />
            <p className="error">{errors.slug?.message}</p>
          </div>
          <p className="error">{getError(update.error)}</p>
          {canEdit && <button disabled={update.isPending} className="btn">Захира</button>}
        </form>
      </section>

      <section className="space-y-3 border-t pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Аъзоён</h2>
          {canEdit && (
            <button onClick={() => openModal("invite")} className="btn">+ Даъват</button>
          )}
        </div>
        <MembersTable slug={slug} />
        <InviteModal slug={slug} />
      </section>

      <section className="space-y-2 border-t pt-6">
        <h2 className="text-lg font-semibold text-red-600">Минтақаи хатарнок</h2>
        <p className="error">{getError(leaveOrDelete.error)}</p>
        <button
          disabled={leaveOrDelete.isPending}
          onClick={() => leaveOrDelete.mutate()}
          className="btn bg-red-600"
        >
          {isOwner ? "Нест кардани workspace" : "Тарк кардани workspace"}
        </button>
      </section>
    </div>
  );
}
