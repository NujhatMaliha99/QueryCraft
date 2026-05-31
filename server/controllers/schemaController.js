const db = require("../config/database");

function getTables(req, res) {
  const sql = `
    SELECT name 
    FROM sqlite_master 
    WHERE type='table' AND name NOT LIKE 'sqlite_%'
    ORDER BY name;
  `;

  db.all(sql, [], (error, rows) => {
    if (error) {
      return res.status(500).json({ success: false, message: error.message });
    }

    res.json({
      success: true,
      tables: rows.map((row) => row.name)
    });
  });
}

function getTableDetails(req, res) {
  const { table } = req.params;

  db.all(`PRAGMA table_info(${table})`, [], (error, columns) => {
    if (error) {
      return res.status(500).json({ success: false, message: error.message });
    }

    db.all(`SELECT * FROM ${table} LIMIT 10`, [], (sampleError, sampleRows) => {
      if (sampleError) {
        return res.status(500).json({ success: false, message: sampleError.message });
      }

      res.json({
        success: true,
        table,
        columns,
        sampleRows
      });
    });
  });
}

function getRelationships(req, res) {
  const relationships = [
    {
      from: "students.id",
      to: "enrollments.student_id",
      type: "one-to-many"
    },
    {
      from: "courses.id",
      to: "enrollments.course_id",
      type: "one-to-many"
    },
    {
      from: "departments.id",
      to: "courses.department_id",
      type: "one-to-many"
    },
    {
      from: "instructors.id",
      to: "courses.instructor_id",
      type: "one-to-many"
    }
  ];

  res.json({
    success: true,
    relationships
  });
}

module.exports = {
  getTables,
  getTableDetails,
  getRelationships
};
