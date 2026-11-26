import { Link, useParams } from "react-router";
import type { Task } from "../types/task";
import { getTasks } from "../services/tasksService";
import { routePaths } from "../routes/routePaths";
import { useFetch } from "../hooks/useFetch";

export function TaskDetailsPage() {
  // ----- Get task ID from route params and validate it
  const { id } = useParams<{ id: string }>();
  const taskId = Number(id);
  const isValidId = !!id && Number.isSafeInteger(taskId) && taskId > 0;

  // ----- Fetch tasks using custom hook
  const { data, isLoading, error } = useFetch<Task[]>(getTasks);
  const tasks = data ?? [];

  // ----- Early returns for invalid ID, loading, and error states
  if (!isValidId) {
    return <p>Invalid task ID.</p>;
  }

  if (isLoading) {
    return <p role="status">Loading task...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  // ----- Find the current task index in the tasks array
  const currentIndex = tasks.findIndex((item) => item.id === taskId);

  if (currentIndex === -1) {
    return <p>Task not found.</p>;
  }

  // ----- Get the current task and its neighbors
  const task = tasks[currentIndex];

  const previousTask = tasks[currentIndex - 1];
  const nextTask = tasks[currentIndex + 1];

  // ----- Render JSX
  return (
    <article>
      <h1>{task.title}</h1>
      <p>ID: {task.id}</p>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>
      <p>Assignee: {task.assignee}</p>
      {task.description && <p>{task.description}</p>}

      <Link to={routePaths.tasks}>Back to Tasks</Link>

      <nav aria-label="Task navigation">
        {previousTask ? (
          <Link to={`${routePaths.tasks}/${previousTask.id}`}>Previous Task |</Link>
        ) : (
          <span>Previous Task |</span>
        )}

        <span>
          ({currentIndex + 1} / {tasks.length})
        </span>

        {nextTask ? <Link to={`${routePaths.tasks}/${nextTask.id}`}>| Next Task</Link> : <span>| Next Task</span>}
      </nav>
    </article>
  );
}
