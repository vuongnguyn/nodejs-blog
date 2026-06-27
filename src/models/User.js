const db = require("../config.db");

class User {
  static async getUserByUsername(username) {
    const [rows] = await db.execute(
      "SELECT id, username, email, gender, name, phone, bio FROM users WHERE username = ?",
      [username],
    );
    return rows.length > 0 ? rows[0] : null;
  }

  static async createUser(
    username,
    passwordHash,
    email,
    gender,
    name,
    phone,
    bio,
  ) {
    await db.execute(
      "INSERT INTO users (username, password_hash, email, gender, name, phone, bio) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [username, passwordHash, email, gender, name, phone, bio],
    );
  }

  static async getOldPasswordHash(username) {
    const [rows] = await db.execute(
      "SELECT password_hash FROM users WHERE username = ?",
      [username],
    );
    return rows.length > 0 ? rows[0].password_hash : null;
  }

  static async updateUserPassword(username, newPasswordHash) {
    await db.execute("UPDATE users SET password_hash = ? WHERE username = ?", [
      newPasswordHash,
      username,
    ]);
  }

  static async getIdByUsername(username) {
    const [rows] = await db.execute(
      "SELECT id FROM users WHERE username = ?",
      username,
    );
    return rows.length > 0 ? rows[0].id : null;
  }

  static async deleteUser(id) {
    await db.execute("DELETE FROM users WHERE id = ?", [id]);
  }
}
