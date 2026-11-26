import { useState } from "react";
import { usePrevious } from "../../hooks/usePreviousRef";

export function PreviousValueExample() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <div>
      <p>Current value: {count}</p>

      <p>Previous value: {previousCount ?? "No previous value"}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>

      <button onClick={() => setCount((prev) => prev - 1)}>Decrement</button>

      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
