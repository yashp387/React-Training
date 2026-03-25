import { useState } from "react";

export default function TaskInput({ onAdd }) {
  const [input, setInput] = useState("");

  const handleAddTask = () => {
    if (!input.trim()) return;
    onAdd(input);
    setInput("");
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your task"
      />

      <button onClick={handleAddTask}>Add</button>
    </div>
  );
}
