const { z } = require("zod");

const taskSchema = z.object({
  title: z.string().trim().min(1).max(100),

  description: z.string().max(1000).optional(),

  status: z.enum([
    "pending",
    "in-progress",
    "completed"
  ]).optional(),

  priority: z.enum([
    "low",
    "medium",
    "high"
  ]).optional(),

  dueDate: z.union([z.iso.date(), z.iso.datetime()])
});

module.exports = taskSchema;
