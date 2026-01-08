import { Task, TaskManager } from "./taskManager.js";
import { fetchTasks } from "./api.js";

const loadBtn = document.getElementById("loadTasksBtn");
const statusMessage = document.getElementById("statusMessage");
const taskList = document.getElementById("taskList");

const manager = new TaskManager();

function renderTasks() {
  // Clear container
  taskList.innerHTML = "";

  manager.tasks.forEach((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");
    if (task.completed) taskDiv.classList.add("completed");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      manager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      manager.removeTask(task.id);
      renderTasks();
    });

    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(toggleBtn);
    taskDiv.appendChild(deleteBtn);

    taskList.appendChild(taskDiv);
  });
}

loadBtn.addEventListener("click", async () => {
  statusMessage.textContent = "Loading tasks...";

  try {
    const raw = await fetchTasks();

    // JSON requirement
    const json = JSON.stringify(raw);
    const parsed = JSON.parse(json);

    const taskInstances = parsed.map(
      (t) => new Task(t.id, t.title, t.completed)
    );

    manager.setTasks(taskInstances);
    renderTasks();
    statusMessage.textContent = "";
  } catch (err) {
    statusMessage.textContent = "Error loading tasks.";
  }
});