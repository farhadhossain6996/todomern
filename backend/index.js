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
  "https://todomern-pi.vercel.app",
  "http://localhost:5173",
  git add backend/index.js
];

const corsOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    const cleanOrigin = origin.replace(/\/$/, "");
    const isAllowed =
      allowedOrigins.includes(cleanOrigin) ||
      /^https:\/\/todomern-wu4u.*\.vercel\.app$/.test(cleanOrigin);
    if (isAllowed) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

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