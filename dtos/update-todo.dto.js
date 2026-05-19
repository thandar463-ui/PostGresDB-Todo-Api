const z = require("zod");
const UpdateTodoDto = z.object({
    title: z.string().min(3).optional(),
    description: z.string().optional(),
    });
    module.exports = UpdateTodoDto;