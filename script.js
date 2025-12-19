const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const filterBtns = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addTodo(text);
  input.value = "";
});

// Filter functionality
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Update current filter
    currentFilter = btn.dataset.filter;

    // Apply filter
    applyFilter();
  });
});

function applyFilter() {
  const todos = list.querySelectorAll(".todo-item");

  todos.forEach((todo) => {
    const isCompleted = todo.classList.contains("completed-item");

    switch (currentFilter) {
      case "all":
        todo.classList.remove("hidden");
        break;
      case "active":
        if (isCompleted) {
          todo.classList.add("hidden");
        } else {
          todo.classList.remove("hidden");
        }
        break;
      case "completed":
        if (isCompleted) {
          todo.classList.remove("hidden");
        } else {
          todo.classList.add("hidden");
        }
        break;
    }
  });
}

function addTodo(text) {
  const li = document.createElement("li");
  li.className = "todo-item";

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;

  const actions = document.createElement("div");
  actions.className = "todo-actions";

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  doneBtn.addEventListener("click", () => {
    span.classList.toggle("completed");
    li.classList.toggle("completed-item");
    applyFilter();
  });

  deleteBtn.addEventListener("click", () => {
    li.classList.add("removing");
    setTimeout(() => {
      li.remove();
    }, 300);
  });

  actions.appendChild(doneBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(actions);
  list.appendChild(li);
}
