import { z } from "zod";
import { taskSchema } from "../schemas/taskSchema";

export type TaskFormValues = z.infer<typeof taskSchema>;
