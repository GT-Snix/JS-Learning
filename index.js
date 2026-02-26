let tasks = [];
let currentView = "all";
let currentSearchTerm = "";
let isSorted = false;

const taskList = document.getElementById("taskList");
const statusElement = document.getElementById("status");

// Add checks for DOM elements
if (!taskList) {
  console.error("Error: #taskList element not found");
}
if (!statusElement) {
  console.error("Error: #status element not found");
}

// Fetch tasks
async function fetchTasks() {
  try {
    statusElement.textContent = "Loading...";
    console.log("Fetching tasks from API...");

    const res = await fetch("https://jsonplaceholder.typicode.com/todos");

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    tasks = await res.json();
    console.log(`Fetched ${tasks.length} tasks`);
    updateView();

    statusElement.textContent = "Data Loaded";
  } catch (err) {
    statusElement.textContent = "Error loading data";
    console.error("Fetch error:", err);
  }
}

// Update UI based on current state
function updateView() {
  let data = [...tasks];
  console.log(`Updating view: ${currentView}, search: "${currentSearchTerm}", sorted: ${isSorted}, data length: ${data.length}`);

  // Apply filter
  if (currentView === "completed") {
    data = data.filter(t => t.completed);
  } else if (currentView === "pending") {
    data = data.filter(t => !t.completed);
  }

  // Apply search
  if (currentSearchTerm) {
    data = data.filter(t =>
      t.title.toLowerCase().includes(currentSearchTerm)
    );
  }

  // Apply sort
  if (isSorted) {
    data.sort((a, b) => a.title.localeCompare(b.title));
  }

  renderTasks(data);
}

// Render tasks
function renderTasks(data) {
  console.log(`Rendering ${data.length} tasks`);
  const html = data
    .map(task => `
      <li class="${task.completed ? "completed" : "pending"}">
        ${task.title} ${task.completed ? "✅" : "❌"}
      </li>
    `)
    .join("");

  taskList.innerHTML = html;
}

// Event Listeners

document.getElementById("all")
  .addEventListener("click", () => {
    currentView = "all";
    updateView();
  });

document.getElementById("completed")
  .addEventListener("click", () => {
    currentView = "completed";
    updateView();
  });

document.getElementById("pending")
  .addEventListener("click", () => {
    currentView = "pending";
    updateView();
  });

document.getElementById("sort")
  .addEventListener("click", () => {
    isSorted = !isSorted;
    updateView();
  });

document.getElementById("search")
  .addEventListener("input", (e) => {
    currentSearchTerm = e.target.value.toLowerCase();
    updateView();
  });

// Auto refresh every 30 seconds
setInterval(fetchTasks, 30000);

// Initial load
fetchTasks();