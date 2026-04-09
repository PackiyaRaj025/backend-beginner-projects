const sqlite3 = require("sqlite3").verbose();

// Create (or open) the SQLite database file.
const db = new sqlite3.Database("./tasks.db", (err) => {
  if (err) {
    console.error("Error connecting to tasks database:", err.message);
  } else {
    console.log("Connected to SQLite database: tasks.db");
  }
});

// Create the tasks table if it does not already exist.
db.serialize(() => {
  db.run(
    `
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    `,
    (err) => {
      if (err) {
        console.error("Error creating tasks table:", err.message);
      } else {
        console.log("Tasks table is ready.");
      }
    }
  );
});

module.exports = db;
