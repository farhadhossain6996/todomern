require("dotenv").config();
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const auth=require("./routes/auth")

const express = require("express");
const conn = require("./conn/conn");

const app = express();
const PORT = process.env.PORT || 1000;

app.use(express.json());
conn();

app.get("/", (req, res) => {
  res.send("Hello");
});

app.use("/api/v1",auth);

app.listen(PORT, () => {
  console.log(`Server is connected on port ${PORT}`);
});