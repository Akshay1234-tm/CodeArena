
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const problemRoutes = require("./routes/problemRoutes");

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Problem API routes
app.use("/api/problems", problemRoutes);

// Test API route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CodeArena API is running successfully!"
  });
});

// Server configuration
const PORT = process.env.PORT || 5000;

// Connect database and start server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`CodeArena server running on port ${PORT}`);
  });
};

startServer();
