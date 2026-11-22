import { useEffect, useState } from "react";

type UseFetchResult<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function useFetch<T>(fetcher: (signal: AbortSignal) => Promise<T>): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const result = await fetcher(controller.signal);

        if (controller.signal.aborted) return;

        setData(result);
        setError(null);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(err instanceof Error ? err.message : "Failed to fetch");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadData();

    return () => controller.abort();
  }, [fetcher]);

  return { data, loading, error };
}

/* דוגמת שימוש

import { getTasks } from "../services/tasksService";

function TasksDemo() {
  const { data, loading, error } = useFetch(getTasks);

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data?.length) return <p>No tasks found.</p>;

  return <p>Loaded {data.length} tasks</p>;
}
  
 */
