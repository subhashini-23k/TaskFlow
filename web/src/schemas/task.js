
import { z } from "zod";

export const PRIORITIES = ["high", "medium", "low"];

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Please enter a task")
    .max(150, "Keep it under 150 characters"),

  notes: z
    .string()
    .trim()
    .max(500, "Keep notes under 500 characters"),

  dueDate: z
    .union([z.iso.date(), z.literal("")])
    .transform((value) => value || null),

  priority: z.enum(PRIORITIES),
});

export const taskDefaults = {
  title: "",
  notes: "",
  dueDate: "",
  priority: "medium",
};
