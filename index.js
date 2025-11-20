const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");   // <── use this
const userRoutes = require("./routes/UserRoute");
require("dotenv").config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());

// Connect Database
connectDB();

// Routes
app.use("/api/users", userRoutes);

// Start Server
app.listen(5000, () => console.log("Server running on port 5000"));
