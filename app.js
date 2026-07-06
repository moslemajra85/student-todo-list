const input = document.getElementById("addInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("todos");

function addTodo(todoText) {
  // create li element
  const item = document.createElement("li");
  item.className = "item";

  //create span element
  const span = document.createElement("span");
  span.textContent = todoText;

  span.addEventListener("click", () => {
    if (span.classList.contains("completed")) {
      span.classList.remove("completed");
    } else {
      span.classList.add("completed");
    }
  });

  // create icon
  const icon = document.createElement("i");
  icon.classList.add("fa-solid", "fa-circle-xmark");

  icon.addEventListener("click", () => {
    item.remove();
  });

  // append span and the icon into li
  item.appendChild(span);
  item.appendChild(icon);

  // append the newly created item to the todos list
  list.appendChild(item);

  input.value = "";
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
});
