const express = require("express");
const router = express.Router();
const { logInLogic } = require("../controllers/logInController");

router.use(express.json());

router.post("/:username", logInLogic);

module.exports = router;
