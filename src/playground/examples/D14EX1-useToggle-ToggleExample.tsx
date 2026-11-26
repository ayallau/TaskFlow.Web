import { useToggle } from "../../hooks/useToggle";

export function ToggleExample() {
  const { value, toggle, setTrue, setFalse } = useToggle(false);

  return (
    <div>
      <p>Current value: {value.toString()}</p>
      <button onClick={toggle}>Toggle</button>
      <button onClick={setTrue}>Set True</button>
      <button onClick={setFalse}>Set False</button>
    </div>
  );
}
