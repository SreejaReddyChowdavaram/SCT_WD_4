// ================================
// INITIAL SETUP
// ================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskHour = document.getElementById("taskHour");
const taskMinute = document.getElementById("taskMinute");
const taskPeriod = document.getElementById("taskPeriod");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const filterButtons = document.querySelectorAll(".filter");

// ================================
// DISABLE PAST DATES
// ================================

const today = new Date().toISOString().split("T")[0];
taskDate.setAttribute("min", today);

// ================================
// POPULATE HOURS (01–12)
// ================================

for (let i = 1; i <= 12; i++) {
  let option = document.createElement("option");
  option.value = i < 10 ? "0" + i : i;
  option.text = option.value;
  taskHour.appendChild(option);
}

// ================================
// POPULATE MINUTES (00–59)
// ================================

for (let i = 0; i < 60; i++) {
  let option = document.createElement("option");
  option.value = i < 10 ? "0" + i : i;
  option.text = option.value;
  taskMinute.appendChild(option);
}

// ================================
// EVENT LISTENERS
// ================================

addBtn.addEventListener("click", addTask);

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// ================================
// SAVE TO LOCAL STORAGE
// ================================

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ================================
// ADD TASK
// ================================

function addTask() {

  if (!taskInput.value.trim()) {
    alert("Please enter a task.");
    return;
  }

  if (!taskDate.value) {
    alert("Please select a date.");
    return;
  }

  if (taskDate.value < today) {
    alert("You cannot select a past date.");
    return;
  }

  const time = `${taskHour.value}:${taskMinute.value} ${taskPeriod.value}`;

  tasks.push({
    text: taskInput.value.trim(),
    date: taskDate.value,
    time: time,
    completed: false
  });

  taskInput.value = "";
  taskDate.value = "";

  saveTasks();
  renderTasks();
}

// ================================
// RENDER TASKS WITH FILTER
// ================================

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";

    if (task.completed) {
      div.classList.add("completed");
    }

    div.innerHTML = `
      <div>
        <strong>${task.text}</strong>
        <small>${formatDate(task.date)} ${task.time}</small>
      </div>
      <div class="actions">
        <button class="complete" onclick="toggleComplete(${index})">✓</button>
        <button class="edit" onclick="editTask(${index})">Edit</button>
        <button class="delete" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;

    taskList.appendChild(div);
  });
}

// ================================
// FORMAT DATE (Cleaner Look)
// ================================

function formatDate(dateString) {
  const options = { year: "numeric", month: "short", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

// ================================
// TOGGLE COMPLETE
// ================================

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// ================================
// DELETE TASK
// ================================

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// ================================
// EDIT TASK
// ================================

function editTask(index) {
  const newText = prompt("Edit Task:", tasks[index].text);

  if (newText && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveTasks();
    renderTasks();
  }
}

// ================================
// INITIAL RENDER
// ================================

renderTasks();