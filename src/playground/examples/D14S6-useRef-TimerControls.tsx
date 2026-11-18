import { Component, useEffect, useRef, useState } from "react";

let counter = 0;

export function TimerControls() {
  console.log("TimerControls rendered");

  const [counterValueToShow, setCounterValueToShow] = useState(counter);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      counter++;
      console.log("Tick");
    }, 1000);
  };

  const stopTimer = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  function changeInterval(newInterval: number) {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        console.log("Tick");
      }, newInterval);
    }
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      open console to see the counter values
      <div>
        <input type="number" id="intervalInput" defaultValue={1000} /> Set
        Interval (ms)
        <br />
        <button
          onClick={() => {
            const interval = (
              document.getElementById("intervalInput") as HTMLInputElement
            ).valueAsNumber;
            changeInterval(interval);
          }}
        >
          Update Interval
        </button>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => {
            console.log(`Current counter value: ${counter}`);
          }}
        >
          Log Global Counter Value
        </button>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => {
            setCounterValueToShow(counter);
          }}
        >
          Set Counter State to Current Value
        </button>
      </div>
      <p>Counter: {counter}</p>
    </>
  );
}
