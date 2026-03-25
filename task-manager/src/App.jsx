import { useState, useMemo, useCallback } from "react";
import TaskInput from "./components/TaskInput";
import TaskControls from "./components/TaskControls";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showCompleted, setShowCompleted] = useState(false);

  const addTask = useCallback((text) => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }, []);

  const clearAllTasks = useCallback(() => {
    setTasks([]);
  }, []);

  const filteredTasks = useMemo(() => {
    return showCompleted ? tasks.filter((t) => t.completed) : tasks;
  }, [tasks, showCompleted]);

  const pendingTasks = useMemo(
    () => tasks.filter((t) => !t.completed),
    [tasks],
  );

  const completedTasks = useMemo(
    () => tasks.filter((t) => t.completed),
    [tasks],
  );

  return (
    <div>
      <h2>Task Manager</h2>

      <TaskInput onAdd={addTask} />

      <TaskControls
        showCompleted={showCompleted}
        toggleShow={() => setShowCompleted((prev) => !prev)}
        clearAll={clearAllTasks}
      />

      <TaskList tasks={filteredTasks} onToggle={toggleTask} />

      <hr />

      <h3>Pending</h3>
      <TaskList tasks={pendingTasks} onToggle={toggleTask} />

      <h3>Completed</h3>
      <TaskList tasks={completedTasks} onToggle={toggleTask} />
    </div>
  );
}

export default App;
