SELECT * FROM students;

SELECT name, department, gpa
FROM students
WHERE gpa > 3.5;

SELECT department, COUNT(*) AS total_students
FROM students
GROUP BY department;
