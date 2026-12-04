
// =====================================
// STUDENT PLANNER - MAIN JAVASCRIPT
// =====================================


// 1. LOGIN AND PAGE PROTECTION

const DEMO_EMAIL = "test@email.com";
const DEMO_PASSWORD = "test";

function isLoggedIn() {
    return (
        sessionStorage.getItem("loggedIn") === "true" ||
        localStorage.getItem("rememberedLogin") === "true"
    );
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


// 2. PASSWORD VISIBILITY

const loginForm = document.getElementById("loginForm");
const togglePasswordBtn = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

if (togglePasswordBtn && passwordInput) {

    togglePasswordBtn.addEventListener("click", function () {

        const type =
            passwordInput.type === "password" ? "text" : "password";

        passwordInput.type = type;

    });

}


// 3. LOGIN SYSTEM

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const remember = document.getElementById("remember").checked;

        if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {

            if (remember) {
                localStorage.setItem("rememberedLogin", "true");
                sessionStorage.removeItem("loggedIn");
            } else {
                sessionStorage.setItem("loggedIn", "true");
                localStorage.removeItem("rememberedLogin");
            }

            window.location.href = "index.html";

        } else {

            document.getElementById("loginMessage").textContent =
                "Invalid email or password!";

        }

    });

}


// 4. LOCAL STORAGE FUNCTIONS

function loadSavedArray(key) {

    try {

        const savedData = localStorage.getItem(key);

        if (!savedData) {
            return [];
        }

        const parsedData = JSON.parse(savedData);

        return Array.isArray(parsedData) ? parsedData : [];

    } catch (error) {

        console.error("Storage loading error:", error);

        return [];

    }

}


function saveArray(key, data) {

    try {

        localStorage.setItem(key, JSON.stringify(data));

        console.log(key + " saved successfully!");

        return true;

    } catch (error) {

        console.error("Storage saving error:", error);

        alert(
            "Unable to save data. Please check your browser storage settings."
        );

        return false;

    }

}


// 5. TASK MANAGEMENT

let tasks = loadSavedArray("studentTasks");


function saveTasks() {

    return saveArray("studentTasks", tasks);

}


// ADD TASK

const taskForm = document.getElementById("taskForm");

if (taskForm) {

    taskForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = document.getElementById("taskTitle").value.trim();

        const description =
            document.getElementById("taskDescription").value.trim();

        const date = document.getElementById("taskDate").value;

        if (!title || !date) {
            alert("Please enter task title and date.");
            return;
        }

        const newTask = {

            id: Date.now(),

            title: title,

            description: description,

            date: date,

            completed: false

        };

        tasks.push(newTask);

        if (!saveTasks()) {
            tasks.pop();
            return;
        }

        displayTasks();

        updateDashboard();

        taskForm.reset();

    });

}


// DISPLAY TASKS

function displayTasks() {

    const taskList = document.getElementById("taskList");

    if (!taskList) return;

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.textContent =
            "No tasks available. Add your first task!";

        return;

    }

    tasks.forEach(function (task) {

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

        description.textContent =
            task.description || "No description";

        const date = document.createElement("p");

        date.textContent = "Due: " + task.date;

        const status = document.createElement("p");

        status.textContent =
            task.completed ? "Completed" : "Pending";

        info.append(title, description, date, status);


        const actions = document.createElement("div");

        actions.className = "task-actions";


        // COMPLETE BUTTON

        const completeBtn = document.createElement("button");

        completeBtn.className = "complete-btn";

        completeBtn.textContent =
            task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function () {

            task.completed = !task.completed;

            if (!saveTasks()) {
                task.completed = !task.completed;
                return;
            }

            displayTasks();

            updateDashboard();

        });


        // EDIT BUTTON

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.className = "complete-btn";

        editBtn.addEventListener("click", function () {

            const newTitle = prompt(
                "Enter new task title:",
                task.title
            );

            if (newTitle === null || newTitle.trim() === "") {
                return;
            }

            const oldTitle = task.title;

            task.title = newTitle.trim();

            if (!saveTasks()) {
                task.title = oldTitle;
                return;
            }

            displayTasks();

            updateDashboard();

        });


        // DELETE BUTTON

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function () {

            if (confirm("Are you sure you want to delete this task?")) {

                const previousTasks = tasks;

                tasks = tasks.filter(function (t) {
                    return t.id !== task.id;
                });

                if (!saveTasks()) {
                    tasks = previousTasks;
                    return;
                }

                displayTasks();

                updateDashboard();

            }

        });


        actions.append(
            completeBtn,
            editBtn,
            deleteBtn
        );

        item.append(info, actions);

        taskList.appendChild(item);

    });

}


// 6. TIMETABLE MANAGEMENT

let schedules = loadSavedArray("studentSchedules");


function saveSchedules() {

    return saveArray("studentSchedules", schedules);

}


// ADD SCHEDULE

const scheduleForm = document.getElementById("scheduleForm");

if (scheduleForm) {

    scheduleForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const subject =
            document.getElementById("subject").value.trim();

        const day =
            document.getElementById("day").value;

        const start =
            document.getElementById("startTime").value;

        const end =
            document.getElementById("endTime").value;

        if (!subject || !day || !start || !end) {
            alert("Please fill in all schedule details.");
            return;
        }

        if (end <= start) {

            alert("End time must be later than start time.");

            return;

        }

        const newSchedule = {

            id: Date.now(),

            subject: subject,

            day: day,

            start: start,

            end: end

        };

        schedules.push(newSchedule);

        if (!saveSchedules()) {
            schedules.pop();
            return;
        }

        displaySchedules();

        scheduleForm.reset();

    });

}


// DISPLAY TIMETABLE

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

    const sortedSchedules = [...schedules].sort(function (a, b) {

        const dayDifference =
            days.indexOf(a.day) - days.indexOf(b.day);

        return dayDifference ||
            a.start.localeCompare(b.start);

    });


    if (sortedSchedules.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 5;

        cell.textContent =
            "No study schedule added yet.";

        row.appendChild(cell);

        scheduleList.appendChild(row);

        return;

    }


    sortedSchedules.forEach(function (schedule) {

        const row = document.createElement("tr");

        const values = [
            schedule.day,
            schedule.subject,
            schedule.start,
            schedule.end
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });


        // DELETE SCHEDULE

        const actionCell = document.createElement("td");

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {

            const previousSchedules = schedules;

            schedules = schedules.filter(function (s) {
                return s.id !== schedule.id;
            });

            if (!saveSchedules()) {
                schedules = previousSchedules;
                return;
            }

            displaySchedules();

        });

        actionCell.appendChild(deleteBtn);

        row.appendChild(actionCell);

        scheduleList.appendChild(row);

    });

}


// 7. HOME DASHBOARD

function updateDashboard() {

    const total = document.getElementById("totalTasks");

    const completed =
        document.getElementById("completedTasks");

    const pending =
        document.getElementById("pendingTasks");

    if (!total) return;

    const completedCount = tasks.filter(function (task) {

        return task.completed;

    }).length;

    total.textContent = tasks.length;

    completed.textContent = completedCount;

    pending.textContent =
        tasks.length - completedCount;


    // UPCOMING TASKS

    const upcoming =
        document.getElementById("upcomingTasks");

    if (upcoming) {

        upcoming.innerHTML = "";

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const upcomingTasks = tasks

            .filter(function (task) {

                const dueDate =
                    new Date(task.date + "T00:00:00");

                return !task.completed && dueDate >= today;

            })

            .sort(function (a, b) {

                return a.date.localeCompare(b.date);

            })

            .slice(0, 5);


        if (upcomingTasks.length === 0) {

            upcoming.textContent =
                "No upcoming tasks.";

        } else {

            upcomingTasks.forEach(function (task) {

                const item = document.createElement("p");

                item.textContent =
                    task.title + " - " + task.date;

                item.style.padding = "10px";

                upcoming.appendChild(item);

            });

        }

    }

}


// 8. INITIALIZE APPLICATION

displayTasks();

displaySchedules();

updateDashboard();


// 9. STORAGE DEBUGGING

console.log("Student Planner initialized!");

console.log("Saved tasks:", tasks);

console.log("Saved schedules:", schedules);
