// car-details.js — reads ?id= from the URL and fetches that car's full details from the API

(function () {
  function getCarId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
  }

  async function render() {
    const container = document.getElementById("detailsContainer");
    const id = getCarId();
    let car = null;

    try {
      car = await ChaloAPI.getCar(id);
    } catch (err) {
      console.error("Failed to load car:", err);
    }

    if (!car) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🚫</div>
          <h3>Car not found</h3>
          <p>This listing may have been removed, or the backend server isn't running.</p>
          <a href="cars.html" class="btn btn-primary" style="margin-top:18px;">Back to all cars</a>
        </div>
      `;
      return;
    }

    const statusClass = car.available ? "status-available" : "status-booked";
    const statusText = car.available ? "Available now" : "Currently booked";
    const carId = car._id || car.id;
    const fallbackImg = `http://localhost:5000/api/cars/${carId}/image`;

    container.innerHTML = `
      <div style="margin-bottom:24px;">
        <a href="cars.html" style="color:var(--text-secondary); font-size:14px; font-weight:600;">← Back to all cars</a>
      </div>
      <div class="details-grid">
        <div class="details-gallery">
          <img
            src="${car.image}"
            alt="${car.name}"
            onerror="this.onerror=null; this.src='${fallbackImg}'"
          />
          <div class="details-spec-grid">
            <div class="spec-box"><div class="label">Fuel Type</div><div class="value">⛽ ${car.fuelType}</div></div>
            <div class="spec-box"><div class="label">Seating</div><div class="value">👤 ${car.seats} seats</div></div>
            <div class="spec-box"><div class="label">Transmission</div><div class="value">⚙️ ${car.transmission}</div></div>
            <div class="spec-box"><div class="label">Category</div><div class="value">🚘 ${car.category}</div></div>
          </div>
          <h3 style="margin-bottom:10px;">About this car</h3>
          <p style="color:var(--text-secondary);">The ${car.name} is available for self-drive rental in ${car.city}, ideal for ${car.category === "SUV" || car.category === "MUV" ? "highway trips and family travel" : "city commutes and quick getaways"}. Comes with a clean RC, valid insurance, and a recent PUC certificate. Unlimited kilometers within city limits; outstation trips billed at standard per-km rates.</p>
        </div>
        <aside class="details-sidebar">
          <span class="car-card-status ${statusClass}" style="position:static; display:inline-block; margin-bottom:14px;">${statusText}</span>
          <h2 style="margin-bottom:4px;">${car.name}</h2>
          <p style="color:var(--text-secondary); margin-bottom:18px;">📍 ${car.city} · ★ ${car.rating} rating</p>
          <div class="details-price">₹${car.pricePerDay.toLocaleString("en-IN")}<small> /day</small></div>
          <p style="font-size:13px; color:var(--text-secondary); margin:6px 0 22px;">Inclusive of GST. Security deposit refundable on return.</p>
          <a href="booking.html?id=${carId}" class="btn btn-primary btn-block" ${car.available ? "" : "aria-disabled='true'"}>
            ${car.available ? "Book This Car →" : "Notify Me When Free"}
          </a>
        </aside>
      </div>
    `;
  }

  document.addEventListener("DOMContentLoaded", render);
})();