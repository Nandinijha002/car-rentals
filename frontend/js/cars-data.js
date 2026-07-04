// cars-data.js — small shared helper for talking to the backend API.
// Other scripts call ChaloAPI.getCars() / getCar(id) instead of touching a hardcoded array.

const API_BASE = "http://localhost:5000/api";

const ChaloAPI = {
  async getCars(filters = {}) {
    const params = new URLSearchParams();
    if (filters.city) params.set("city", filters.city);
    if (filters.category) params.set("category", filters.category);
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
    if (filters.search) params.set("search", filters.search);

    const url = `${API_BASE}/cars${params.toString() ? "?" + params.toString() : ""}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to load cars");
    return res.json();
  },

  async getCar(id) {
    const res = await fetch(`${API_BASE}/cars/${id}`);
    if (!res.ok) return null;
    return res.json();
  },

  async createBooking(payload) {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Booking failed");
    return data;
  },

  async getBookings() {
    const res = await fetch(`${API_BASE}/bookings`);
    if (!res.ok) throw new Error("Failed to load bookings");
    return res.json();
  },

  async cancelBooking(id) {
    const res = await fetch(`${API_BASE}/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Cancelled" }),
    });
    if (!res.ok) throw new Error("Failed to cancel booking");
    return res.json();
  },
};