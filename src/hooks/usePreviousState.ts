import { useState } from "react";

export function usePrevious<T>(value: T): T | undefined {
  const [history, setHistory] = useState<{
    current: T;
    previous: T | undefined;
  }>({
    current: value,
    previous: undefined,
  });

  if (!Object.is(value, history.current)) {
    setHistory({
      current: value,
      previous: history.current,
    });
  }

  return history.previous;
}
