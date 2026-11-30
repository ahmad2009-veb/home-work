"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { useUI } from "@/store/ui";
import { getError } from "@/lib/utils";
import { useCreateCycle, useCycles } from "@/features/cycles/hooks";
import { cycleSchema, type CycleForm } from "@/features/cycles/schema";

export default function CyclesPage() {
  const { slug, pid } = useParams<{ slug: string; pid: string }>();
  const { data: cycles = [], isLoading } = useCycles(slug, pid);
  const create = useCreateCycle(slug, pid);
  const { openModal, closeModal } = useUI();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<CycleForm>({
    resolver: zodResolver(cycleSchema),
  });

  if (isLoading) return <p>Бор шуда истодааст…</p>;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Cycles</h1>
        <button onClick={() => openModal("create-cycle")} className="btn">+ Cycle</button>
      </div>

      {cycles.length === 0 ? (
        <p className="text-sm text-gray-500">Ҳанӯз ягон cycle нест.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          {cycles.map((c) => (
            <Link key={c.id} href={`/${slug}/projects/${pid}/cycles/${c.id}`} className="rounded-xl border p-4 hover:border-brand">
              <span className="text-xs uppercase text-gray-500">{c.status}</span>
              <h3 className="font-medium">{c.name}</h3>
              {c.start_date && c.end_date && (
                <p className="mt-1 text-xs text-gray-500">
                  {c.start_date.slice(0, 10)} — {c.end_date.slice(0, 10)}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}

      <Modal name="create-cycle" title="Cycle-и нав">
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
          <input {...register("name")} placeholder="Ном" className="input" />
          <p className="error">{errors.name?.message}</p>
          <textarea {...register("description")} placeholder="Тавсиф (ихтиёрӣ)" className="input" rows={2} />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <input type="date" {...register("start_date")} className="input" />
              <p className="error">{errors.start_date?.message}</p>
            </div>
            <div>
              <input type="date" {...register("end_date")} className="input" />
              <p className="error">{errors.end_date?.message}</p>
            </div>
          </div>
          <p className="error">{getError(create.error)}</p>
          <button disabled={create.isPending} className="btn">Сохтан</button>
        </form>
      </Modal>
    </div>
  );
}
