const express = require("express");
const cors = require("cors");

const questionRoutes = require("./routes/questionRoutes");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Placement Prep API is running...");
});

// old question routes
app.use("/api/questions", questionRoutes);

// new student routes
app.use("/api/students", studentRoutes);

module.exports = app;