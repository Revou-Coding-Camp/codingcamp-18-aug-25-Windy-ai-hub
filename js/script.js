// Elements
const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all");
const searchInput = document.getElementById("search-input");
const statusFilter = document.getElementById("status-filter");

const totalTasksEl = document.getElementById("total-tasks");
const completedTasksEl = document.getElementById("completed-tasks");
const pendingTasksEl = document.getElementById("pending-tasks");
const progressEl = document.getElementById("progress");
const progressbarFill = document.getElementById("progressbar-fill");

// Load tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ==== Render Tasks ====
function renderTasks() {
  todoList.innerHTML = "";
  const search = searchInput.value.toLowerCase();
  const filter = statusFilter.value;

  tasks
    .filter(task => task.text.toLowerCase().includes(search))
    .filter(task => {
      if (filter === "done") return task.done;
      if (filter === "pending") return !task.done;
      return true;
    })
    .forEach((task, i) => {
      const li = document.createElement("li");
      li.className = task.done ? "done" : "";
      li.innerHTML = `
        <span>${task.text} ${task.date ? `<small>(${task.date})</small>` : ""}</span>
        <div>
          <button onclick="toggleTask(${i})">✔</button>
          <button onclick="deleteTask(${i})">✖</button>
        </div>
      `;
      todoList.appendChild(li);
    });

  updateStats();
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ==== Add Task ====
form.addEventListener("submit", e => {
  e.preventDefault();
  const text = taskInput.value.trim();
  const date = dateInput.value;
  if (!text) return;

  tasks.push({ text, date, done: false });
  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
});

// ==== Toggle Task ====
function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

// ==== Delete Task ====
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// ==== Delete All ====
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
});

// ==== Search & Filter ====
searchInput.addEventListener("input", renderTasks);
statusFilter.addEventListener("change", renderTasks);

// ==== Stats ====
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.done).length;
  const pending = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  totalTasksEl.textContent = total;
  completedTasksEl.textContent = completed;
  pendingTasksEl.textContent = pending;
  progressEl.textContent = progress + "%";
  progressbarFill.style.width = progress + "%";
}

// ==== Theme Switcher ====
const themeBtn = document.getElementById("theme-btn");
const themeOptions = document.getElementById("theme-options");

themeBtn.addEventListener("click", () => {
  themeOptions.classList.toggle("hidden");
});

themeOptions.querySelectorAll("li").forEach(option => {
  option.addEventListener("click", () => {
    const theme = option.getAttribute("data-theme");
    document.body.className = theme;
    localStorage.setItem("theme", theme);
    themeOptions.classList.add("hidden");
  });
});

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.body.className = savedTheme;
}

// Init render
renderTasks();
