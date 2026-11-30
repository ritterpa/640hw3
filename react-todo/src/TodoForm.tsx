import { useState, type FormEvent } from "react";

interface TodoFormProps {
  onAdd: (text: string) => void;
}

function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const trimmedText = text.trim();
    if (trimmedText === "") {
      return;
    }
    onAdd(trimmedText);
    setText("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="todo-input" className="visually-hidden">
        New todo
      </label>
      <input
        id="todo-input"
        type="text"
        placeholder="What needs to be done?"
        autoComplete="off"
        autoFocus
        required
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;
