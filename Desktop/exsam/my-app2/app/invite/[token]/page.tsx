"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/store/auth";
import { getError } from "@/lib/utils";
import { useAcceptInvite, useInviteInfo } from "@/features/invites/hooks";

export default function InvitePage() {
  const { token } = useParams<{ token: string }>();
  const { data: invite, isLoading, error } = useInviteInfo(token);
  const accept = useAcceptInvite(token);
  const loggedIn = useAuth((s) => !!s.accessToken);
  const router = useRouter();

  if (isLoading) return <p>Бор шуда истодааст…</p>;
  if (error || !invite) return <p>Даъват ёфт нашуд ё мӯҳлаташ гузаштааст.</p>;

  const onAccept = () =>
    accept.mutate(undefined, { onSuccess: () => router.push(`/${invite.workspace.slug}/projects`) });

  return (
    <div className="mx-auto mt-24 w-full max-w-sm space-y-3 px-4 text-center">
      <h1 className="text-xl font-semibold">
        {invite.invited_by.display_name} шуморо ба «{invite.workspace.name}» даъват кард
      </h1>
      <p className="text-gray-500">Нақш: {invite.role}</p>
      {loggedIn ? (
        <button onClick={onAccept} disabled={accept.isPending} className="btn w-full">Қабул кардан</button>
      ) : (
        <div className="flex gap-2">
          <Link href={`/register?invite=${token}`} className="btn flex-1">Сабти ном</Link>
          <Link href="/login" className="btn-ghost flex-1">Даромад</Link>
        </div>
      )}
      <p className="error">{getError(accept.error)}</p>
    </div>
  );
}
