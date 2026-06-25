const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const helmet = require("helmet");
const morgan = require("morgan");
const multer = require("multer");
const path = require("path");

dotenv.config();

const postRoute = require("./routes/posts");

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.use(express.json());
app.use(helmet());
app.use(morgan("common"));
app.use("/api/posts", postRoute);

app.get("/", (req, res) => {
  res.send("Hello, World");
});

app.use((req, res) => {
  return res.status(404).json("Route not found");
});

app.listen(process.env.PORT || 5050, () => {
  console.log("Backend server is running");
});
