const express = require("express");
const morgan = require("morgan");
const bcrypt = require("bcrypt");
const db = require("./config/db");
const userRouter = require("./routes/userRouter");
const logInRouter = require("./routes/logInRouter");
const dotenv = require("dotenv");
dotenv.config();
const app = express();

app.use(morgan("combined"));

app.use(express.json());

app.use("/api/login", logInRouter);

app.use("/api/users", userRouter);

app.get("/", (req, res) => {
  res.status(200).sendFile("frontend/index.html", { root: __dirname });
});

app.get("/login", (req, res) => {
  res.status(200).sendFile("frontend/pages/login.html", { root: __dirname });
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});
