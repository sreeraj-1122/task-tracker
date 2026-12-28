const express = require("express");
const validate = require("../validators/validate");
const taskSchema = require("../validators/taskValidator");
const protect = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskSummary,
} = require("../controllers/taskController");

const router = express.Router();

router.use(protect);

router.get("/summary", getTaskSummary);

router.route("/").post(validate(taskSchema), createTask).get(getTasks);

router.route("/:id").get(validate(taskSchema), getTaskById).put(validate(taskSchema), updateTask).delete(deleteTask);

module.exports = router;
