const express = require("express");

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

router.route("/").post(createTask).get(getTasks);

router.route("/:id").get(getTaskById).put(updateTask).delete(deleteTask);

module.exports = router;
