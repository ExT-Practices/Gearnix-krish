require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const blogRoutes = require("./routes/blogRoutes");
const path = require("path");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/payment", paymentRoutes);

app.get("/", (req, res) => {
  res.send("Gearnix backend is running");
});

app.get("/api/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 AS connected");
    res.json({ message: "MySQL connected successfully", result: rows[0] });
  } catch (error) {
    res.status(500).json({ message: "MySQL connection failed", error: error.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});