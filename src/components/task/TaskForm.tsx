import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema } from "../../schemas/taskSchema";
import type { TaskFormValues } from "../../types/taskFormValues";
import type { Task } from "../../types/task";

type TaskFormProps = {
  onAddTask: (newTask: Task) => void;
};

const initialValues: TaskFormValues = {
  title: "",
  description: "",
  priority: "medium",
  assignee: "",
};

function createTask(values: TaskFormValues): Task {
  return {
    ...values,
    id: Date.now(),
    status: "open",
  };
}

export function TaskForm({ onAddTask }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: initialValues,
    mode: "onTouched",
  });

  function onSubmit(data: TaskFormValues) {
    onAddTask(createTask(data));
    reset();
  }

  useEffect(() => {
    setFocus("title");
  }, [setFocus]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="task-title">Title</label>
        <input
          id="task-title"
          type="text"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "task-title-error" : undefined}
          {...register("title")}
        />

        {errors.title && (
          <p id="task-title-error" role="alert">
            {errors.title.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? "task-description-error" : undefined}
          {...register("description")}
        />

        {errors.description && (
          <p id="task-description-error" role="alert">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="task-priority">Priority</label>
        <select
          id="task-priority"
          aria-invalid={!!errors.priority}
          aria-describedby={errors.priority ? "task-priority-error" : undefined}
          {...register("priority")}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        {errors.priority && (
          <p id="task-priority-error" role="alert">
            {errors.priority.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="task-assignee">Assignee</label>
        <input
          id="task-assignee"
          type="text"
          aria-invalid={!!errors.assignee}
          aria-describedby={errors.assignee ? "task-assignee-error" : undefined}
          {...register("assignee")}
        />

        {errors.assignee && (
          <p id="task-assignee-error" role="alert">
            {errors.assignee.message}
          </p>
        )}
      </div>

      <button type="submit">Create Task</button>
    </form>
  );
}
