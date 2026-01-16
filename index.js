require("dotenv").config();
const express = require("express");
const { connectDB } = require("./src/config/db");
const consolesRouter = require("./src/api/routes/console");
const videogamesRouter = require("./src/api/routes/videogame");
const cloudinary = require("cloudinary").v2;

const app = express();

connectDB();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
})

app.use(express.json());

app.use("/api/v1/consoles", consolesRouter)
app.use("/api/v1/videogames", videogamesRouter)

app.use("", (req, res, next) => {
  return res.status(404).json({message: "Route not found"})
});

app.listen(3000, () => {
  console.log("Servidor funcionando en http://localhost:3000")
})