const machines = [
  "CNC Machine A",
  "Lathe B",
  "Drill C",
  "Press D",
  "Welding E",
  "Cutting F"
];

// status options
const statuses = ["Working", "Warning", "Broken"];

// get container
const container = document.getElementById("machines");

// stats counters
let working = 0;
let warning = 0;
let broken = 0;

// function to get random status
function getRandomStatus() {
  return statuses[Math.floor(Math.random() * statuses.length)];
}

// render machines
function renderMachines() {
  container.innerHTML = "";

  working = 0;
  warning = 0;
  broken = 0;

  machines.forEach(name => {
    const status = getRandomStatus();

    if (status === "Working") working++;
    if (status === "Warning") warning++;
    if (status === "Broken") broken++;

    container.innerHTML += `
      <div class="card">
        <h3>${name}</h3>
        <p>Status: <b>${status}</b></p>
      </div>
    `;
  });

  updateStats();
}

// update dashboard stats
function updateStats() {
  const stats = document.getElementById("stats");

  if (stats) {
    stats.innerHTML = `
      <div class="card">Machines: ${machines.length}</div>
      <div class="card">Working: ${working}</div>
      <div class="card">Warning: ${warning}</div>
      <div class="card">Broken: ${broken}</div>
    `;
  }
}

// auto refresh every 5 seconds
renderMachines();
setInterval(renderMachines, 5000);