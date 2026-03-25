import React from "react";

const TaskItem = React.memo(({ task, onToggle }) => {
  return (
    <li>
      <input
        type="checkbox"
        value={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          marginLeft: 8,
        }}
      >
        {task.text}
      </span>
    </li>
  );
});

export default TaskItem;
