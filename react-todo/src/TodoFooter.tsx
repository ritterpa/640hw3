interface TodoFooterProps {
  remainingCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

function TodoFooter({ remainingCount, completedCount, onClearCompleted }: TodoFooterProps) {
  return (
    <footer className="todo-footer">
      <span>
        {remainingCount} item{remainingCount === 1 ? "" : "s"} left
      </span>
      <button type="button" onClick={onClearCompleted} disabled={completedCount === 0}>
        Clear Completed
      </button>
    </footer>
  );
}

export default TodoFooter;
