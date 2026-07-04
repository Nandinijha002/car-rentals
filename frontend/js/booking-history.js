// booking-history.js — fetch bookings from the API and render them, with cancel support

(function () {
  const list = document.getElementById("bookingsList");
  const emptyState = document.getElementById("emptyBookings");

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric"
    });
  }

  function statusChipClass(status) {
    return status === "Confirmed" ? "status-available" : "status-booked";
  }

  function bookingRowTemplate(b) {
    const bookingId = b._id || b.id;
    const fallbackImg = `http://localhost:5000/api/cars/${b.carId}/image`;
    return `
      <div class="booking-row" data-id="${bookingId}">
        <img
          src="${b.carImage}"
          alt="${b.carName}"
          onerror="this.onerror=null; this.src='${fallbackImg}'"
        />
        <div>
          <div class="booking-meta-label">Car</div>
          <div class="booking-meta-value">${b.carName}</div>
          <div style="font-size:13px; color:var(--text-secondary); margin-top:4px;">📍 ${b.city}</div>
        </div>
        <div>
          <div class="booking-meta-label">Dates</div>
          <div class="booking-meta-value">${formatDate(b.pickupDate)} → ${formatDate(b.dropDate)}</div>
          <div style="font-size:13px; color:var(--text-secondary); margin-top:4px;">${b.days} day${b.days > 1 ? "s" : ""}</div>
        </div>
        <div>
          <div class="booking-meta-label">Total</div>
          <div class="booking-meta-value">₹${b.total.toLocaleString("en-IN")}</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px; align-items:flex-end;">
          <span class="status-chip ${statusChipClass(b.status)}">${b.status}</span>
          ${b.status === "Confirmed"
            ? `<button class="btn btn-ghost btn-sm cancel-btn" data-id="${bookingId}">Cancel</button>`
            : ""}
        </div>
      </div>
    `;
  }

  async function render() {
    let bookings = [];
    try {
      bookings = await ChaloAPI.getBookings();
    } catch (err) {
      list.innerHTML = "";
      emptyState.style.display = "block";
      emptyState.querySelector("h3").textContent = "Couldn't load bookings";
      emptyState.querySelector("p").textContent = "Check that the backend server is running.";
      return;
    }

    if (bookings.length === 0) {
      list.innerHTML = "";
      emptyState.style.display = "block";
      return;
    }

    emptyState.style.display = "none";
    list.innerHTML = bookings.map(bookingRowTemplate).join("");

    document.querySelectorAll(".cancel-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await ChaloAPI.cancelBooking(btn.dataset.id);
          render();
        } catch (err) {
          alert("Couldn't cancel booking. Please try again.");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", render);
})();