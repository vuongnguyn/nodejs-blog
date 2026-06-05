const express = require("express");
const router = express.Router();
const userService = require("../services/userService");

const {
  getUserByUsername,
  createUser,
  updateUserPassword,
  deleteUser,
} = require("../controllers/userController");

router.use(express.json());

router.get("/:username", getUserByUsername);
router.post("/", createUser);
router.put("/change_password/:username", updateUserPassword);
router.delete("/:username", deleteUser);

module.exports = router;
