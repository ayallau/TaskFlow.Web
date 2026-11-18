import { useEffect, useRef, useState } from "react";

export function TimerControls() {
  console.log("TimerControls rendered");

  const counterRef = useRef(0);

  const [counterValueToShow, setCounterValueToShow] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const intervalInputRef = useRef<HTMLInputElement>(null);

  // Function to increment the counter and log the value
  function tick() {
    counterRef.current += 1;
    console.log("Tick", counterRef.current);
  }

  const startTimer = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      tick();
    }, 1000);
  };

  function changeInterval(newInterval: number) {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        tick();
      }, newInterval);
    }
  }

  const stopTimer = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
  // -----------------------------------------------

  // Cleanup effect to clear the interval when the component unmounts
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);
  // -----------------------------------------------

  // Function to get the interval value from the input and update the timer
  function handleUpdateInterval() {
    const interval = intervalInputRef.current?.valueAsNumber;

    if (
      interval === undefined ||
      !Number.isFinite(interval) ||
      interval < 100
    ) {
      return;
    }
    changeInterval(interval);
  }

  // Render the controls and display the counter value
  return (
    <>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      open console to see the counter values
      <div>
        <input
          ref={intervalInputRef}
          type="number"
          min={100}
          defaultValue={1000}
        />
        Set Interval (ms)
        <br />
        <button onClick={handleUpdateInterval}>Update Interval</button>
        no rerender occurs when the interval is changed
      </div>
      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => {
            console.log(`Current counter value: ${counterRef.current}`);
          }}
        >
          Log CounterRef Value
        </button>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => {
            setCounterValueToShow(counterRef.current);
          }}
        >
          Set CounterRef to Current Value State - rerender
        </button>
      </div>
      <p>Counter: {counterValueToShow}</p>
    </>
  );
}
