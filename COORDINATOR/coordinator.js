// Clock updater
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  document.getElementById("clock").innerHTML = `${time} <br> ${date}`;
}
setInterval(updateClock, 1000);
updateClock();

// Email button
document.getElementById("emailBtn").addEventListener("click", () => {
  alert("📨 Email has been sent to all students!");
});

// Navigation
const navLinks = document.querySelectorAll(".sidebar nav a");
const sections = document.querySelectorAll(".content-section");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    const sectionId = link.dataset.section;
    sections.forEach(sec => sec.classList.remove("active"));
    document.getElementById(sectionId).classList.add("active");
  });
});

// Manage Students
let students = JSON.parse(localStorage.getItem("students")) || [];
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");

function renderStudents() {
  studentTable.innerHTML = "";
  students.forEach((s, i) => {
    studentTable.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.status}</td>
        <td><button onclick="deleteStudent(${i})">❌ Delete</button></td>
      </tr>`;
  });
  document.getElementById("totalStudents").textContent = students.length;
}
studentForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("studentName").value;
  const status = document.getElementById("studentStatus").value;
  students.push({ name, status });
  localStorage.setItem("students", JSON.stringify(students));
  renderStudents();
  studentForm.reset();
});
function deleteStudent(i) {
  students.splice(i,1);
  localStorage.setItem("students", JSON.stringify(students));
  renderStudents();
}
renderStudents();

// Attendance Logs (sample)
const attendanceLogs = document.getElementById("attendanceLogs");
const logs = [
  "John Doe - Present (8:30 AM)",
  "Maria Cruz - Present (9:15 AM)",
  "Alex Santos - Late (9:45 AM)",
  "Carlos Kim - Absent"
];
logs.forEach(l => {
  const li = document.createElement("li");
  li.textContent = l;
  attendanceLogs.appendChild(li);
});

// Evaluations
let evaluations = JSON.parse(localStorage.getItem("evaluations")) || [];
const evalForm = document.getElementById("evaluationForm");
const evalList = document.getElementById("evaluationList");

function renderEvaluations() {
  evalList.innerHTML = "";
  evaluations.forEach(ev => {
    const li = document.createElement("li");
    li.textContent = `${ev.student}: ${ev.remarks}`;
    evalList.appendChild(li);
  });
  document.getElementById("pendingEval").textContent = evaluations.length;
}
evalForm.addEventListener("submit", e => {
  e.preventDefault();
  const student = document.getElementById("evalStudent").value;
  const remarks = document.getElementById("evalRemarks").value;
  evaluations.push({ student, remarks });
  localStorage.setItem("evaluations", JSON.stringify(evaluations));
  renderEvaluations();
  evalForm.reset();
});
renderEvaluations();

// Reports
document.getElementById("generateReport").addEventListener("click", () => {
  const report = `
Total Students: ${students.length}
Evaluations Pending: ${evaluations.length}
Attendance Records: ${logs.length}
`;
  document.getElementById("reportOutput").textContent = report;
});
