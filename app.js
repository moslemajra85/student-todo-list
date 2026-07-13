const STORAGE_KEY = "student-todo-list.tasks";

const form = document.querySelector("#todoForm");
const input = document.querySelector("#addInput");
const list = document.querySelector("#todos");
const taskCount = document.querySelector("#taskCount");
const emptyState = document.querySelector("#emptyState");
const statusMessage = document.querySelector("#statusMessage");
const clearCompletedButton = document.querySelector("#clearCompleted");
const filterButtons = [...document.querySelectorAll("[data-filter]")];

let todos = loadTodos();
let currentFilter = "all";

function loadTodos() {
  try {
    const savedTodos = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTodos) ? savedTodos : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function createTodo(text) {
  return {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
  };
}

function getVisibleTodos() {
  if (currentFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }

  if (currentFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }

  return todos;
}

function updateTodos(nextTodos, announcement) {
  todos = nextTodos;
  saveTodos();
  render();
  statusMessage.textContent = announcement;
}

function renderTodo(todo) {
  const item = document.createElement("li");
  item.className = "todo-item";

  const label = document.createElement("label");
  label.className = "todo-label";

  const checkbox = document.createElement("input");
  checkbox.className = "todo-checkbox";
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.addEventListener("change", () => toggleTodo(todo.id));

  const text = document.createElement("span");
  text.className = "todo-text";
  text.textContent = todo.text;

  const removeButton = document.createElement("button");
  removeButton.className = "delete-button";
  removeButton.type = "button";
  removeButton.setAttribute("aria-label", `Delete ${todo.text}`);
  removeButton.textContent = "Delete";
  removeButton.addEventListener("click", () => removeTodo(todo.id));

  label.append(checkbox, text);
  item.append(label, removeButton);
  return item;
}

function render() {
  const visibleTodos = getVisibleTodos();
  list.replaceChildren(...visibleTodos.map(renderTodo));

  const activeCount = todos.filter((todo) => !todo.completed).length;
  taskCount.textContent = `${activeCount} ${activeCount === 1 ? "task" : "tasks"} left`;
  emptyState.hidden = visibleTodos.length > 0;
  clearCompletedButton.hidden = !todos.some((todo) => todo.completed);

  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function addTodo(text) {
  const todo = createTodo(text);
  updateTodos([...todos, todo], `Added ${todo.text}`);
}

function toggleTodo(todoId) {
  let changedTodo;
  const nextTodos = todos.map((todo) => {
    if (todo.id !== todoId) return todo;
    changedTodo = { ...todo, completed: !todo.completed };
    return changedTodo;
  });

  if (!changedTodo) return;
  const action = changedTodo.completed ? "Completed" : "Reopened";
  updateTodos(nextTodos, `${action} ${changedTodo.text}`);
}

function removeTodo(todoId) {
  const todo = todos.find((item) => item.id === todoId);
  if (!todo) return;
  updateTodos(
    todos.filter((item) => item.id !== todoId),
    `Deleted ${todo.text}`,
  );
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addTodo(text);
  form.reset();
  input.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener("click", () => {
  const completedCount = todos.filter((todo) => todo.completed).length;
  updateTodos(
    todos.filter((todo) => !todo.completed),
    `Cleared ${completedCount} completed ${completedCount === 1 ? "task" : "tasks"}`,
  );
});

render();
