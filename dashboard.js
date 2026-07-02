// =============================
// Login Check
// =============================
window.onload = function () {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "login.html";
  }
};

// =============================
// Calendar Logic
// =============================
const monthYear = document.getElementById("monthYear");
const calendarGrid = document.getElementById("calendarGrid");
let currentDate = new Date();

function renderCalendar(date) {
  monthYear.textContent = date.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
  calendarGrid.innerHTML = "";

  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  
  const today = new Date();

  // Render padding empty grids
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    empty.classList.add("calendar-empty");
    calendarGrid.appendChild(empty);
  }

  // Render numerical grid cells
  for (let i = 1; i <= daysInMonth; i++) {
    const day = document.createElement("div");
    day.textContent = i;
    day.classList.add("calendar-day");

    // Match exact true calendar state properties
    if (
      i === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    ) {
      day.classList.add("current-day");
    }

    day.addEventListener("click", () => {
      alert(`📅 You clicked on ${i} ${monthYear.textContent}`);
    });
    calendarGrid.appendChild(day);
  }
}

// Initial Call
renderCalendar(currentDate);

// Arrow Nav Event Observers
document.getElementById("prevMonth").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
});
document.getElementById("nextMonth").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
});

// =============================
// Create Task Logic
// =============================
const createTaskBtn = document.getElementById("createTaskBtn");

createTaskBtn.addEventListener("click", () => {
  const name = document.getElementById("taskName").value.trim();
  const description = document.getElementById("taskDescription").value.trim();

  if (name === "" || description === "") {
    alert("⚠️ Please enter both Name and Description.");
    return;
  }

  alert(`✅ Task Created!\n\nName: ${name}\nDescription: ${description}`);

  document.getElementById("taskName").value = "";
  document.getElementById("taskDescription").value = "";
});

// Global state to hold tasks
let tasks = [
  { id: 1, name: "Go to Gym", date: "2026-07-02", description: "Leg day" }
];

// Inside your renderCalendar() day loop, check if a task exists for that date:
const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
const dayTasks = tasks.filter(t => t.date === dateString);

if (dayTasks.length > 0) {
  const taskIndicator = document.createElement("span");
  taskIndicator.classList.add("task-dot");
  day.appendChild(taskIndicator);
}

// Load tasks from storage on boot up
function loadTasks() {
  const stored = localStorage.getItem("userTasks");
  return stored ? JSON.parse(stored) : [];
}

// Save tasks to storage whenever a new one is built
function saveTask(newTask) {
  let currentTasks = loadTasks();
  currentTasks.push(newTask);
  localStorage.setItem("userTasks", JSON.stringify(currentTasks));
  renderCalendar(currentDate); // Re-render to display the change
}

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", (e) => {
    // Remove active style indicator from previous selection
    document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("active"));
    
    // Highlight the newly selected item
    e.target.classList.add("active");
    
    const selectedCategory = e.target.textContent.trim();
    console.log(`Filtering dashboard workspace view for: ${selectedCategory}`);
    // Run filter code logic here...
  });
});

// =============================
// Logout Logic
// =============================
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}