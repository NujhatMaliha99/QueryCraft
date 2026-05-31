const db = require("../config/database");

function getDashboardSummary(req, res) {
  const queries = {
    students: "SELECT COUNT(*) AS count FROM students",
    courses: "SELECT COUNT(*) AS count FROM courses",
    enrollments: "SELECT COUNT(*) AS count FROM enrollments",
    instructors: "SELECT COUNT(*) AS count FROM instructors"
  };

  const summary = {};
  const keys = Object.keys(queries);
  let completed = 0;

  keys.forEach((key) => {
    db.get(queries[key], [], (error, row) => {
      if (error) {
        return res.status(500).json({ success: false, message: error.message });
      }

      summary[key] = row.count;
      completed++;

      if (completed === keys.length) {
        res.json({
          success: true,
          summary
        });
      }
    });
  });
}

function getDepartmentStats(req, res) {
  const sql = `
    SELECT department, COUNT(*) AS total_students, ROUND(AVG(gpa), 2) AS average_gpa
    FROM students
    GROUP BY department
    ORDER BY total_students DESC;
  `;

  db.all(sql, [], (error, rows) => {
    if (error) {
      return res.status(500).json({ success: false, message: error.message });
    }

    res.json({ success: true, rows });
  });
}

function getEnrollmentStats(req, res) {
  const sql = `
    SELECT courses.title, COUNT(enrollments.id) AS enrolled_students
    FROM courses
    LEFT JOIN enrollments ON courses.id = enrollments.course_id
    GROUP BY courses.title
    ORDER BY enrolled_students DESC;
  `;

  db.all(sql, [], (error, rows) => {
    if (error) {
      return res.status(500).json({ success: false, message: error.message });
    }

    res.json({ success: true, rows });
  });
}

module.exports = {
  getDashboardSummary,
  getDepartmentStats,
  getEnrollmentStats
};
