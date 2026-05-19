const express = require("express");
const fs = require("fs");
const todoController = require("./controller/todo.controller");
const { DB } = require("./model/database");
const PORT = 4000;
const app=express();
const db = DB.create();
db.connect({
    host: "localhost",
    user: "postgres",
    password: "pwd",
    database: "todo_db",
    port: 5432,
});

app.use(express.json());
app.listen(PORT, () => {
   console.log(`✅ TODO server running at http://localhost:${PORT}`);
});

app.get("/todos", todoController.getTodos);
app.post("/todos", todoController.createTodo);
app.put("/todos/:id", todoController.updateTodo);
app.delete("/todos/:id", todoController.deleteTodo);

