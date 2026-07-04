// routes/bookings.js — defines the /api/bookings endpoints

const express = require("express");
const router = express.Router();
const {
  createBooking,
  getBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");

router.post("/", createBooking);          // POST /api/bookings
router.get("/", getBookings);              // GET /api/bookings
router.patch("/:id", updateBookingStatus); // PATCH /api/bookings/:id   { status: "Cancelled" }

module.exports = router;