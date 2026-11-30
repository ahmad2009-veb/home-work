import { z } from "zod";

export const cycleSchema = z
  .object({
    name: z.string().min(1, "Ном лозим"),
    description: z.string().optional(),
    start_date: z.string().min(1, "Санаи оғоз"),
    end_date: z.string().min(1, "Санаи анҷом"),
  })
  .refine((v) => v.end_date >= v.start_date, {
    message: "Анҷом пеш аз оғоз буда наметавонад",
    path: ["end_date"],
  });
export type CycleForm = z.infer<typeof cycleSchema>;

export const MODULE_STATUSES = ["backlog", "in_progress", "paused", "completed", "cancelled"] as const;

export const moduleSchema = z.object({
  name: z.string().min(1, "Ном лозим"),
  description: z.string().optional(),
  status: z.enum(MODULE_STATUSES),
  lead_id: z.string().optional(),
  start_date: z.string().optional(),
  target_date: z.string().optional(),
});