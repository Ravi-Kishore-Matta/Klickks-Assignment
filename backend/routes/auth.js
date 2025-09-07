const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();

// ✅ Register User
router.post("/register", (req, res) => {
  const { name, dob, phone, email, password } = req.body;

  if (!name || !dob || !phone || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.run(
    "INSERT INTO users (name, dob, phone, email, password) VALUES (?, ?, ?, ?, ?)",
    [name, dob, phone, email, hashedPassword],
    function (err) {
      if (err) {
        console.error("DB Error:", err.message);
        if (err.message.includes("UNIQUE constraint")) {
          return res.status(400).json({ message: "Email already exists" });
        }
        return res.status(500).json({ message: "Database error: " + err.message });
      }
      res.json({ message: "User registered successfully" });
    }
  );
});

// ✅ Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    req.session.userId = user.id;
    res.json({ message: "Login successful" });
  });
});

// ✅ Check Session
router.get("/me", (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  db.get(
    "SELECT id, name, dob, phone, email FROM users WHERE id = ?",
    [req.session.userId],
    (err, user) => {
      if (err) return res.status(500).json({ message: "Database error" });
      res.json(user);
    }
  );
});

// ✅ Logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out" });
  });
});

module.exports = router;
