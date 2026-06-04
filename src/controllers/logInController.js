const db = require("../config/db");
const bcrypt = require("bcrypt");

const logInLogic = async (req, res) => {
  try {
    const { username } = req.params;
    const { password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "Missing username or password" });
    }

    const [rows] = await db.execute(
      "SELECT username, password_hash FROM users WHERE username = ?",
      [username],
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    if (await bcrypt.compare(password, rows[0].password_hash)) {
      return res.status(200).json({ message: "Login successful" });
    }
    return res.status(400).json({ error: "Invalid password" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { logInLogic };
