import { z } from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .min(3, "Title must be at least 3 characters long"),

  description: z
    .string()
    .max(500, "Description must not exceed 500 characters"),

  priority: z.enum(["low", "medium", "high"]),

  assignee: z.string().trim().min(1, "Assignee is required"),
});
