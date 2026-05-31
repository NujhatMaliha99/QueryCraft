const db = require("../config/database");
const { isSelectOnly } = require("../utils/sqlGuard");

function runQuery(req, res) {
  const { sql } = req.body;

  if (!sql || !sql.trim()) {
    return res.status(400).json({
      success: false,
      message: "SQL query is required."
    });
  }

  if (!isSelectOnly(sql)) {
    return res.status(400).json({
      success: false,
      message: "Only SELECT queries are allowed in this learning environment."
    });
  }

  const start = Date.now();

  db.all(sql, [], (error, rows) => {
    const executionTime = Date.now() - start;

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.json({
      success: true,
      rows,
      columns: rows.length ? Object.keys(rows[0]) : [],
      rowCount: rows.length,
      executionTime
    });
  });
}

function getSampleQueries(req, res) {
  const queries = [
    {
      title: "View all students",
      category: "Basic SELECT",
      sql: "SELECT * FROM students;"
    },
    {
      title: "Students by department",
      category: "GROUP BY",
      sql: "SELECT department, COUNT(*) AS total_students FROM students GROUP BY department;"
    },
    {
      title: "Course enrollment count",
      category: "JOIN + GROUP BY",
      sql: "SELECT courses.title, COUNT(enrollments.id) AS enrolled_students FROM courses LEFT JOIN enrollments ON courses.id = enrollments.course_id GROUP BY courses.title;"
    },
    {
      title: "Student course grades",
      category: "INNER JOIN",
      sql: "SELECT students.name, courses.title, enrollments.grade FROM enrollments JOIN students ON enrollments.student_id = students.id JOIN courses ON enrollments.course_id = courses.id;"
    },
    {
      title: "Average GPA by department",
      category: "Aggregation",
      sql: "SELECT department, ROUND(AVG(gpa), 2) AS average_gpa FROM students GROUP BY department ORDER BY average_gpa DESC;"
    }
  ];

  res.json({
    success: true,
    queries
  });
}

module.exports = {
  runQuery,
  getSampleQueries
};
