const input = document.getElementById("addInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("todos");

let todos = [];
let id = 1;
("Buy a  Milk");
function addTodo(todoText) {
  const newTodo = {
    id: id,
    content: todoText,
    completetd: false,
  };

  id++; //id = id +1

  todos.push(newTodo);

  renderTodos();

  input.value = "";
}

function removeTodo(todoId) {
  todos = todos.filter((todo) => todo.id !== todoId);
  renderTodos();
}

function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.class = item;

    // create span
    const span = document.createElement("span");
    span.textContent = todo.content;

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

btn.addEventListener("click", () => {
  if (isValid(input.value)) {
    const text = cleanUpText(input.value);
    addTodo(text);
  } else {
    return;
  }
  console.log(todos);
});
