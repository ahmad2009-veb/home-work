"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { useUI } from "@/store/ui";
import { getError } from "@/lib/utils";
import { MODULE_STATUSES, moduleSchema } from "@/features/cycles/schema";
import { useCreateModule, useModules, type ModuleForm } from "@/features/modules/hooks";

export default function ModulesPage() {
  const { slug, pid } = useParams<{ slug: string; pid: string }>();
  const { data: modules = [], isLoading } = useModules(slug, pid);
  const create = useCreateModule(slug, pid);
  const { openModal, closeModal } = useUI();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ModuleForm>({
    resolver: zodResolver(moduleSchema),
    defaultValues: { status: "backlog" },
  });

  if (isLoading) return <p>Бор шуда истодааст…</p>;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Modules</h1>
        <button onClick={() => openModal("create-module")} className="btn">+ Module</button>
      </div>

      {modules.length === 0 ? (
        <p className="text-sm text-gray-500">Ҳанӯз ягон module нест.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          {modules.map((m) => (
            <Link key={m.id} href={`/${slug}/projects/${pid}/modules/${m.id}`} className="rounded-xl border p-4 hover:border-brand">
              <span className="text-xs uppercase text-gray-500">{m.status}</span>
              <h3 className="font-medium">{m.name}</h3>
              {m.description && <p className="mt-1 line-clamp-2 text-xs text-gray-500">{m.description}</p>}
            </Link>
          ))}
        </div>
      )}

      <Modal name="create-module" title="Module-и нав">
        <form
          onSubmit={handleSubmit((v) =>
            create.mutate(v, {
              onSuccess: () => {
                reset({ status: "backlog" });
                closeModal();
              },
            })
          )}
          className="space-y-3"
        >
          <input {...register("name")} placeholder="Ном" className="input" />
          <p className="error">{errors.name?.message}</p>
          <textarea {...register("description")} placeholder="Тавсиф (ихтиёрӣ)" className="input" rows={2} />
          <select {...register("status")} className="input">
            {MODULE_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="date" {...register("start_date")} className="input" />
            <input type="date" {...register("target_date")} className="input" />
          </div>
          <p className="error">{getError(create.error)}</p>
          <button disabled={create.isPending} className="btn">Сохтан</button>
        </form>
      </Modal>
    </div>
  );
}
