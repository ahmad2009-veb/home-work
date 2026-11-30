"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { getError } from "@/lib/utils";
import { inviteSchema, useSendInvite, type InviteForm } from "./hooks";

export function InviteModal({ slug }: { slug: string }) {
  const invite = useSendInvite(slug);
  const { register, handleSubmit, formState: { errors } } = useForm<InviteForm>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { role: "member" },
  });
  const link = invite.data ? `${window.location.origin}/invite/${invite.data.token}` : "";

  return (
    <Modal name="invite" title="Даъват ба workspace">
      <form onSubmit={handleSubmit((v) => invite.mutate(v))} className="space-y-3">
        <input {...register("email")} placeholder="email@example.com" className="input" />
        <p className="error">{errors.email?.message}</p>
        <select {...register("role")} className="input">
          <option value="admin">admin</option>
          <option value="member">member</option>
          <option value="guest">guest</option>
        </select>
        <p className="error">{getError(invite.error)}</p>
        <button disabled={invite.isPending} className="btn">Фиристодан</button>
      </form>
      {link && (
        <div className="mt-3 flex gap-2">
          <input readOnly value={link} className="input" />
          <button onClick={() => navigator.clipboard.writeText(link)} className="btn-ghost">Нусха</button>
        </div>
      )}
    </Modal>
  );
}
