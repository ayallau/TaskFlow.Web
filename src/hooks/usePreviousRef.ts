// Error: Cannot access refs during render
/*
React refs are values that are not needed for rendering. Refs should only be accessed outside of render, such as inevent handlers or effects. Accessing a ref value (the current property) during render can cause your component not to update as expected (https://react.dev/reference/react/useRef).
*/

import { useEffect, useRef } from "react";

export function usePrevious<T>(value: T): T | undefined {
  const previousRef = useRef<T | undefined>(undefined);

  useEffect(() => {
    previousRef.current = value;
    console.log("Storing previous value:", value);
  }, [value]);

  // eslint-disable-next-line react-hooks/refs
  return previousRef.current;
}
