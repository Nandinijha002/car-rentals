// server.js — entry point: starts Express, mounts routes.
// No database connection step needed — data lives in data/db.json on disk.

const express = require("express");
const cors = require("cors");
const carRoutes = require("./routes/cars");
const bookingRoutes = require("./routes/bookings");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Chalo Rentals API is running 🚗 (using local JSON file storage)" });
});

app.use("/api/cars", carRoutes);
app.use("/api/bookings", bookingRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Data stored in data/db.json`);
});