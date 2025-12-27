const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

/* ===== Middleware ===== */
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

/* ===== Routes ===== */
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

/* ===== Health Check ===== */
app.get("/", (req, res) => {
  res.send("API is running...");
});

module.exports = app;
