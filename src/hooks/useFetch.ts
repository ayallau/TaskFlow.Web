import { useEffect, useState } from "react";

type UseFetchResult<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
};

export function useFetch<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    console.log("Starting fetch with signal:", controller.signal.aborted);

    async function loadData() {
      try {
        setIsLoading(true);
        setError(null);

        const result = await fetcher(controller.signal);
        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (error: unknown) {
        if (controller.signal.aborted) {
          console.log("Request was aborted:", error);
        } else {
          setError(error instanceof Error ? error.message : String(error));
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      controller.abort();
      console.log("Fetch cleanup. Aborted:", controller.signal.aborted);
    };
  }, [fetcher]);

  return { data, isLoading, error };
}
