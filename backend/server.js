const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // 👈 put your MySQL password
  database: "todo_db"
});

// Connect DB
db.connect((err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});


// ================= ROUTES =================

// ➕ CREATE
app.post("/add", (req, res) => {
  const { text } = req.body;

  const sql = "INSERT INTO todos (text) VALUES (?)";
  db.query(sql, [text], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Task Added");
  });
});


// 📖 READ
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


// ✏️ UPDATE (Edit + Complete)
app.put("/update/:id", (req, res) => {
    console.log(req.body);
console.log(req.params.id);
  const { text, completed } = req.body;

  const sql = "UPDATE todos SET text=?, completed=? WHERE id=?";
  db.query(sql, [text, completed, req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Task Updated");
  });
});


// ❌ DELETE
app.delete("/delete/:id", (req, res) => {
  const sql = "DELETE FROM todos WHERE id=?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Task Deleted");
  });
});


// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});