const allFilter = document.querySelector(".all");
const completedFilter = document.querySelector(".completed");
const activeFilter = document.querySelector(".active");
const todoList = document.querySelector(".todo-list");
const todoInput = document.querySelector(".text-box");
const todoFilters = document.querySelector(".filter-list");
const clearLocal = document.querySelector(".clear-local");

const DEFAULT_STATE = {
  todos: [],
  filter: "all",
  editingId: null,
};

let state;

console.log(localStorage.getItem("todos"));

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

function addTodo(todo) {
  const todoDiv = document.createElement("div");
  const checkbox = document.createElement("input");
  const text = document.createElement("p");
  const deleteBtn = document.createElement("button");
  const editBtn = document.createElement("button");

  todoDiv.classList.add("todo-item");
  todoDiv.dataset.id = todo.id;

  text.innerText = todo.text;
  deleteBtn.innerText = "❌";
  deleteBtn.classList.add("delete-btn");
  editBtn.classList.add("edit-btn");
  editBtn.innerText = "✏️";

  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;

  todoDiv.append(checkbox, text, editBtn, deleteBtn);
  todoList.append(todoDiv);
}

const renderTodos = (setLocal = true) => {
  console.log({ state });
  todoList.innerHTML = "";
  state.todos.forEach((todo) => {
    if (
      state.filter === "all" ||
      (state.filter === "completed" && todo.completed) ||
      (state.filter === "active" && !todo.completed)
    ) {
      addTodo(todo);
    }
  });

  if (setLocal) localStorage.setItem("todos", JSON.stringify(state));
};

document
  .querySelector(".todo-edit")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const todoText = todoInput.value.trim();
    if (todoText && state.editingId) {
      const todo = state.todos.find((todo) => todo.id === state.editingId);
      if (todo) {
        todo.text = todoText;
        state.editingId = null;
      }
    } else if (todoText) {
      state.todos.push({ text: todoText, id: uid(), completed: false });
    }
    todoInput.value = "";
    renderTodos();
    // remove focus
    todoInput.blur();
  });

todoList.addEventListener("click", function (event) {
  const buttonTarget = event.target.closest("button");
  const inputTarget = event.target.closest("input");
  if (buttonTarget) {
    const todoId = buttonTarget.closest(".todo-item").dataset.id;

    if (buttonTarget.classList.contains("delete-btn")) {
      state.todos = state.todos.filter((todo) => todo.id !== todoId);
      state.editingId = null;
      todoInput.value = "";
      renderTodos();
    } else if (buttonTarget.classList.contains("edit-btn")) {
      const todo = state.todos.find((todo) => todo.id === todoId);
      todoInput.value = todo.text;
      state.editingId = todo.id;
      todoInput.focus();
    }
  } else if (inputTarget) {
    const todoId = inputTarget.closest(".todo-item").dataset.id;
    const todo = state.todos.find((todo) => todo.id === todoId);
    todo.completed = inputTarget.checked;
    renderTodos();
  }
});

todoFilters.addEventListener("click", function (event) {
  const filter = event.target.closest("button");
  if (!filter) return;

  todoFilters.querySelectorAll("button").forEach((btn) => {
    btn.classList.remove("active-filter");
  });
  if (filter.classList.contains("all")) {
    state.filter = "all";
  } else if (filter.classList.contains("completed")) {
    state.filter = "completed";
  } else if (filter.classList.contains("active")) {
    state.filter = "active";
  }
  filter.classList.add("active-filter");
  renderTodos();
});

clearLocal.addEventListener("click", function () {
  localStorage.removeItem("todos");
  state = { ...DEFAULT_STATE };
  renderTodos(false);
});

document.addEventListener("DOMContentLoaded", function () {
  state = JSON.parse(localStorage.getItem("todos")) || DEFAULT_STATE;
  document.querySelector(".all").classList.add("active-filter");
  renderTodos();
});
