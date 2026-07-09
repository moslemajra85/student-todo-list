# Keeping Todos In Sync With An Array

## Goal

The goal is to store todos inside a JavaScript array and keep the graphical user interface in sync with that array.

This is a small but important frontend idea:

> The array is the data. The HTML list is only a visual representation of that data.

When the array changes, we redraw the list.

## Current Problem

In the original implementation, the app creates and removes HTML elements directly.

For example:

```js
item.remove();
```

That removes the todo from the screen, but there is no JavaScript array remembering the todos.

This means the DOM is acting like the storage. For a very small app, that can work, but it becomes harder to manage when the app grows.

## Better Mental Model

Use this flow:

```text
User action -> update the todos array -> render the UI from the array
```

That means:

- When the user adds a todo, push a new object into the array.
- When the user completes a todo, update the matching object in the array.
- When the user deletes a todo, remove the matching object from the array.
- After every change, call `renderTodos()`.

## Step 1: Create The Todos Array

Add this near the top of `app.js`:

```js
let todos = [];
let nextTodoId = 1;
```

`todos` stores all todo items.

`nextTodoId` gives each todo a unique id. The id helps us know exactly which todo should be completed or deleted.

Each todo should look like this:

```js
{
  id: 1,
  text: "Study JavaScript",
  completed: false
}
```

## Step 2: Render The Todos

Create a function that draws the screen from the array:

```js
function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = "item";

    const span = document.createElement("span");
    span.textContent = todo.text;

    if (todo.completed) {
      span.classList.add("completed");
    }

    span.addEventListener("click", () => {
      toggleTodo(todo.id);
    });

    const icon = document.createElement("i");
    icon.classList.add("fa-solid", "fa-circle-xmark");

    icon.addEventListener("click", () => {
      deleteTodo(todo.id);
    });

    item.appendChild(span);
    item.appendChild(icon);
    list.appendChild(item);
  });
}
```

Important detail:

```js
list.innerHTML = "";
```

This clears the old UI before drawing the new UI. Without this line, every render would duplicate the todos on the screen.

## Step 3: Add A Todo To The Array

Instead of immediately creating an HTML element, create a todo object and push it into the array:

```js
function addTodo(todoText) {
  const newTodo = {
    id: nextTodoId,
    text: todoText,
    completed: false,
  };

  nextTodoId++;
  todos.push(newTodo);
  renderTodos();
  input.value = "";
}
```

Why this is better:

- The data is stored in one clear place.
- The UI is rebuilt from the data.
- Later, it becomes easier to save todos to `localStorage`, a database, or an API.

## Step 4: Toggle Completed State

When the user clicks the todo text, update the todo in the array:

```js
function toggleTodo(todoId) {
  todos = todos.map((todo) => {
    if (todo.id === todoId) {
      return {
        ...todo,
        completed: !todo.completed,
      };
    }

    return todo;
  });

  renderTodos();
}
```

`map()` creates a new array.

For the matching todo, we return a new object with the opposite `completed` value.

For every other todo, we return it unchanged.

## Step 5: Delete A Todo

When the user clicks the delete icon, remove that todo from the array:

```js
function deleteTodo(todoId) {
  todos = todos.filter((todo) => todo.id !== todoId);
  renderTodos();
}
```

`filter()` creates a new array that keeps only the todos whose id does not match the deleted todo.

## Step 6: Clean And Validate Input

Keep the input helper functions simple:

```js
function cleanUpText(text) {
  return text.trim();
}

function isValid(text) {
  return cleanUpText(text) !== "";
}
```

`trim()` removes extra spaces from the start and end.

An empty todo should not be added.

## Step 7: Handle The Add Button

```js
btn.addEventListener("click", () => {
  const text = cleanUpText(input.value);

  if (isValid(text)) {
    addTodo(text);
  }
});
```

The important order is:

1. Read the input.
2. Clean the text.
3. Check if it is valid.
4. Add it to the array.
5. Re-render the UI.

## Optional: Add Todos With Enter

This is a small user experience improvement:

```js
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    btn.click();
  }
});
```

This reuses the same button logic instead of writing the add logic twice.

## Full Example

```js
const input = document.getElementById("addInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("todos");

let todos = [];
let nextTodoId = 1;

function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = "item";

    const span = document.createElement("span");
    span.textContent = todo.text;

    if (todo.completed) {
      span.classList.add("completed");
    }

    span.addEventListener("click", () => {
      toggleTodo(todo.id);
    });

    const icon = document.createElement("i");
    icon.classList.add("fa-solid", "fa-circle-xmark");

    icon.addEventListener("click", () => {
      deleteTodo(todo.id);
    });

    item.appendChild(span);
    item.appendChild(icon);
    list.appendChild(item);
  });
}

function addTodo(todoText) {
  const newTodo = {
    id: nextTodoId,
    text: todoText,
    completed: false,
  };

  nextTodoId++;
  todos.push(newTodo);
  renderTodos();
  input.value = "";
}

function toggleTodo(todoId) {
  todos = todos.map((todo) => {
    if (todo.id === todoId) {
      return {
        ...todo,
        completed: !todo.completed,
      };
    }

    return todo;
  });

  renderTodos();
}

function deleteTodo(todoId) {
  todos = todos.filter((todo) => todo.id !== todoId);
  renderTodos();
}

function cleanUpText(text) {
  return text.trim();
}

function isValid(text) {
  return cleanUpText(text) !== "";
}

btn.addEventListener("click", () => {
  const text = cleanUpText(input.value);

  if (isValid(text)) {
    addTodo(text);
  }
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    btn.click();
  }
});
```

## What The Student Should Remember

The key idea is:

```text
Do not manually keep many DOM elements as your main data.
Keep the data in an array, then render the DOM from that array.
```

This pattern is the foundation of modern frontend development.

Frameworks like React and Vue use the same idea, but they automate much of the rendering work.

## Practice Challenge

After reproducing this solution, try adding one small feature:

- Show the total number of todos.
- Show the number of completed todos.
- Add a button that clears all completed todos.
- Save the array to `localStorage` so todos remain after refreshing the page.

Start with one feature only. Keep the same rule:

```text
Update the array first, then render the UI.
```
