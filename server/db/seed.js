const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = path.join(__dirname, "querycraft.db");
const schemaPath = path.join(__dirname, "schema.sql");

if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
}

const db = new sqlite3.Database(dbPath);
const schema = fs.readFileSync(schemaPath, "utf-8");

db.serialize(() => {
  db.exec(schema);

  const departments = [
    ["Computer Science", "Engineering Building"],
    ["Electrical Engineering", "Tech Tower"],
    ["Business Administration", "Business Center"],
    ["Mathematics", "Science Building"]
  ];

  departments.forEach((item) => {
    db.run("INSERT INTO departments (name, building) VALUES (?, ?)", item);
  });

  const instructors = [
    ["Dr. Rahman", "rahman@example.com", "Computer Science"],
    ["Dr. Karim", "karim@example.com", "Electrical Engineering"],
    ["Dr. Chowdhury", "chowdhury@example.com", "Business Administration"],
    ["Dr. Hasan", "hasan@example.com", "Mathematics"]
  ];

  instructors.forEach((item) => {
    db.run("INSERT INTO instructors (name, email, department) VALUES (?, ?, ?)", item);
  });

  const students = [
    ["Ayesha Khan", "ayesha@example.com", "CSE", 5, 3.82],
    ["Nabil Ahmed", "nabil@example.com", "CSE", 6, 3.55],
    ["Sadia Islam", "sadia@example.com", "EEE", 4, 3.41],
    ["Tanvir Hossain", "tanvir@example.com", "BBA", 3, 3.12],
    ["Maliha Rahman", "maliha@example.com", "CSE", 7, 3.91],
    ["Arif Hasan", "arif@example.com", "MAT", 5, 3.32],
    ["Nusrat Jahan", "nusrat@example.com", "EEE", 6, 3.67],
    ["Fahim Rahman", "fahim@example.com", "CSE", 4, 3.22],
    ["Tania Akter", "tania@example.com", "BBA", 5, 3.48],
    ["Rafi Islam", "rafi@example.com", "CSE", 8, 3.75]
  ];

  students.forEach((item) => {
    db.run("INSERT INTO students (name, email, department, semester, gpa) VALUES (?, ?, ?, ?, ?)", item);
  });

  const courses = [
    ["Database Systems", "CSE301", 3, 1, 1],
    ["Data Structures", "CSE201", 3, 1, 1],
    ["Operating Systems", "CSE305", 3, 1, 1],
    ["Circuit Analysis", "EEE201", 3, 2, 2],
    ["Marketing Principles", "BBA101", 3, 3, 3],
    ["Linear Algebra", "MAT202", 3, 4, 4]
  ];

  courses.forEach((item) => {
    db.run("INSERT INTO courses (title, code, credits, department_id, instructor_id) VALUES (?, ?, ?, ?, ?)", item);
  });

  const enrollments = [
    [1, 1, "A", 88],
    [1, 2, "A-", 82],
    [2, 1, "B+", 78],
    [2, 3, "A-", 81],
    [3, 4, "B", 72],
    [4, 5, "B+", 77],
    [5, 1, "A", 91],
    [5, 3, "A", 89],
    [6, 6, "B", 70],
    [7, 4, "A-", 83],
    [8, 2, "B+", 76],
    [9, 5, "A-", 84],
    [10, 1, "A", 90],
    [10, 2, "A-", 85],
    [10, 3, "B+", 79]
  ];

  enrollments.forEach((item) => {
    db.run("INSERT INTO enrollments (student_id, course_id, grade, marks) VALUES (?, ?, ?, ?)", item);
  });

  console.log("Database seeded successfully.");
});

db.close();
