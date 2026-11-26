import { useState } from "react";
import { PlaygroundCard } from "./PlaygroundCard";
import { Counter } from "./examples/CounterExample";
import { EffectCleanupExample } from "./examples/EffectCleanupExample";
import { ClosureCounterExample } from "./examples/ClosureCounterExample";
import { StrictModeDemo } from "./examples/StrictModeDemoWithUseEffect";
import "./Playground.css";
import { InfiniteEffectLoopExample } from "./examples/InfiniteEffectLoopExample";
import { StaleCounter } from "./examples/StaleValues";
import { DerivedValueExample } from "./examples/DerivedValueExample";
import { TaskTimerExample } from "./examples/TaskTimerExample";
import { TimerControls } from "./examples/D14S6-useRef-TimerControls";
import { ToggleExample } from "./examples/ToggleExample";
import { PreviousValueExample } from "./examples/PreviousValueExample";
import { FetchExample } from "./examples/FetchExample";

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

      <section className="playground-card">
        <div className="playground-card-heading">
          <div>
            <h2>Closure Counter</h2>
            <p>Demonstrate lexical scope and independent bindings.</p>
          </div>

          <span className="playground-tag">JavaScript</span>
        </div>

        <button type="button" onClick={handleRunCounter}>
          Run Example
        </button>
      </section>

      <section className="playground-card">
        <div className="playground-card-heading">
          <div>
            <h2>Counter Example</h2>
            <p>Demonstrates a simple counter with state management.</p>
          </div>

          <span className="playground-tag">React</span>
        </div>

        <Counter />
      </section>

      <section className="playground-card">
        <div className="playground-card-heading">
          <div>
            <h2>Effect Cleanup</h2>
            <p>Change the interval and observe cleanup before setup.</p>
          </div>

          <span className="playground-tag">React</span>
        </div>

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
      </section>

      <section className="playground-card">
        <div className="playground-card-heading">
          <div>
            <h2>Derived Value</h2>
            <p>
              Demonstrates calculating derived values directly from state without redundant effects or additional state.
            </p>
          </div>

          <span className="playground-tag">React</span>
        </div>

        <DerivedValueExample />
      </section>

      <PlaygroundCard
        title="StrictMode Demo"
        description="Inspect effect setup, cleanup and timer behavior."
        startLabel="Run Demo"
        stopLabel="Stop Demo"
      >
        <StrictModeDemo />
      </PlaygroundCard>

      <PlaygroundCard
        title="Infinite Effect Loop"
        description="Demonstrates an effect that repeatedly updates its own dependency."
        startLabel="Start Loop"
        stopLabel="Stop Loop"
      >
        <InfiniteEffectLoopExample />
      </PlaygroundCard>

      <PlaygroundCard
        title="Stale Counter"
        description="Demonstrates stale values in a closure."
        startLabel="Start Counter"
        stopLabel="Stop Counter"
      >
        <StaleCounter />
      </PlaygroundCard>

      <PlaygroundCard
        title="Task Timer"
        description="Demonstrates interval setup, cleanup, and functional state updates."
        startLabel="Start Timer"
        stopLabel="Stop Timer"
        toggleable={false}
      >
        <TaskTimerExample />
      </PlaygroundCard>

      <PlaygroundCard
        title="Timer Controls"
        description="Demonstrates using useRef to store a mutable value that persists across renders."
      >
        <TimerControls />
      </PlaygroundCard>

      <PlaygroundCard title="useToggle Hook" description="Demonstrates a custom hook for toggling boolean state.">
        <p>State 1</p>
        <ToggleExample />
        <p>State 2</p>
        <ToggleExample />
      </PlaygroundCard>

      <PlaygroundCard
        title="usePrevious Hook"
        description="Demonstrates tracking the previous value using useRef and useEffect."
      >
        <PreviousValueExample />
      </PlaygroundCard>

      <PlaygroundCard title="useFetch Hook" description="Demonstrates reusable API loading logic.">
        <FetchExample />
      </PlaygroundCard>

      <footer className="playground-footer">Console output only — experiments are isolated from TaskFlow.</footer>
    </main>
  );
}
