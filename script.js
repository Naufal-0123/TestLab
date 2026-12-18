const byId = (id) => document.getElementById(id);
const setOutput = (id, message) => { byId(id).textContent = message; };

// Text box form
byId("profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = byId("fullName").value.trim();
  const email = byId("email").value.trim();
  setOutput("profileResult", `Submitted successfully — Name: ${name} | Email: ${email}`);
});
byId("profileForm").addEventListener("reset", () => {
  window.setTimeout(() => setOutput("profileResult", "Form has been reset."), 0);
});

// Checkbox, radio, dropdown
byId("showChoices").addEventListener("click", () => {
  const hobbies = [...document.querySelectorAll('input[name="hobby"]:checked')].map((item) => item.value);
  const gender = document.querySelector('input[name="gender"]:checked')?.value ?? "Not selected";
  const department = byId("department").value || "Not selected";
  setOutput("choiceResult", `Hobbies: ${hobbies.join(", ") || "None"} | Gender: ${gender} | Department: ${department}`);
});

// Button interactions
let clickCount = 0;
byId("clickMe").addEventListener("click", () => setOutput("buttonResult", `Click button clicked ${++clickCount} time(s).`));
byId("doubleClickMe").addEventListener("dblclick", () => setOutput("buttonResult", "Double click event detected."));
byId("rightClickMe").addEventListener("contextmenu", (event) => {
  event.preventDefault();
  setOutput("buttonResult", "Right click event detected.");
});
byId("showElement").addEventListener("click", () => byId("dynamicText").classList.remove("hidden"));
byId("hideElement").addEventListener("click", () => byId("dynamicText").classList.add("hidden"));
byId("enableButton").addEventListener("click", () => {
  byId("disabledButton").disabled = false;
  byId("disabledButton").classList.remove("btn-disabled");
  byId("disabledButton").classList.add("btn-dark");
  byId("disabledButton").textContent = "Now enabled";
});
byId("disabledButton").addEventListener("click", () => setOutput("buttonResult", "Previously disabled button is now clickable."));

// Browser-native JavaScript dialogs
byId("alertBtn").addEventListener("click", () => {
  window.alert("This is a sample JavaScript alert!");
  setOutput("alertResult", "Simple alert was accepted.");
});
byId("confirmBtn").addEventListener("click", () => {
  const accepted = window.confirm("Do you want to continue?");
  setOutput("alertResult", accepted ? "Confirmation: OK selected." : "Confirmation: Cancel selected.");
});
byId("promptBtn").addEventListener("click", () => {
  const answer = window.prompt("Enter your name:", "Guest");
  setOutput("alertResult", answer === null ? "Prompt was cancelled." : `Prompt value: ${answer}`);
});

// Date picker and file input
byId("checkDateFile").addEventListener("click", () => {
  const date = byId("birthDate").value || "Not selected";
  const file = byId("fileUpload").files[0]?.name || "No file selected";
  setOutput("dateFileResult", `Date: ${date} | File: ${file}`);
});

// Table search, add, delete
const tableBody = byId("employeeTable").tBodies[0];
let nextEmployeeId = 106;

function updateTableSummary() {
  const visibleRows = [...tableBody.rows].filter((row) => row.style.display !== "none").length;
  const totalRows = tableBody.rows.length;
  setOutput("tableResult", `Showing ${visibleRows} of ${totalRows} records`);
  byId("recordCount").innerHTML = `${totalRows} <span>records</span>`;
}

function filterTable() {
  const query = byId("tableSearch").value.trim().toLowerCase();
  [...tableBody.rows].forEach((row) => {
    row.style.display = row.textContent.toLowerCase().includes(query) ? "" : "none";
  });
  updateTableSummary();
}

byId("tableSearch").addEventListener("input", filterTable);
byId("clearSearch").addEventListener("click", () => {
  byId("tableSearch").value = "";
  filterTable();
});

byId("addRow").addEventListener("click", () => {
  const id = nextEmployeeId++;
  const row = tableBody.insertRow();
  const values = [id, "Demo", "Employee", `demo${id}@example.com`, 22, "Engineering"];
  values.forEach((value, index) => {
    const cell = row.insertCell();
    if (index === 5) {
      const badge = document.createElement("span");
      badge.className = "dept-pill";
      badge.textContent = value;
      cell.appendChild(badge);
    } else {
      cell.textContent = value;
    }
  });
  const actionCell = row.insertCell();
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "table-delete deleteRow";
  deleteButton.textContent = "Delete";
  actionCell.appendChild(deleteButton);
  filterTable();
});

byId("employeeTable").addEventListener("click", (event) => {
  if (event.target.matches(".deleteRow")) {
    event.target.closest("tr").remove();
    updateTableSummary();
  }
});

// Practice checklist and progress indicators
function updateProgress() {
  const checks = [...document.querySelectorAll(".practiceCheck")];
  const completed = checks.filter((item) => item.checked).length;
  const percentage = Math.round((completed / checks.length) * 100);
  byId("progressLabel").textContent = `${completed} of ${checks.length} completed`;
  byId("progressPercent").textContent = `${percentage}%`;
  byId("progressBar").style.width = `${percentage}%`;
  byId("statProgress").innerHTML = `${percentage}% <span>completed</span>`;
}
document.querySelectorAll(".practiceCheck").forEach((checkbox) => checkbox.addEventListener("change", updateProgress));

// Smooth active section indication
const navLinks = [...document.querySelectorAll(".nav-link")];
navLinks.forEach((link) => link.addEventListener("click", () => {
  navLinks.forEach((item) => item.classList.remove("active"));
  link.classList.add("active");
}));

updateTableSummary();
updateProgress();
