const container = document.getElementById("grid");
const tooltip = document.getElementById("tooltip");

let data = JSON.parse(localStorage.getItem("heatmapData")) || {};

function getColor(hours) {
  if (hours === 0) return "light";
  else if (hours > 0 && hours < 3) return "medium";
  else if (hours >= 3 && hours <= 5) return "medium";
  else if (hours > 5) return "dark";
}

// 💾 Save to localStorage
function addData(day, cell) {
  let hours = prompt("Enter hours studied:");
  let tasks = prompt("Enter tasks completed:");

  hours = Number(hours);
  tasks = Number(tasks);

  if (isNaN(hours) || isNaN(tasks)) {
    alert("Enter valid numbers");
    return;
  }

  data[day] = { hours, tasks };

  // 🔥 reset + apply color
  cell.className = "cell";
  cell.classList.add(getColor(hours));
}

// 🔄 Update single cell
function updateCell(day) {
  const cell = document.querySelector(`[data-day='${day}']`);
  if (!cell) return;

 // cell.className = "cell"; // reset classes

  if (data[day]) {
    cell.className = "cell"; // reset
cell.classList.add(getColor(hours));
  }
}

// 🧱 Create grid
function createGrid() {
  for (let i = 1; i <= 365; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.day = i;

    if (data[i]) {
      cell.classList.add(getColor(data[i].hours));
    }

    // Click event
    cell.addEventListener("click", () => addData(i));

    // Tooltip
    cell.addEventListener("mousemove", (e) => {
      if (data[i]) {
        tooltip.style.display = "block";
        tooltip.innerHTML = `
          Day ${i}<br>
          Hours: ${data[i].hours}<br>
          Tasks: ${data[i].tasks}
        `;
        tooltip.style.left = e.pageX + 10 + "px";
        tooltip.style.top = e.pageY + 10 + "px";
      }
    });

    cell.addEventListener("mouseleave", () => {
      tooltip.style.display = "none";
    });

    container.appendChild(cell);
  }
}

// 🚀 Initialize
createGrid();
console.log(hours, getColor(hours));