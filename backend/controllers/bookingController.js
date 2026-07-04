// controllers/bookingController.js — logic for creating, listing, and cancelling
// bookings using the local db.json file instead of MongoDB.

const { readDb, writeDb, generateId } = require("../utils/fileDb");

// POST /api/bookings
function createBooking(req, res) {
  try {
    const { carId, fullName, phone, email, city, pickupDate, dropDate, notes } = req.body;

    if (!carId || !fullName || !phone || !email || !city || !pickupDate || !dropDate) {
      return res.status(400).json({ message: "Missing required booking fields" });
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return res.status(400).json({ message: "Enter a valid 10-digit Indian mobile number" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }

    const db = readDb();
    const car = db.cars.find((c) => c.id === carId);
    if (!car) return res.status(404).json({ message: "Car not found" });

    const days = Math.round((new Date(dropDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24));
    if (days <= 0) {
      return res.status(400).json({ message: "Drop date must be after pickup date" });
    }

    const booking = {
      id: generateId(),
      carId: car.id,
      carName: car.name,
      carImage: car.image,
      fullName,
      phone,
      email,
      city,
      pickupDate,
      dropDate,
      days,
      ratePerDay: car.pricePerDay,
      total: car.pricePerDay * days,
      notes: notes || "",
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    db.bookings.unshift(booking);
    writeDb(db);

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Failed to create booking", error: err.message });
  }
}

// GET /api/bookings
function getBookings(req, res) {
  try {
    const db = readDb();
    res.json(db.bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
}

// PATCH /api/bookings/:id   (used to cancel a booking)
function updateBookingStatus(req, res) {
  try {
    const { status } = req.body;
    if (!["Confirmed", "Cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const db = readDb();
    const booking = db.bookings.find((b) => b.id === req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = status;
    writeDb(db);

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: "Failed to update booking", error: err.message });
  }
}

module.exports = { createBooking, getBookings, updateBookingStatus };