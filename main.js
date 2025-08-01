let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ✅ Load tasks from API + LocalStorage
document.addEventListener("DOMContentLoaded", () => {
  loadUsername();
  fetchTasksFromAPI(); // 🔹 Fetch tasks from JSONPlaceholder
  loadTasks();
  document.getElementById("sortBtn").addEventListener("click", sortTasks);
  document.getElementById("filterSelect").addEventListener("change", filterTasks);
});

// ✅ Show username in navbar
function loadUsername() {
  const username = localStorage.getItem("username");
  if (!username) {
    window.location.href = "index.html"; // Redirect if no user
  } else {
    const navbarBrand = document.querySelector(".navbar-brand");
    navbarBrand.textContent = `📋 My To-Do App | Welcome, ${username}`;
  }
}

// ✅ Logout
function logout() {
  localStorage.removeItem("username");
  window.location.href = "index.html";
}

// ✅ Fetch tasks from JSONPlaceholder API
function fetchTasksFromAPI() {
  fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
    .then((res) => res.json())
    .then((data) => {
      // Convert API tasks to our task format
      const apiTasks = data.map((item) => ({
        id: Date.now() + Math.random(),
        task: item.title,
        date: new Date().toISOString().split("T")[0], // Default today's date
        time: "12:00", // Default time
        priority: "Medium", // Default priority
        completed: item.completed,
      }));

      // If no tasks saved locally, use API tasks
      if (tasks.length === 0) {
        tasks = apiTasks;
        saveTasks();
        loadTasks();
      }
    })
    .catch((err) => console.error("API Fetch Error:", err));
}

// ✅ Add Task
function addTask() {
  const taskInput = document.getElementById("taskInput").value.trim();
  const dateInput = document.getElementById("dateInput").value;
  const timeInput = document.getElementById("timeInput").value;
  const priorityInput = document.getElementById("priorityInput").value;

  if (!taskInput || !dateInput || !timeInput) {
    alert("Please fill all fields!");
    return;
  }

  const newTask = {
    id: Date.now(),
    task: taskInput,
    date: dateInput,
    time: timeInput,
    priority: priorityInput,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  loadTasks();

  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";
  document.getElementById("timeInput").value = "";
}

// ✅ Save to LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ✅ Load Tasks
function loadTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((t) => createTaskItem(t, taskList));
}

// ✅ Create Task Item
function createTaskItem(task, parent) {
  const li = document.createElement("li");
  li.className =
    "list-group-item d-flex justify-content-between align-items-center";

  li.innerHTML = `
    <div>
      <strong>${task.task}</strong> - ${task.date} ${task.time} 
      <span class="badge bg-${
        task.priority === "High"
          ? "danger"
          : task.priority === "Medium"
          ? "warning"
          : "secondary"
      }">${task.priority}</span>
    </div>
    <div>
      <button class="btn btn-success btn-sm me-2" onclick="toggleTask(${task.id})">
        ${task.completed ? "Undo" : "Done"}
      </button>
      <button class="btn btn-danger btn-sm" onclick="deleteTask(${task.id})">❌</button>
    </div>
  `;

  if (task.completed) li.style.textDecoration = "line-through";
  parent.appendChild(li);
}

// ✅ Toggle Complete
function toggleTask(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  loadTasks();
}

// ✅ Delete Task
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  loadTasks();
}

// ✅ Sort Tasks by Date
function sortTasks() {
  tasks.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveTasks();
  loadTasks();
}

// ✅ Filter Tasks
function filterTasks() {
  const filter = document.getElementById("filterSelect").value;
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((t) => {
    if (
      filter === "all" ||
      (filter === "pending" && !t.completed) ||
      (filter === "completed" && t.completed)
    ) {
      createTaskItem(t, taskList);
    }
  });
}
