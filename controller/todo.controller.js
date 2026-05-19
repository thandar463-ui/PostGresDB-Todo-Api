const CreateTodoDto=require("../dtos/create-todo.dto");
const UpdateTodoDto=require("../dtos/update-todo.dto");
const todoService = require("../model/todo.service");
const z= require("zod");
async function createTodo(req, res) {
    try{
        const body = req.body;
        const input=CreateTodoDto.parse(body);
        const CreateTodo = await todoService.handleTodoCreate(input);
        return res.status(201).json({id: CreateTodoDto.id});
    }catch (err) {
        if (err instanceof z.ZodError) {
            console.log(err);
            return res.status(400).json({message: `Invalid data in ${err.issues.map((issue) => issue.path[0])}`,
        });
        }
        console.log("internal", err);
        return res.status(500).json({message: err.message});
    }
}

async function getTodos(req, res){
    try {
        const todos = await todoService.getTodos();
        return res.status(200).json({data: todos});

    }catch (err) {
        console.log(err);
        return res.status(500).json({ message: err.message ?? "Internal service error"});
    }
}
// UPDATE TODO
async function updateTodo(req, res) {

    try {

        const { id } = req.params;
  const body = req.body;
        const input =
            UpdateTodoDto.parse(body);

        const updatedTodo =
            await todoService.updateTodo(
                id,
                {
                    title: input.title,
                    description:
                        input.description,
                }
            );

        return res.status(200).json({
            id: updatedTodo.id,
        });

    } catch (err) {

        if (err instanceof z.ZodError) {

            return res.status(400).json({
                message: "Invalid input",
            });
        }

        return res.status(500).json({
            message: err.message,
        });
    }
}
// DELETE TODO
async function deleteTodo(req, res) {

    try {

        const { id } = req.params;

        await todoService.deleteTodo(id);

        return res.status(200).json({
            message: "Todo deleted successfully",
        });

    } catch (err) {

        return res.status(500).json({
            message: err.message,
        });
    }
}
module.exports = {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo,
};