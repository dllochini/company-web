const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const newsRoutes = require("./routes/newsRoutes");

dotenv.config();

const connectDB = require("./configs/db");

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/news", newsRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
