// Todos are kept in memory only; each todo is { id, text, completed }.
let todos = [];
let nextId = 1;

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");
const todoCount = document.getElementById("todo-count");
const clearCompletedButton = document.getElementById("clear-completed");

function addTodo(text) {
  const trimmedText = text.trim();
  if (trimmedText === "") {
    return;
  }
  todos.push({ id: nextId, text: trimmedText, completed: false });
  nextId += 1;
}

function toggleTodo(id) {
  const todo = todos.find((item) => item.id === id);
  if (todo) {
    todo.completed = !todo.completed;
  }
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
}

function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed);
}

function createTodoElement(todo) {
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

function render() {
  todoList.replaceChildren(...todos.map(createTodoElement));

  const remainingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - remainingCount;

  emptyMessage.hidden = todos.length > 0;
  todoCount.textContent = `${remainingCount} item${remainingCount === 1 ? "" : "s"} left`;
  clearCompletedButton.disabled = completedCount === 0;
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = "";
  todoInput.focus();
  render();
});

// One listener on the list handles every item (event delegation),
// so listeners don't need to be re-attached after each render.
todoList.addEventListener("change", (event) => {
  if (!event.target.classList.contains("toggle-checkbox")) {
    return;
  }
  const id = Number(event.target.closest(".todo-item").dataset.id);
  toggleTodo(id);
  render();
});

todoList.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-button")) {
    return;
  }
  const id = Number(event.target.closest(".todo-item").dataset.id);
  deleteTodo(id);
  render();
});

clearCompletedButton.addEventListener("click", () => {
  clearCompleted();
  render();
});

render();
