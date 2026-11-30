"use client";
import type { Role } from "@/types/api";
import { useChangeRole, useMembers, useMyRole, useRemoveMember } from "./hooks";

export function MembersTable({ slug }: { slug: string }) {
  const { data: members = [] } = useMembers(slug);
  const myRole = useMyRole(slug);
  const canEdit = myRole === "owner" || myRole === "admin";
  const changeRole = useChangeRole(slug);
  const remove = useRemoveMember(slug);

  return (
    <table className="w-full text-sm">
      <tbody>
        {members.map((m) => (
          <tr key={m.user_id} className="border-b">
            <td className="py-2">
              {m.user.display_name}
              <div className="text-gray-500">{m.user.email}</div>
            </td>
            <td>
              <select
                value={m.role}
                disabled={!canEdit || m.role === "owner"}
                onChange={(e) => changeRole.mutate({ userId: m.user_id, role: e.target.value as Role })}
                className="input w-auto"
              >
                {m.role === "owner" && <option value="owner">owner</option>}
                <option value="admin">admin</option>
                <option value="member">member</option>
                <option value="guest">guest</option>
              </select>
            </td>
            <td>
              {canEdit && m.role !== "owner" && (
                <button onClick={() => remove.mutate(m.user_id)} className="text-red-600">Хориҷ</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}