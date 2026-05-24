const express = require("express");
const morgan = require("morgan");
const app = express();
const port = 23812;

app.use(morgan("combined"));

app.get("/", (req, res) => {
  res.status(200).send(`
      <h1 style="color: blue;">Welcome to the Express.js App</h1>
    `);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
