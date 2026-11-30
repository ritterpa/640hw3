// Todos are kept in memory only. Every field is readonly, so a todo is
// never changed in place; updates always build a new object or array.
interface Todo {
  readonly id: number;
  readonly text: string;
  readonly completed: boolean;
}

// ---- Todo logic: pure functions that take a list and return a new one ----

function addTodo(todos: readonly Todo[], text: string, id: number): readonly Todo[] {
  const trimmedText = text.trim();
  if (trimmedText === "") {
    return todos;
  }
  return [...todos, { id, text: trimmedText, completed: false }];
}

function toggleTodo(todos: readonly Todo[], id: number): readonly Todo[] {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );
}

function deleteTodo(todos: readonly Todo[], id: number): readonly Todo[] {
  return todos.filter((todo) => todo.id !== id);
}

function clearCompleted(todos: readonly Todo[]): readonly Todo[] {
  return todos.filter((todo) => !todo.completed);
}

// ---- DOM ----

// Looks up an element by id and checks its type, so the rest of the code
// gets a non-null, correctly typed element instead of `HTMLElement | null`.
function getElement<T extends HTMLElement>(
  id: string,
  elementType: { new (): T; prototype: T },
): T {
  const element = document.getElementById(id);
  if (!(element instanceof elementType)) {
    throw new Error(`Expected #${id} to be an ${elementType.name}`);
  }
  return element;
}

const todoForm = getElement("todo-form", HTMLFormElement);
const todoInput = getElement("todo-input", HTMLInputElement);
const todoList = getElement("todo-list", HTMLUListElement);
const emptyMessage = getElement("empty-message", HTMLParagraphElement);
const todoCount = getElement("todo-count", HTMLSpanElement);
const clearCompletedButton = getElement("clear-completed", HTMLButtonElement);

let todos: readonly Todo[] = [];
let nextId = 1;

function createTodoElement(todo: Todo): HTMLLIElement {
  const item = document.createElement("li");
  item.className = todo.completed ? "todo-item completed" : "todo-item";
  item.dataset.id = String(todo.id);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "toggle-checkbox";
  checkbox.checked = todo.completed;
  checkbox.setAttribute("aria-label", `Mark "${todo.text}" complete`);

  const text = document.createElement("span");
  text.className = "todo-text";
  text.textContent = todo.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete "${todo.text}"`);

  item.append(checkbox, text, deleteButton);
  return item;
}

function render(): void {
  todoList.replaceChildren(...todos.map(createTodoElement));

  const remainingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - remainingCount;

  emptyMessage.hidden = todos.length > 0;
  todoCount.textContent = `${remainingCount} item${remainingCount === 1 ? "" : "s"} left`;
  clearCompletedButton.disabled = completedCount === 0;
}

// Returns the id of the todo that contains `element`, or null if there is none.
function findTodoId(element: Element): number | null {
  const item = element.closest<HTMLLIElement>("li.todo-item");
  if (item === null || item.dataset.id === undefined) {
    return null;
  }
  return Number(item.dataset.id);
}

todoForm.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();
  const updatedTodos = addTodo(todos, todoInput.value, nextId);
  if (updatedTodos.length > todos.length) {
    nextId += 1;
  }
  todos = updatedTodos;
  todoInput.value = "";
  todoInput.focus();
  render();
});

// One listener on the list handles every item (event delegation),
// so listeners don't need to be re-attached after each render.
todoList.addEventListener("change", (event: Event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || !target.classList.contains("toggle-checkbox")) {
    return;
  }
  const id = findTodoId(target);
  if (id !== null) {
    todos = toggleTodo(todos, id);
    render();
  }
});

todoList.addEventListener("click", (event: MouseEvent) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement) || !target.classList.contains("delete-button")) {
    return;
  }
  const id = findTodoId(target);
  if (id !== null) {
    todos = deleteTodo(todos, id);
    render();
  }
});

clearCompletedButton.addEventListener("click", () => {
  todos = clearCompleted(todos);
  render();
});

render();
