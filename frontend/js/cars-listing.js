// cars-listing.js — search, filter, sort, and render the car grid (backed by the API)

(function () {
  const grid = document.getElementById("carsGrid");
  const emptyState = document.getElementById("emptyState");
  const resultsCount = document.getElementById("resultsCount");
  const searchInput = document.getElementById("searchInput");
  const cityFilter = document.getElementById("cityFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const sortBy = document.getElementById("sortBy");
  const clearFilters = document.getElementById("clearFilters");

  let allCars = [];

  function imgTag(car) {
    const fallback = `http://localhost:5000/api/cars/${car.id}/image`;
    return `<img
      src="${car.image}"
      alt="${car.name}"
      loading="lazy"
      onerror="this.onerror=null; this.src='${fallback}'"
    />`;
  }

  function carCardTemplate(car) {
    const statusClass = car.available ? "status-available" : "status-booked";
    const statusText = car.available ? "Available" : "Booked";
    return `
      <div class="car-card">
        <div class="car-card-img-wrap">
          ${imgTag(car)}
          <span class="car-card-badge">${car.category}</span>
          <span class="car-card-status ${statusClass}">${statusText}</span>
        </div>
        <div class="car-card-body">
          <div class="car-card-top">
            <div>
              <h3>${car.name}</h3>
              <span class="car-card-city">📍 ${car.city}</span>
            </div>
            <span class="car-card-rating">★ ${car.rating}</span>
          </div>
          <div class="car-card-specs">
            <span>⛽ ${car.fuelType}</span>
            <span>👤 ${car.seats} seats</span>
            <span>⚙️ ${car.transmission}</span>
          </div>
          <div class="car-card-foot">
            <div class="car-card-price">₹${car.pricePerDay.toLocaleString("en-IN")}<small> /day</small></div>
            <a href="car-details.html?id=${car._id || car.id}" class="btn btn-ghost btn-sm">Details</a>
          </div>
        </div>
      </div>
    `;
  }

  function populateDropdowns(cars) {
    const cities = [...new Set(cars.map((c) => c.city))].sort();
    const categories = [...new Set(cars.map((c) => c.category))].sort();
    cities.forEach((city) => {
      const opt = document.createElement("option");
      opt.value = city;
      opt.textContent = city;
      cityFilter.appendChild(opt);
    });
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categoryFilter.appendChild(opt);
    });
  }

  function applyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const city = params.get("city");
    const type = params.get("type");
    if (city) cityFilter.value = city;
    if (type) categoryFilter.value = type;
  }

  function applyClientSort(cars) {
    const sorted = [...cars];
    switch (sortBy.value) {
      case "price-asc":  sorted.sort((a, b) => a.pricePerDay - b.pricePerDay); break;
      case "price-desc": sorted.sort((a, b) => b.pricePerDay - a.pricePerDay); break;
      case "rating-desc":sorted.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }
    return sorted;
  }

  async function render() {
    try {
      const filters = {
        search: searchInput.value.trim(),
        city: cityFilter.value,
        category: categoryFilter.value,
        maxPrice: priceFilter.value,
      };
      const results = applyClientSort(await ChaloAPI.getCars(filters));

      if (results.length === 0) {
        grid.style.display = "none";
        emptyState.style.display = "block";
      } else {
        grid.style.display = "grid";
        emptyState.style.display = "none";
        grid.innerHTML = results.map(carCardTemplate).join("");
      }
      resultsCount.textContent =
        results.length === allCars.length
          ? `Showing all ${allCars.length} cars`
          : `Showing ${results.length} of ${allCars.length} cars`;
    } catch (err) {
      grid.style.display = "none";
      emptyState.style.display = "block";
      emptyState.querySelector("h3").textContent = "Couldn't load cars";
      emptyState.querySelector("p").textContent = "Check that the backend server is running.";
    }
  }

  [searchInput, cityFilter, categoryFilter, priceFilter, sortBy].forEach((el) => {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });

  clearFilters.addEventListener("click", () => {
    searchInput.value = "";
    cityFilter.value = "";
    categoryFilter.value = "";
    priceFilter.value = "";
    sortBy.value = "default";
    render();
  });

  document.addEventListener("DOMContentLoaded", async () => {
    try {
      allCars = await ChaloAPI.getCars();
      populateDropdowns(allCars);
      applyQueryParams();
      render();
    } catch (err) {
      console.error("Failed to load cars:", err);
      render();
    }
  });
})();