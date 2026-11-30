// Todos are kept in memory only. Every field is readonly, so a todo is
// never changed in place; updates always build a new object or array.
export interface Todo {
  readonly id: number;
  readonly text: string;
  readonly completed: boolean;
}

export function addTodo(todos: readonly Todo[], text: string, id: number): readonly Todo[] {
  const trimmedText = text.trim();
  if (trimmedText === "") {
    return todos;
  }
  return [...todos, { id, text: trimmedText, completed: false }];
}

export function toggleTodo(todos: readonly Todo[], id: number): readonly Todo[] {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );
}

export function deleteTodo(todos: readonly Todo[], id: number): readonly Todo[] {
  return todos.filter((todo) => todo.id !== id);
}

export function clearCompleted(todos: readonly Todo[]): readonly Todo[] {
  return todos.filter((todo) => !todo.completed);
}
