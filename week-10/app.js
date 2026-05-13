const express = require("express");
const app = express();

app.use(express.json());

// In-memory "database"
let students = [
    { id: 1, name: "Ravi", age: 20 },
    { id: 2, name: "Anita", age: 21 }
];

// 🟢 GET all students
app.get("/students", (req, res) => {
    res.json(students);
});

// 🟢 GET student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).send("Student not found");
    res.json(student);
});

// 🟢 CREATE student
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// 🟢 UPDATE student
app.put("/students/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).send("Student not found");

    student.name = req.body.name;
    student.age = req.body.age;

    res.json(student);
});

// 🟢 DELETE student
app.delete("/students/:id", (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.send("Student deleted successfully");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});