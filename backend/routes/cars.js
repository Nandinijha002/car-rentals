// routes/cars.js — defines the /api/cars endpoints

const express = require("express");
const router = express.Router();
const { getCars, getCarById, getCarImage } = require("../controllers/carController");

router.get("/", getCars);                // GET /api/cars?city=&category=&maxPrice=&search=
router.get("/:id/image", getCarImage);   // GET /api/cars/:id/image  → returns SVG directly
router.get("/:id", getCarById);          // GET /api/cars/:id

module.exports = router;