const express = require("express");
const bodyParser = require("body-parser");
const taskRoutes = require("./routes/tasks");
require("./database"); // Importing this file initializes DB connection and table creation.

const app = express();
const PORT = 3000;

// Parse incoming JSON request bodies.
app.use(bodyParser.json());

// Mount task routes under /tasks.
app.use("/tasks", taskRoutes);

// Basic home route to confirm API is running.
app.get("/", (req, res) => {
  res.send("Task Manager API is running.");
});

// Global fallback error handler for unexpected errors.
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`Task Manager API server is running on http://localhost:${PORT}`);
});
