const express = require("express");
const morgan = require("morgan");
const bcrypt = require("bcrypt");
const db = require("./config/db");
const app = express();
const port = 45678;

app.use(morgan("combined"));

app.get("/api/blogs", async (req, res) => {
  try {
    const [rows] = await db.query(" SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/", (req, res) => {
  res.status(200).send(`
      <h1 style="color: blue;">Welcome to the Express.js App</h1>
    `);
});

app.use(express.json());

app.post("/api/blogs", async (req, res) => {
  try {
    const { username, password, email, gender, name } = req.body;
    if (!username || !password || !email || !name) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    await db.execute(
      "INSERT INTO users (username, password_hash, email, gender, name) VALUES (?, ?, ?, ?, ?)",
      [username, hashedPassword, email, gender, name],
    );
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
