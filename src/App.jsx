import "./App.css";
import { useState } from "react";
import ValueDisplay from "./components/valueDisplay";

function App() {
  const [value, setValue] = useState("");

  return (
    <div>
      <h1>Value Tracker</h1>

      <input
        type="text"
        onChange={(e) => setValue(e.target.value)}
        placeholder="Введите текст..."
        value={value}
      />

      <ValueDisplay value={value} />
    </div>
  );
}

export default App;
