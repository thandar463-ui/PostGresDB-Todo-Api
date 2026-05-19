const { v4: uuidv4 } = require("uuid");
const TodoModel=require("./todo.model");
const { DB } = require("./database");
const { GetTodoApiResponseItemDto } = require("../dtos/get-todos-api.dto");
const db = DB.create();
async function handleTodoCreate(input) {
  const newId = uuidv4();
  const todo = new TodoModel(newId, input.title, input.description, new Date());

  const pool = db.pool();

  await pool.query("INSERT INTO todos VALUES ($1, $2, $3, $4) RETURNING *", [
    todo.id,
    todo.title,
    todo.description,
    todo.createdAt,
  ]);

  return todo;
}

async function getTodos() {
    const pool = db.pool();
    const queryResult=await pool.query("SELECT * FROM todos");
    const rows = queryResult.rows;
    return rows.map(
        (row) =>
           new GetTodoApiResponseItemDto(
            row.id,
            row.title,
            row.description,
            row.created_at,
           ) ,
    );
}

async function updateTodo(id, input) {

    const pool = db.pool();

    // find existing todo
    const existingTodoResult =
        await pool.query(
            
            `SELECT * FROM todos
            WHERE id = $1
            `,
            [id]
        );

    const existingTodo =
        existingTodoResult.rows[0];

    if (!existingTodo) {
        throw new Error("Todo not found");
    }

    // keep old value if not provided
    const updatedTitle =
        input.title !== undefined
            ? input.title
            : existingTodo.title;

    const updatedDescription =
        input.description !== undefined
            ? input.description
            : existingTodo.description;
const queryResult = await pool.query(
        `
        UPDATE todos
        SET title = $1,
            description = $2
        WHERE id = $3
        RETURNING *
        `,
    // update
  
            [
                updatedTitle,
                updatedDescription,
                id,
            ]
        );

    const row = queryResult.rows[0];

    return new GetTodoApiResponseItemDto(
        row.id,
        row.title,
        row.description,
        row.created_at,
    );
}
// DELETE TODO
async function deleteTodo(id) {

    const pool = db.pool();

    // check existing todo
    const existingTodoResult =
        await pool.query(
            
            `SELECT * FROM todos
            WHERE id = $1
            `,
            [id]
        );

    const existingTodo =
        existingTodoResult.rows[0];

    if (!existingTodo) {
        throw new Error("Todo not found");
    }

    // delete todo
    await pool.query(
        
        `DELETE FROM todos
        WHERE id = $1
        `,
        [id]
    );

    return true;
}
module.exports = { handleTodoCreate, getTodos,updateTodo,deleteTodo};
 