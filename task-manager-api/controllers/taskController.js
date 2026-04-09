const db = require("../database");

// GET /tasks -> fetch all tasks
const getAllTasks = (req, res) => {
  const query = "SELECT * FROM tasks ORDER BY id DESC";

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch tasks." });
    }

    return res.status(200).json(rows);
  });
};

// GET /tasks/:id -> fetch one task by id
const getTaskById = (req, res) => {
  const { id } = req.params;
  const query = "SELECT * FROM tasks WHERE id = ?";

  db.get(query, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch task." });
    }

    if (!row) {
      return res.status(404).json({ error: "Task not found." });
    }

    return res.status(200).json(row);
  });
};

// POST /tasks -> create a new task
const createTask = (req, res) => {
  const { title, description = "", status = "pending" } = req.body;

  // Basic input validation for required fields and valid status values.
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title is required." });
  }

  if (!["pending", "completed"].includes(status)) {
    return res
      .status(400)
      .json({ error: "Status must be either 'pending' or 'completed'." });
  }

  const query = "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)";

  db.run(query, [title.trim(), description, status], function insertCallback(err) {
    if (err) {
      return res.status(500).json({ error: "Failed to create task." });
    }

    // this.lastID is provided by sqlite3 for the newly inserted row id.
    return res.status(201).json({
      message: "Task created successfully.",
      taskId: this.lastID
    });
  });
};

// PUT /tasks/:id -> update an existing task
const updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title is required." });
  }

  if (!["pending", "completed"].includes(status)) {
    return res
      .status(400)
      .json({ error: "Status must be either 'pending' or 'completed'." });
  }

  const query = "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?";

  db.run(query, [title.trim(), description || "", status, id], function updateCallback(err) {
    if (err) {
      return res.status(500).json({ error: "Failed to update task." });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: "Task not found." });
    }

    return res.status(200).json({ message: "Task updated successfully." });
  });
};

// DELETE /tasks/:id -> delete a task
const deleteTask = (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM tasks WHERE id = ?";

  db.run(query, [id], function deleteCallback(err) {
    if (err) {
      return res.status(500).json({ error: "Failed to delete task." });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: "Task not found." });
    }

    return res.status(200).json({ message: "Task deleted successfully." });
  });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
