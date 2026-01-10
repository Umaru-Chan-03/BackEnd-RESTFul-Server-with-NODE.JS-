require("dotenv").config();
console.log("Check port:", process.env.PORT);
console.log(`Hoi dan IT`);
const express = require("express");

const app = express();
const port = process.env.PORT || 8888;
const hostname = process.env.HOST_NAME;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, hostname, () => {
  console.log(`Example app listening on port ${port}`);
});
