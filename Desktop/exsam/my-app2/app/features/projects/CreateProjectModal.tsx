"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { useUI } from "@/store/ui";
import { getError } from "@/lib/utils";
import { projectSchema, useCreateProject, type ProjectForm } from "./hooks";

export function CreateProjectModal({ slug }: { slug: string }) {
  const create = useCreateProject(slug);
  const closeModal = useUI((s) => s.closeModal);
  const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema),
  });

  const nameField = register("name", {
    onChange: (e) =>
      setValue("identifier", e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10)),
  });

  return (
    <Modal name="create-project" title="Проекти нав">
      <form
        onSubmit={handleSubmit((v) =>
          create.mutate(v, {
            onSuccess: () => {
              reset();
              closeModal();
            },
          })
        )}
        className="space-y-3"
      >
        <input {...nameField} placeholder="Ном" className="input" />
        <p className="error">{errors.name?.message}</p>
        <input {...register("identifier")} placeholder="Идентификатор (масалан APP)" className="input" />
        <p className="error">{errors.identifier?.message}</p>
        <textarea {...register("description")} placeholder="Тавсиф (ихтиёрӣ)" className="input" rows={3} />
        <p className="error">{errors.description?.message}</p>
        <p className="error">{getError(create.error)}</p>
        <button disabled={create.isPending} className="btn">Сохтан</button>
      </form>
    </Modal>
  );
}
