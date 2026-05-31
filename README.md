# QueryCraft — Visual SQL Learning Dashboard

QueryCraft is a full-stack SQL learning and database visualization project with a clean UI/UX.

It helps users practice SQL queries, explore sample database tables, view query results, inspect schema relationships, and learn SQL concepts through a visual dashboard.

## Why this project is strong

This project is useful for CSE students because it combines:

- SQL database design
- Backend API development
- Frontend UI/UX
- Query execution
- Schema visualization
- ERD-style relationship display
- Dashboard analytics
- Safe SQL practice environment

## Tech Stack

- Node.js
- Express.js
- SQLite
- HTML
- CSS
- JavaScript
- Chart.js

## Features

- SQL editor
- Run SELECT queries
- Sample database included
- Tables explorer
- Schema viewer
- ERD-style relationship page
- Query result table
- Query history
- Saved query examples
- Analytics dashboard
- SQL concept cards
- Good responsive UI

## Database

The sample database includes:

- students
- courses
- enrollments
- instructors
- departments

## Installation

```bash
npm install
npm run seed
npm run dev
```

Open:

```txt
http://localhost:5000
```

## Useful sample queries

```sql
SELECT * FROM students;
```

```sql
SELECT students.name, courses.title, enrollments.grade
FROM enrollments
JOIN students ON enrollments.student_id = students.id
JOIN courses ON enrollments.course_id = courses.id;
```

```sql
SELECT department, COUNT(*) AS total_students
FROM students
GROUP BY department;
```

## GitHub Description

A full-stack SQL learning dashboard with query editor, schema explorer, sample SQLite database, ERD view, query results, and analytics UI.
