export default function TaskControls({ showCompleted, toggleShow, clearAll }) {
  return (
    <div>
      <button onClick={toggleShow}>
        {showCompleted ? "Show all" : "Show completed"}
      </button>
      <button onClick={clearAll}>Clear</button>
    </div>
  );
}
