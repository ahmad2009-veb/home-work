"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { labelSchema, useSaveLabel, type LabelForm } from "./hooks";

export function NewLabel({ slug, pid }: { slug: string; pid: string }) {
  const save = useSaveLabel(slug, pid);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<LabelForm>({
    resolver: zodResolver(labelSchema),
    defaultValues: { color: "#5b47e0" },
  });

  return (
    <form onSubmit={handleSubmit((v) => save.mutate(v, { onSuccess: () => reset() }))} className="flex flex-wrap gap-2">
      <input type="color" {...register("color")} className="h-9 w-9" />
      <input {...register("name")} placeholder="Номи label" className="input flex-1" />
      <button disabled={save.isPending} className="btn">Илова</button>
      <p className="error w-full">{errors.name?.message}</p>
    </form>
  );
}
