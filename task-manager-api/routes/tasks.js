const express = require("express");
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const router = express.Router();

// Route to list all tasks.
router.get("/", getAllTasks);

// Route to get a single task by id.
router.get("/:id", getTaskById);

// Route to create a task.
router.post("/", createTask);

// Route to update an existing task by id.
router.put("/:id", updateTask);

// Route to delete a task by id.
router.delete("/:id", deleteTask);

module.exports = router;
