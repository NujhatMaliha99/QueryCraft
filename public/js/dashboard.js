let departmentChart = null;
let enrollmentChart = null;

async function loadDashboard() {
  const summaryData = await apiGet("/api/analytics/summary");

  if (summaryData.success) {
    document.getElementById("studentsCount").textContent = summaryData.summary.students;
    document.getElementById("coursesCount").textContent = summaryData.summary.courses;
    document.getElementById("enrollmentsCount").textContent = summaryData.summary.enrollments;
    document.getElementById("instructorsCount").textContent = summaryData.summary.instructors;
  }

  const departmentData = await apiGet("/api/analytics/departments");
  const enrollmentData = await apiGet("/api/analytics/enrollments");

  if (departmentData.success) {
    renderDepartmentChart(departmentData.rows);
  }

  if (enrollmentData.success) {
    renderEnrollmentChart(enrollmentData.rows);
  }
}

function renderDepartmentChart(rows) {
  const ctx = document.getElementById("departmentChart");

  if (departmentChart) {
    departmentChart.destroy();
  }

  departmentChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: rows.map((row) => row.department),
      datasets: [{
        label: "Students",
        data: rows.map((row) => row.total_students),
        backgroundColor: "#2563eb"
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

function renderEnrollmentChart(rows) {
  const ctx = document.getElementById("enrollmentChart");

  if (enrollmentChart) {
    enrollmentChart.destroy();
  }

  enrollmentChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: rows.map((row) => row.title),
      datasets: [{
        label: "Enrollments",
        data: rows.map((row) => row.enrolled_students),
        backgroundColor: "#7c3aed"
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

loadDashboard();
