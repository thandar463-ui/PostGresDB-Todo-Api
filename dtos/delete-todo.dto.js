const z = require("zod");

const DeleteTodoDto = z.object({
    id: z.string(),
});

module.exports = DeleteTodoDto;