"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { getError } from "@/lib/utils";
import { useCreateWorkspace, workspaceSchema, type WorkspaceForm } from "./hooks";

export function CreateWorkspaceModal() {
  const create = useCreateWorkspace();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<WorkspaceForm>({
    resolver: zodResolver(workspaceSchema),
  });

  const nameField = register("name", {
    onChange: (e) => setValue("slug", e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")),
  });

  return (
    <Modal name="create-workspace" title="Workspace-и нав">
      <form onSubmit={handleSubmit((v) => create.mutate(v))} className="space-y-3">
        <input {...nameField} placeholder="Ном" className="input" />
        <p className="error">{errors.name?.message}</p>
        <input {...register("slug")} placeholder="slug" className="input" />
        <p className="error">{errors.slug?.message}</p>
        <p className="error">{getError(create.error)}</p>
        <button disabled={create.isPending} className="btn">Сохтан</button>
      </form>
    </Modal>
  );
}
