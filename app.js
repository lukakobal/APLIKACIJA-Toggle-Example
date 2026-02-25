import { useState } from "react";
import "./styles.css";

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = () => {
    setValue((prev) => !prev);
  };

  return { value, toggle };
}

export default function App() {
  const { value, toggle } = useToggle(false);

  return (
    <div className="container">
      <h1>Custom Hook: useToggle</h1>
      <p>Status: {value ? "ON" : "OFF"}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}
