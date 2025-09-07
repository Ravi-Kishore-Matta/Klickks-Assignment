const sqlite3 = require("sqlite3").verbose();

// Connect / Create DB
const db = new sqlite3.Database("./users.db", (err) => {
  if (err) {
    console.error("❌ DB Connection Error:", err.message);
  } else {
    console.log("✅ Connected to SQLite database");
  }
});

// Drop old users table if schema mismatch (migration-safe for dev)
db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    dob TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
)`);

module.exports = db;
