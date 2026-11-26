import { useState } from "react";
import { PlaygroundCard } from "./PlaygroundCard";
import { Counter } from "./examples/D6EX5-useState-CounterExample.tsx";
import { EffectCleanupExample } from "./examples/D9S5-useEffect-EffectCleanupExample.tsx";
import { ClosureCounterExample } from "./examples/D9S7A-Closures-ClosureCounterExample.ts";
import { StrictModeDemo } from "./examples/D9S2-useEffect-StrictModeDemo.tsx";
import "./Playground.css";
import { InfiniteEffectLoopExample } from "./examples/D9S6-useEffect-InfiniteEffectLoopExample.tsx";
import { StaleCounter } from "./examples/D9S7B-useEffect-StaleCounter.tsx";
import { DerivedValueExample } from "./examples/D9EX4-DerivedValueExample.tsx";
import { TaskTimerExample } from "./examples/D9EX5-useEffect-TaskTimerExample.tsx";
import { TimerControls } from "./examples/D14S6-useRef-TimerControls";
import { ToggleExample } from "./examples/D14EX1-useToggle-ToggleExample.tsx";
import { PreviousValueExample } from "./examples/D14EX4-usePrevious-PreviousValueExample.tsx";
import { FetchExample } from "./examples/D14EX5-useFetch-FetchExample.tsx";

export function Playground() {
  const [showEffectDemo, setShowEffectDemo] = useState(false);
  const [intervalInput, setIntervalInput] = useState(1000);
  const [intervalMs, setIntervalMs] = useState(1000);
  function handleRunCounter() {
    ClosureCounterExample();
  }

  const isValidInterval = Number.isFinite(intervalInput) && intervalInput >= 100 && intervalInput <= 10000;

  function handleUpdateInterval() {
    if (!isValidInterval) {
      return;
    }

    setIntervalMs(intervalInput);
  }

  return (
    <main className="playground">
      <header className="playground-header">
        <h1>TaskFlow Playground</h1>
        <p>React and JavaScript experiments. Open browser DevTools to inspect console output.</p>
        <a href="/" target="_blank" rel="noopener noreferrer">
          Open TaskFlow App
        </a>
      </header>

      <PlaygroundCard
        title="Counter Example"
        description="Demonstrates a simple counter with state management."
        lessonId="D6EX5"
        tag="React"
      >
        <Counter />
      </PlaygroundCard>

      <PlaygroundCard
        title="StrictMode Demo"
        description="Inspect effect setup, cleanup and timer behavior."
        lessonId="D9S2"
        tag="React"
        startLabel="Run Demo"
        stopLabel="Stop Demo"
      >
        <StrictModeDemo />
      </PlaygroundCard>

      <PlaygroundCard
        title="Effect Cleanup"
        description="Change the interval and observe cleanup before setup."
        lessonId="D9S5"
        tag="React"
      >
        <div className="playground-controls">
          <label htmlFor="interval-ms">Interval (ms)</label>

          <input
            id="interval-ms"
            type="number"
            min={100}
            max={10000}
            step={100}
            value={intervalInput}
            onChange={(event) => setIntervalInput(event.currentTarget.valueAsNumber)}
          />

          <button
            type="button"
            onClick={handleUpdateInterval}
            disabled={!isValidInterval || intervalInput === intervalMs}
          >
            Update Interval
          </button>

          <button
            type="button"
            className="playground-button-secondary"
            onClick={() => setShowEffectDemo((prev) => !prev)}
          >
            {showEffectDemo ? "Stop Effect" : "Start Effect"}
          </button>
        </div>

        <p className="playground-info">
          Active interval: <strong>{intervalMs} ms</strong>
        </p>

        {showEffectDemo && <EffectCleanupExample intervalMs={intervalMs} />}
      </PlaygroundCard>

      <PlaygroundCard
        title="Infinite Effect Loop"
        description="Demonstrates an effect that repeatedly updates its own dependency."
        lessonId="D9S6"
        tag="React"
        startLabel="Start Loop"
        stopLabel="Stop Loop"
      >
        <InfiniteEffectLoopExample />
      </PlaygroundCard>

      <PlaygroundCard
        title="Closure Counter"
        description="Demonstrate lexical scope and independent bindings."
        lessonId="D9S7A"
        tag="JavaScript"
      >
        <button type="button" onClick={handleRunCounter}>
          Run Example
        </button>
      </PlaygroundCard>

      <PlaygroundCard
        title="Stale Closure"
        description="Demonstrates stale closures in useEffect and how functional updates access the latest state."
        lessonId="D9S7B"
        tag="React"
        startLabel="Start Counter"
        stopLabel="Stop Counter"
      >
        <StaleCounter />
      </PlaygroundCard>

      <PlaygroundCard
        title="Derived Value"
        description="Demonstrates calculating derived values directly from state without redundant effects or additional state."
        lessonId="D9EX4"
        tag="React"
      >
        <DerivedValueExample />
      </PlaygroundCard>

      <PlaygroundCard
        title="Task Timer"
        description="Demonstrates interval setup, cleanup, and functional state updates."
        lessonId="D9EX5"
        tag="React"
        startLabel="Start Timer"
        stopLabel="Stop Timer"
      >
        <TaskTimerExample />
      </PlaygroundCard>

      <PlaygroundCard
        title="Timer Controls"
        description="Demonstrates using useRef to store a mutable value that persists across renders."
        lessonId="D14S6"
        tag="React"
      >
        <TimerControls />
      </PlaygroundCard>

      <PlaygroundCard
        title="useToggle Hook"
        description="Demonstrates a custom hook for toggling boolean state."
        lessonId="D14EX1"
        tag="React"
      >
        <p>State 1</p>
        <ToggleExample />
        <p>State 2</p>
        <ToggleExample />
      </PlaygroundCard>

      <PlaygroundCard
        title="usePrevious Hook"
        description="Demonstrates tracking the previous value using useRef and useEffect."
        lessonId="D14EX4"
        tag="React"
      >
        <PreviousValueExample />
      </PlaygroundCard>

      <PlaygroundCard
        title="useFetch Hook"
        description="Demonstrates reusable API loading logic."
        lessonId="D14EX5"
        tag="React"
      >
        <FetchExample />
      </PlaygroundCard>

      <footer className="playground-footer">Console output only — experiments are isolated from TaskFlow.</footer>
    </main>
  );
}
