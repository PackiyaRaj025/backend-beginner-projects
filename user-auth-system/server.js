const express = require("express");
const authRoutes = require("./routes/auth");
require("./database"); // Import initializes DB connection and users table creation.

const app = express();
const PORT = 4000;

// Parse incoming JSON request bodies.
app.use(express.json());

// Mount authentication routes.
app.use("/", authRoutes);

// Basic route to confirm API is running.
app.get("/", (req, res) => {
  res.send("User Auth API is running.");
});

// Global fallback error handler for unexpected server errors.
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`User Auth API server is running on http://localhost:${PORT}`);
});
