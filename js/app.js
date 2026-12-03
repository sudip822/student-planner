
// =====================================
// STUDENT PLANNER - MAIN JAVASCRIPT
// =====================================


// 1. LOGIN AND PAGE PROTECTION

const DEMO_EMAIL = "test@email.com";
const DEMO_PASSWORD = "test";

function isLoggedIn() {
    return sessionStorage.getItem("loggedIn") === "true" ||
           localStorage.getItem("rememberedLogin") === "true";
}

function logout() {
    sessionStorage.removeItem("loggedIn");
    localStorage.removeItem("rememberedLogin");
    window.location.href = "login.html";
}

const currentPage = window.location.pathname.split("/").pop();

if (currentPage !== "login.html" && !isLoggedIn()) {
    window.location.replace("login.html");
}


// Login form

const loginForm = document.getElementById("loginForm");
const togglePasswordBtn = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePasswordBtn.addEventListener("click", function() {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
})


if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const remember = document.getElementById("remember").checked;

        if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {

            if (remember) {
                localStorage.setItem("rememberedLogin", "true");
            } else {
                sessionStorage.setItem("loggedIn", "true");
            }

            window.location.href = "index.html";

        } else {

            document.getElementById("loginMessage").textContent =
                "Invalid email or password!";

        }

    });

}


// =====================================
// 2. TASK MANAGEMENT
// =====================================


// Get saved tasks

let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}


// Add task

const taskForm = document.getElementById("taskForm");

if (taskForm) {

    taskForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const title = document.getElementById("taskTitle").value.trim();
        const description = document.getElementById("taskDescription").value.trim();
        const date = document.getElementById("taskDate").value;

        tasks.push({
            id: Date.now(),
            title: title,
            description: description,
            date: date,
            completed: false
        });

        saveTasks();
        displayTasks();

        taskForm.reset();

    });

}


// Display tasks

function displayTasks() {

    const taskList = document.getElementById("taskList");

    if (!taskList) return;

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.textContent = "No tasks available. Add your first task!";
        return;
    }

    tasks.forEach(function(task) {

        const item = document.createElement("div");

        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "No description";

        const date = document.createElement("p");
        date.textContent = "Due: " + task.date;

        const status = document.createElement("p");
        status.textContent = task.completed ? "Completed" : "Pending";

        info.append(title, description, date, status);


        const actions = document.createElement("div");
        actions.className = "task-actions";


        // Complete button

        const completeBtn = document.createElement("button");

        completeBtn.className = "complete-btn";

        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function() {

            task.completed = !task.completed;

            saveTasks();
            displayTasks();

        });


        // Edit button

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "complete-btn";

        editBtn.addEventListener("click", function() {

            const newTitle = prompt("Enter new task title:", task.title);

            if (newTitle === null || newTitle.trim() === "") return;

            task.title = newTitle.trim();

            saveTasks();
            displayTasks();

        });


        // Delete button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            if (confirm("Are you sure you want to delete this task?")) {

                tasks = tasks.filter(function(t) {
                    return t.id !== task.id;
                });

                saveTasks();
                displayTasks();

            }

        });


        actions.append(completeBtn, editBtn, deleteBtn);

        item.append(info, actions);

        taskList.appendChild(item);

    });

}


// =====================================
// 3. TIMETABLE MANAGEMENT
// =====================================


let schedules = JSON.parse(
    localStorage.getItem("studentSchedules")
) || [];

function saveSchedules() {
    localStorage.setItem(
        "studentSchedules",
        JSON.stringify(schedules)
    );
}


// Add schedule

const scheduleForm = document.getElementById("scheduleForm");

if (scheduleForm) {

    scheduleForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const subject = document.getElementById("subject").value.trim();
        const day = document.getElementById("day").value;
        const start = document.getElementById("startTime").value;
        const end = document.getElementById("endTime").value;

        if (end <= start) {
            alert("End time must be later than start time.");
            return;
        }

        schedules.push({
            id: Date.now(),
            subject: subject,
            day: day,
            start: start,
            end: end
        });

        saveSchedules();
        displaySchedules();

        scheduleForm.reset();

    });

}


// Display timetable

function displaySchedules() {

    const scheduleList = document.getElementById("scheduleList");

    if (!scheduleList) return;

    scheduleList.innerHTML = "";

    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    const sortedSchedules = [...schedules].sort(function(a, b) {

        const dayDifference = days.indexOf(a.day) - days.indexOf(b.day);

        return dayDifference || a.start.localeCompare(b.start);

    });


    if (sortedSchedules.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No study schedule added yet.";

        row.appendChild(cell);
        scheduleList.appendChild(row);

        return;
    }


    sortedSchedules.forEach(function(schedule) {

        const row = document.createElement("tr");

        const values = [
            schedule.day,
            schedule.subject,
            schedule.start,
            schedule.end
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });


        const actionCell = document.createElement("td");

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            schedules = schedules.filter(function(s) {
                return s.id !== schedule.id;
            });

            saveSchedules();
            displaySchedules();

        });

        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);

        scheduleList.appendChild(row);

    });

}


// =====================================
// 4. HOME PAGE DASHBOARD
// =====================================


function updateDashboard() {

    const total = document.getElementById("totalTasks");
    const completed = document.getElementById("completedTasks");
    const pending = document.getElementById("pendingTasks");

    if (!total) return;

    const completedCount = tasks.filter(function(task) {
        return task.completed;
    }).length;

    total.textContent = tasks.length;

    completed.textContent = completedCount;

    pending.textContent = tasks.length - completedCount;


    // Upcoming tasks

    const upcoming = document.getElementById("upcomingTasks");

    if (upcoming) {

        upcoming.innerHTML = "";

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const upcomingTasks = tasks
            .filter(function(task) {

                const dueDate = new Date(task.date + "T00:00:00");

                return !task.completed && dueDate >= today;

            })
            .sort(function(a, b) {
                return a.date.localeCompare(b.date);
            })
            .slice(0, 5);


        if (upcomingTasks.length === 0) {

            upcoming.textContent = "No upcoming tasks.";

        } else {

            upcomingTasks.forEach(function(task) {

                const item = document.createElement("p");

                item.textContent = task.title + " - " + task.date;

                item.style.padding = "10px";

                upcoming.appendChild(item);

            });

        }

    }

}


// =====================================
// 5. INITIALIZE PAGE
// =====================================


displayTasks();

displaySchedules();

updateDashboard();
