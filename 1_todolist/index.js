document.addEventListener('DOMContentLoaded', function() {
  const todoForm = document.querySelector(".todo-form");
  const todoList = document.querySelector(".todo-list");
  const submitBtn = document.querySelector(".submit-btn");
  const inputBox = document.querySelector(".inputBox");

  let editMode = false;
  let editingTodo = null;

  todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = inputBox.value.trim();
    console.log(text)
    if (!text) {
      alert("Please enter valid todo content");
    } else {
      // add todo
      if (!editMode) {
        addTodoItem(text);
        inputBox.value = "";
      } else {
        editingTodo.firstElementChild.innerText = text;
        editingTodo = null;
        editMode = false;
        submitBtn.innerText = "Add TODO";
        inputBox.value = "";
      }
    }
  });

  todoList.addEventListener('click', function(event) {
    const todoItem = event.target.closest('li');

    if (!todoItem || !event.target.closest('button')) return;

    const action = event.target.closest('button').id;

    if (action === 'edit-btn') {
      inputBox.value = todoItem.firstElementChild.innerText;
      inputBox.focus();
      submitBtn.innerText = "Update TODO";
      editMode = true;
      editingTodo = todoItem;
    } else if (action === 'delete-btn') {
      if (editMode && editingTodo === todoItem) {
        editMode = false;
        editingTodo = null;
        submitBtn.innerText = "Add TODO";
        inputBox.value = "";
      }
      todoItem.remove();
    }
  })

  function addTodoItem(todoText) {
    const li = document.createElement("li");
    const editBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");
    li.innerHTML = `<span>${todoText}</span>`;
    editBtn.innerText = "✏️";
    editBtn.id = "edit-btn";
    deleteBtn.innerText = "❌";
    deleteBtn.id = "delete-btn";

    li.append(editBtn);
    li.append(deleteBtn);

    todoList.append(li);
  }
})
