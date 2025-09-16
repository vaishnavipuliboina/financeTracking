const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

// Connect to MongoDB
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Import and use routes
const authRoutes = require("./routes/authRoutes");  // ✅ path important
const transactionRoutes = require("./routes/transactionRoutes");

app.use("/auth", authRoutes);
app.use("/transactions", transactionRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// 404 fallback
app.use((req, res) => {
  res.status(404).send("❌ Route not found: " + req.originalUrl);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
