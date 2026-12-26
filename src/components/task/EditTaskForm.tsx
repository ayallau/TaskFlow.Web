import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema } from "../../schemas/taskSchema";
import type { TaskFormValues } from "../../types/taskFormValues";
import type { Task } from "../../types/task";

type EditTaskFormProps = {
  task: Task;
  onSave: (task: Task) => void;
  onCancel: () => void;
};

export function EditTaskForm({ task, onSave, onCancel }: EditTaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task.title,
      description: task.description ?? "",
      priority: task.priority,
      assignee: task.assignee,
    },
    mode: "onTouched",
  });

  function onSubmit(data: TaskFormValues) {
    onSave({
      ...task,
      ...data,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3>Edit Task #{task.id}</h3>

      <div>
        <label htmlFor="edit-task-title">Title</label>
        <input
          id="edit-task-title"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "edit-task-title-error" : undefined}
          {...register("title")}
        />
        {errors.title && (
          <p id="edit-task-title-error" role="alert">
            {errors.title.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="edit-task-description">Description</label>
        <textarea
          id="edit-task-description"
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? "edit-task-description-error" : undefined}
          {...register("description")}
        />
        {errors.description && (
          <p id="edit-task-description-error" role="alert">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="edit-task-priority">Priority</label>
        <select
          id="edit-task-priority"
          aria-invalid={!!errors.priority}
          aria-describedby={errors.priority ? "edit-task-priority-error" : undefined}
          {...register("priority")}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        {errors.priority && (
          <p id="edit-task-priority-error" role="alert">
            {errors.priority.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="edit-task-assignee">Assignee</label>
        <input
          id="edit-task-assignee"
          aria-invalid={!!errors.assignee}
          aria-describedby={errors.assignee ? "edit-task-assignee-error" : undefined}
          {...register("assignee")}
        />
        {errors.assignee && (
          <p id="edit-task-assignee-error" role="alert">
            {errors.assignee.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={!isDirty}>
        Save Changes
      </button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}
