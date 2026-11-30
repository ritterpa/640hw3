import { useRef, useState } from "react";
import TodoFooter from "./TodoFooter.tsx";
import TodoForm from "./TodoForm.tsx";
import TodoList from "./TodoList.tsx";
import { addTodo, clearCompleted, deleteTodo, toggleTodo, type Todo } from "./todos.ts";

function App() {
  const [todos, setTodos] = useState<readonly Todo[]>([]);
  const nextId = useRef(1);

  function handleAdd(text: string): void {
    // Take the id outside the state updater: React may call updaters twice
    // in development (StrictMode), which would otherwise skip ids.
    const id = nextId.current;
    nextId.current += 1;
    setTodos((previous) => addTodo(previous, text, id));
  }

  function handleToggle(id: number): void {
    setTodos((previous) => toggleTodo(previous, id));
  }

  function handleDelete(id: number): void {
    setTodos((previous) => deleteTodo(previous, id));
  }

  function handleClearCompleted(): void {
    setTodos((previous) => clearCompleted(previous));
  }

  const remainingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - remainingCount;

  return (
    <main className="todo-app">
      <h1>React Todo</h1>
      <TodoForm onAdd={handleAdd} />
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
      <TodoFooter
        remainingCount={remainingCount}
        completedCount={completedCount}
        onClearCompleted={handleClearCompleted}
      />
    </main>
  );
}

export default App;
