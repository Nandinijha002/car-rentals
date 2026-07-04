// controllers/carController.js — logic for listing, filtering, and fetching cars
// using the local db.json file instead of MongoDB.

const { readDb } = require("../utils/fileDb");
const { generateCarSVG } = require("../utils/generateImage");

// GET /api/cars
// Supports optional query params: city, category, maxPrice, search
function getCars(req, res) {
  try {
    const { city, category, maxPrice, search } = req.query;
    const db = readDb();
    let cars = db.cars;

    if (city) cars = cars.filter((c) => c.city === city);
    if (category) cars = cars.filter((c) => c.category === category);
    if (maxPrice) cars = cars.filter((c) => c.pricePerDay <= Number(maxPrice));
    if (search) {
      const q = search.toLowerCase();
      cars = cars.filter((c) => c.name.toLowerCase().includes(q));
    }

    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cars", error: err.message });
  }
}

// GET /api/cars/:id
function getCarById(req, res) {
  try {
    const db = readDb();
    const car = db.cars.find((c) => c.id === req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(car);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch car", error: err.message });
  }
}

// GET /api/cars/:id/image — returns the car's SVG image directly (no file needed)
function getCarImage(req, res) {
  try {
    const db = readDb();
    const car = db.cars.find((c) => c.id === req.params.id);
    if (!car) return res.status(404).send("Car not found");
    const svg = generateCarSVG(car, Number(car.id));
    res.setHeader("Content-Type", "image/svg+xml");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.send(svg);
  } catch (err) {
    res.status(500).send("Failed to generate image");
  }
}

module.exports = { getCars, getCarById, getCarImage };