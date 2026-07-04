// utils/generateImage.js — generates a branded SVG card image for a car on the fly.
// No image files needed — the SVG is created from the car's own data.

const palette = [
  "#14213D","#1C2E52","#2A3F6B","#0F1830",
  "#3A506B","#1A2A45","#243B55","#16213E",
  "#2C3E60","#1E3A5F","#2B4570","#19293F",
];

const categoryIcon = {
  Hatchback: "🚗",
  Sedan: "🚘",
  SUV: "🚙",
  MUV: "🚐",
};

function generateCarSVG(car, index) {
  const bg = palette[(index - 1) % palette.length] || "#14213D";
  const icon = categoryIcon[car.category] || "🚗";

  return `<svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g${car.id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="#F4A300" stop-opacity="0.08"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="${bg}"/>
  <rect width="600" height="400" fill="url(#g${car.id})"/>
  <line x1="0" y1="340" x2="600" y2="340" stroke="#F4A300" stroke-width="3" stroke-dasharray="18 14" opacity="0.5"/>
  <circle cx="300" cy="165" r="70" fill="#FFFFFF" opacity="0.06"/>
  <text x="300" y="195" font-size="84" text-anchor="middle" dominant-baseline="middle">${icon}</text>
  <text x="300" y="270" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#FFFFFF" text-anchor="middle">${car.name}</text>
  <text x="300" y="305" font-family="Arial, sans-serif" font-size="16" fill="#FFB72E" text-anchor="middle" letter-spacing="1">${car.category} · ${car.city}</text>
</svg>`;
}

module.exports = { generateCarSVG };