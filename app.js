const express = require("express");
const userRoutes = require("./routes/userRoutes");
const bookRoutes = require("./routes/bookRoutes");
const discussionRoutes = require("./routes/discussionRoutes");

const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/users", userRoutes);

app.use("/api/v1/books", bookRoutes);

app.use("/api/v1/discussions", discussionRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Christian Library API!");
});

module.exports = app;
