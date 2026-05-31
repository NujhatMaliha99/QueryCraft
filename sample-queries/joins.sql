SELECT students.name, courses.title, enrollments.grade
FROM enrollments
JOIN students ON enrollments.student_id = students.id
JOIN courses ON enrollments.course_id = courses.id;

SELECT courses.title, instructors.name AS instructor
FROM courses
JOIN instructors ON courses.instructor_id = instructors.id;
