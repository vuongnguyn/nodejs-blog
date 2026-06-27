const db = require("../config/db");
const userService = require("../services/userService");
const bcrypt = require("bcrypt");
const User = require("../models/User");

// get all information of a user by username.
const getUserByUsername = async (req, res) => {
  try {
    const user = await User.getUserByUsername(req.params.username);
    if (!user) {
      return res.status(404).json({ error: "User not found!" });
    }
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// create a new user with username, password
const createUser = async (req, res) => {
  try {
    const { username, password, email, gender, name, phone, bio } = req.body;
    if (!username || !password || !email || !name)
      return res.status(400).json({ error: "Missing required fields" });
    const hashedPassword = await bcrypt.hash(password, 10);

    await User.createUser(
      username,
      hashedPassword,
      email,
      gender,
      name,
      phone,
      bio,
    );
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// update user password by username, old password and new password
const updateUserPassword = async (req, res) => {
  try {
    const { newPassword, currentPassword } = req.body;
    const oldPasswordHash = await User.getOldPasswordHash(req.params.username);

    // check if user exists, new password is provided and old password is correct
    if (
      !newPassword ||
      !currentPassword ||
      !req.params.username ||
      newPassword.length < 6
    ) {
      return res
        .status(400)
        .json({ error: "Missing required fields or password too short" });
    }

    if (!(await bcrypt.compare(currentPassword, oldPasswordHash))) {
      return res.status(400).json({ error: "Invalid current password" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.updateUserPassword(req.params.username, hashedPassword);
    res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// delete a user by username and password
const deleteUser = async (req, res) => {
  try {
    const { password } = req.body;
    const [rows] = await User.getIdByUsername(req.params.username);
    if (rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: "Invalid password" });
    }

    await User.deleteUser(user.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  getUserByUsername,
  createUser,
  updateUserPassword,
  deleteUser,
};
