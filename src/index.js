const express = require("express");
const morgan = require("morgan");
const bcrypt = require("bcrypt");
const db = require("./config/db");
const router = require("./routes/userRouter");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
const port = 45678;

app.use(morgan("combined"));

app.use(express.json());

app.use("/api/users", router);

app.get("/", (req, res) => {
  res.status(200).sendFile("frontend/index.html", { root: __dirname });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
