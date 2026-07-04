// booking.js — populate car dropdown, validate form, compute summary, POST to API

(function () {
  const form = document.getElementById("bookingForm");
  const carSelect = document.getElementById("carSelect");
  const pickupDate = document.getElementById("pickupDate");
  const dropDate = document.getElementById("dropDate");
  const successBanner = document.getElementById("successBanner");
  const summaryEmpty = document.getElementById("summaryEmpty");
  const summaryFilled = document.getElementById("summaryFilled");
  const summaryImg = document.getElementById("summaryImg");
  const summaryCarName = document.getElementById("summaryCarName");
  const summaryRate = document.getElementById("summaryRate");
  const summaryDays = document.getElementById("summaryDays");
  const summaryTotal = document.getElementById("summaryTotal");

  let allCars = [];

  async function populateCarSelect() {
    try {
      allCars = await ChaloAPI.getCars();
    } catch (err) {
      console.error("Failed to load cars for booking form:", err);
      return;
    }

    allCars.forEach((car) => {
      const opt = document.createElement("option");
      opt.value = car._id || car.id;
      opt.textContent = `${car.name} — ${car.city} (₹${car.pricePerDay.toLocaleString("en-IN")}/day)`;
      if (!car.available) opt.disabled = true;
      carSelect.appendChild(opt);
    });

    const params = new URLSearchParams(window.location.search);
    const preselectId = params.get("id");
    if (preselectId) carSelect.value = preselectId;
    updateSummary();
  }

  function daysBetween(start, end) {
    return Math.round((new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24));
  }

  function updateSummary() {
    const car = allCars.find((c) => (c._id || c.id) === carSelect.value);
    const days = pickupDate.value && dropDate.value
      ? daysBetween(pickupDate.value, dropDate.value)
      : 0;

    if (!car || days <= 0) {
      summaryEmpty.style.display = "block";
      summaryFilled.style.display = "none";
      return;
    }

    const fallbackImg = `http://localhost:5000/api/cars/${car._id || car.id}/image`;
    summaryEmpty.style.display = "none";
    summaryFilled.style.display = "block";
    summaryImg.src = car.image;
    summaryImg.onerror = function () {
      this.onerror = null;
      this.src = fallbackImg;
    };
    summaryImg.alt = car.name;
    summaryCarName.textContent = car.name;
    summaryRate.textContent = "₹" + car.pricePerDay.toLocaleString("en-IN");
    summaryDays.textContent = days + (days === 1 ? " day" : " days");
    summaryTotal.textContent = "₹" + (car.pricePerDay * days).toLocaleString("en-IN");
  }

  function setError(fieldId, show) {
    const errEl = document.getElementById("err-" + fieldId);
    const inputEl = document.getElementById(fieldId);
    if (errEl) errEl.classList.toggle("show", show);
    if (inputEl) inputEl.classList.toggle("invalid", show);
  }

  function validate() {
    let valid = true;

    const fullName = document.getElementById("fullName").value.trim();
    if (fullName.length < 3) { setError("fullName", true); valid = false; }
    else setError("fullName", false);

    const phone = document.getElementById("phone").value.trim();
    if (!/^[6-9]\d{9}$/.test(phone)) { setError("phone", true); valid = false; }
    else setError("phone", false);

    const email = document.getElementById("email").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", true); valid = false; }
    else setError("email", false);

    if (!carSelect.value) { setError("carSelect", true); valid = false; }
    else setError("carSelect", false);

    if (!document.getElementById("city").value) { setError("city", true); valid = false; }
    else setError("city", false);

    if (!pickupDate.value) { setError("pickupDate", true); valid = false; }
    else setError("pickupDate", false);

    if (!dropDate.value || daysBetween(pickupDate.value, dropDate.value) <= 0) {
      setError("dropDate", true); valid = false;
    } else setError("dropDate", false);

    return valid;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) { successBanner.classList.remove("show"); return; }

    const payload = {
      carId: carSelect.value,
      fullName: document.getElementById("fullName").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      email: document.getElementById("email").value.trim(),
      city: document.getElementById("city").value,
      pickupDate: pickupDate.value,
      dropDate: dropDate.value,
      notes: document.getElementById("notes").value.trim(),
    };

    try {
      await ChaloAPI.createBooking(payload);
      successBanner.textContent = '✅ Booking request submitted! Check "My Bookings" for details.';
      successBanner.classList.add("show");
      successBanner.scrollIntoView({ behavior: "smooth", block: "start" });
      form.reset();
      updateSummary();
      setTimeout(() => { window.location.href = "booking-history.html"; }, 1400);
    } catch (err) {
      successBanner.textContent = "❌ " + err.message;
      successBanner.classList.add("show");
      successBanner.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  [carSelect, pickupDate, dropDate].forEach((el) => el.addEventListener("change", updateSummary));
  document.addEventListener("DOMContentLoaded", populateCarSelect);
})();