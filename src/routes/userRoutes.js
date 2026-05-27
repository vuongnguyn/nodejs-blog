const express = require("express");
const router = express.Router();

const { getUserByid, createUser } = require("../controllers/userController");
