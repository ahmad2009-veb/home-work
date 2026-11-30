import { isAxiosError } from "axios";

export function getError(e: unknown): string {
  if (!e) return "";
  if (isAxiosError(e)) return e.response?.data?.error?.message ?? e.message;
  return "Хато рух дод";
}

export const toIso = (d?: string) => (d ? new Date(d).toISOString() : undefined);