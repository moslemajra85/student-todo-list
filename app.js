const input = document.getElementById("addInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("todos");
const allBtn = document.getElementById("all");
const activeBtn = document.getElementById("active");
const completeBtn = document.getElementById("complete");

const TODOSKEY = "todos";
function loadTodos() {
  const loadedTodos = JSON.parse(localStorage.getItem(TODOSKEY));

  if (Array.isArray(loadedTodos)) {
    return loadedTodos;
  } else {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(TODOSKEY, JSON.stringify(todos));
}

let todos = loadTodos();
console.log(todos);

let id = 1;
("Buy a  Milk");
function addTodo(todoText) {
  const newTodo = {
    id: id,
    content: todoText,
    completed: false,
  };

  id++; //id = id +1

  todos.push(newTodo);

  saveTodos();
  renderTodos(todos);

  input.value = "";
}

function removeTodo(todoId) {
  todos = todos.filter((todo) => todo.id !== todoId);
  saveTodos();
  renderTodos(todos);
}

function toggleTodo(todoId) {
  const todo = todos.find((todo) => todo.id === todoId);
  if (todo === undefined) {
    return;
  }

  todo.completed = !todo.completed;
  saveTodos();
  renderTodos(todos);
  console.log(todos);
}

function filterBy(criteria, data) {
  return data.filter(criteria);
}

function selectFilter(selectedButton) {
  [allBtn, activeBtn, completeBtn].forEach((button) => {
    button.classList.toggle("selected", button === selectedButton);
  });
}

function renderTodos(itemsToRender) {
  list.innerHTML = "";

  itemsToRender.forEach((todo) => {
    const item = document.createElement("li");
    item.classList.add("item");

    // create span
    const span = document.createElement("span");
    span.textContent = todo.content;

    if (todo.completed) {
      // show a line through
      span.classList.add("completed");
    }

    span.addEventListener("click", () => {
      toggleTodo(todo.id);
    });

    // create icon
    const icon = document.createElement("i");
    icon.classList.add("fa-solid");
    icon.classList.add("fa-circle-xmark");

    // append the icon  and the span inside the li
    item.appendChild(span);
    item.appendChild(icon);

    icon.addEventListener("click", () => {
      item.remove();
      removeTodo(todo.id);
    });
    // append the item to the list

    list.appendChild(item);
  });
}

function cleanUpText(text) {
  return text.trim();
}

function isValid(text) {
  if (text === "") return false;
  else {
    return true;
  }
}

removeTodo(todos);
btn.addEventListener("click", () => {
  if (isValid(input.value)) {
    const text = cleanUpText(input.value);
    addTodo(text);
  } else {
    return;
  }
});

activeBtn.addEventListener("click", () => {
  const filtered = filterBy((todo) => todo.completed === false, todos);
  renderTodos(filtered);
  selectFilter(activeBtn);
});

completeBtn.addEventListener("click", () => {
  const filtered = filterBy((todo) => todo.completed === true, todos);
  renderTodos(filtered);
  selectFilter(completeBtn);
});

allBtn.addEventListener("click", () => {
  renderTodos(todos);
  selectFilter(allBtn);
});
