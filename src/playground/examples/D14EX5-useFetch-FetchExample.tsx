import { useFetch } from "../../hooks/useFetch";
import { getTasks } from "../../services/tasksService";
import type { Task } from "../../types/task";

export function FetchExample() {
  const { data, isLoading, error } = useFetch<Task[]>(getTasks);

  if (isLoading) {
    return <p>Loading tasks...</p>;
  }

  if (error !== null) {
    return <p role="alert">{error}</p>;
  }

  return (
    <div>
      <p>Total tasks: {data?.length ?? 0}</p>

      <ul>
        {data?.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}
