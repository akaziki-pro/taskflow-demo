// HTML Elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const clearBtn = document.getElementById("clearBtn");
const emptyMessage = document.getElementById("emptyMessage");
const filters = document.querySelectorAll(".filters button");

const themeBtn = document.getElementById("themeBtn");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const completedCounter = document.getElementById("completedCounter");

// Default Tasks
const defaultTasks = [
    { text: "Learn HTML and CSS", completed: false },
    { text: "Practice JavaScript", completed: false },
    { text: "Push project to GitHub", completed: false }
];

let tasks = JSON.parse(localStorage.getItem("tasks"))
    ?? defaultTasks;

let currentFilter = "all";

// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (currentFilter === "pending" && task.completed) {
            return;
        }

        if (currentFilter === "completed" && !task.completed) {
            return;
        }

        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        const span = document.createElement("span");
        const editBtn = document.createElement("button");
        const deleteBtn = document.createElement("button");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", task.text);

        span.textContent = task.text;

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        if (task.completed) {
            li.classList.add("completed");
        }

        checkbox.addEventListener("change", () => {
            toggleTask(index);
        });

        editBtn.addEventListener("click", () => {
            editTask(index);
        });

        deleteBtn.addEventListener("click", () => {
            deleteTask(index);
        });

        li.append(checkbox, span, editBtn, deleteBtn);

        taskList.appendChild(li);
    });

    emptyMessage.hidden = taskList.children.length > 0;

    updateCounter();
    updateProgress();
}

// Add Task
function addTask(event) {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    setFilter("all");

    taskInput.focus();
}

// Edit Task
function editTask(index) {
    const newText = prompt(
        "Edit your task:",
        tasks[index].text
    );

    if (newText === null) {
        return;
    }

    if (!newText.trim() || newText.trim().length > 150) {
        alert("Enter a task between 1 and 150 characters.");
        return;
    }

    tasks[index].text = newText.trim();

    saveTasks();
    renderTasks();
}

// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

// Toggle Task
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}

// Update Counter
function updateCounter() {
    const remaining = tasks.filter(
        task => !task.completed
    ).length;

    taskCounter.textContent =
        `${remaining} task${remaining === 1 ? "" : "s"} remaining`;
}

// Update Progress
function updateProgress() {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressFill.style.width = `${percentage}%`;

    progressText.textContent = `${percentage}%`;

    completedCounter.textContent =
        `${completed} of ${total} tasks completed`;
}

// Filter Tasks
function setFilter(filter) {
    currentFilter = filter;

    filters.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === filter
        );
    });

    renderTasks();
}

filters.forEach(button => {
    button.addEventListener("click", () => {
        setFilter(button.dataset.filter);
    });
});

// Clear Completed
clearBtn.addEventListener("click", () => {
    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});

// Apply Theme
function applyTheme(theme) {
    document.body.classList.toggle(
        "light-mode",
        theme === "light"
    );

    themeBtn.textContent =
        theme === "light" ? "Dark Mode" : "Light Mode";
}

// Toggle Theme
themeBtn.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light-mode");

    const theme = isLight ? "dark" : "light";

    localStorage.setItem("theme", theme);

    applyTheme(theme);
});

// Initialize
taskForm.addEventListener("submit", addTask);

applyTheme(localStorage.getItem("theme") || "dark");

renderTasks();

