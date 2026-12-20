require("dotenv").config();
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const auth = require("./routes/auth");
const list = require("./routes/list");
const express = require("express");
const conn = require("./conn/conn");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 1000;

const allowedOrigins = [
  "https://todomern-wu4u.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000",
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());
conn();

app.get("/", (req, res) => {
  res.send("Hello");
});

app.use("/api/v1", auth);
app.use("/api/v2", list);

app.listen(PORT, () => {
  console.log(`Server is connected on port ${PORT}`);
});