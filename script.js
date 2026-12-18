
// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const subject = document.getElementById("subject");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");

// Load saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Current task filter
let currentFilter = "all";

// Save tasks in Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const task = {
        id: Date.now(),
        title: taskTitle.value.trim(),
        subject: subject.value.trim(),
        date: dueDate.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    displayTasks();
    updateDashboard();

    taskForm.reset();
});

// Display tasks

function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }
    else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(function(task) {
        const taskCard = document.createElement("div");

        taskCard.className = "task-card";

        taskCard.innerHTML = `
            <h3>${task.title}</h3>
            <p>Subject: ${task.subject}</p>
            <p>Due Date: ${task.date}</p>

            <button onclick="completeTask(${task.id})">
                ${task.completed ? "Mark Pending" : "Mark Complete"}
            </button>

            <button onclick="editTask(${task.id})">
                Edit
            </button>

            <button onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(taskCard);
    });

    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<p>No tasks found.</p>";
    }
}


// Mark task as completed or pending
function completeTask(id) {
    tasks = tasks.map(function(task) {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    displayTasks();
    updateDashboard();
}

function editTask(id) {
    const task = tasks.find(function(task) {
        return task.id === id;
    });

    if (task) {
        const newTitle = prompt("Enter new task name:", task.title);

        if (newTitle === null) return;

        const newSubject = prompt("Enter new subject:", task.subject);

        if (newSubject === null) return;

        const newDate = prompt("Enter new due date (YYYY-MM-DD):", task.date);

        if (newDate === null) return;

        if (
            newTitle.trim() === "" ||
            newSubject.trim() === "" ||
            newDate.trim() === ""
        ) {
            alert("Please enter all task details.");
            return;
        }

        task.title = newTitle.trim();
        task.subject = newSubject.trim();
        task.date = newDate.trim();

        saveTasks();
        displayTasks();
        updateDashboard();

        alert("Task updated successfully!");
    }
}

// Delete a task
function deleteTask(id) {
    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();
    displayTasks();
    updateDashboard();
}

// Filter tasks
function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

// Update dashboard statistics and progress
function updateDashboard() {
    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";
}

// Display saved tasks when the page opens
displayTasks();
updateDashboard();
