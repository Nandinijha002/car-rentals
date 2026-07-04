// utils/seedCars.js — run with `npm run seed` to reset data/db.json back to the
// original 12 sample cars and clear all bookings. Useful if your data gets messy
// while testing.

const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "data", "db.json");

const defaultCars = [
  { id: "1", name: "Maruti Suzuki Swift", category: "Hatchback", city: "Delhi", image: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=600&h=400&fit=crop", pricePerDay: 1499, fuelType: "Petrol", seats: 5, transmission: "Manual", available: true, rating: 4.5 },
  { id: "2", name: "Hyundai Creta", category: "SUV", city: "Bengaluru", image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=600&h=400&fit=crop", pricePerDay: 2899, fuelType: "Diesel", seats: 5, transmission: "Automatic", available: true, rating: 4.7 },
  { id: "3", name: "Tata Nexon EV", category: "SUV", city: "Mumbai", image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop", pricePerDay: 2499, fuelType: "Electric", seats: 5, transmission: "Automatic", available: true, rating: 4.6 },
  { id: "4", name: "Honda City", category: "Sedan", city: "Pune", image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&h=400&fit=crop", pricePerDay: 2199, fuelType: "Petrol", seats: 5, transmission: "Manual", available: false, rating: 4.4 },
  { id: "5", name: "Mahindra Thar", category: "SUV", city: "Jaipur", image: "https://images.unsplash.com/photo-1669739444572-95622e76aef0?w=600&h=400&fit=crop", pricePerDay: 3299, fuelType: "Diesel", seats: 4, transmission: "Manual", available: true, rating: 4.8 },
  { id: "6", name: "Toyota Innova Crysta", category: "MUV", city: "Chennai", image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b32d?w=600&h=400&fit=crop", pricePerDay: 3499, fuelType: "Diesel", seats: 7, transmission: "Automatic", available: true, rating: 4.6 },
  { id: "7", name: "Maruti Suzuki Baleno", category: "Hatchback", city: "Delhi", image: "https://images.unsplash.com/photo-1612825173281-9a193378527e?w=600&h=400&fit=crop", pricePerDay: 1599, fuelType: "Petrol", seats: 5, transmission: "Automatic", available: true, rating: 4.3 },
  { id: "8", name: "Kia Seltos", category: "SUV", city: "Hyderabad", image: "https://images.unsplash.com/photo-1633509817627-58a1eb1080ad?w=600&h=400&fit=crop", pricePerDay: 2799, fuelType: "Petrol", seats: 5, transmission: "Automatic", available: true, rating: 4.5 },
  { id: "9", name: "Skoda Slavia", category: "Sedan", city: "Kolkata", image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&h=400&fit=crop", pricePerDay: 2399, fuelType: "Petrol", seats: 5, transmission: "Manual", available: true, rating: 4.4 },
  { id: "10", name: "Maruti Suzuki Ertiga", category: "MUV", city: "Ahmedabad", image: "https://images.unsplash.com/photo-1609520505218-7421df01ebed?w=600&h=400&fit=crop", pricePerDay: 2099, fuelType: "CNG", seats: 7, transmission: "Manual", available: true, rating: 4.2 },
  { id: "11", name: "MG Astor", category: "SUV", city: "Chandigarh", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop", pricePerDay: 2699, fuelType: "Petrol", seats: 5, transmission: "Automatic", available: false, rating: 4.3 },
  { id: "12", name: "Renault Kwid", category: "Hatchback", city: "Lucknow", image: "https://images.unsplash.com/photo-1601929862327-7a37dd0f7ba9?w=600&h=400&fit=crop", pricePerDay: 1199, fuelType: "Petrol", seats: 5, transmission: "Manual", available: true, rating: 4.0 },
];

const freshDb = { cars: defaultCars, bookings: [] };

fs.writeFileSync(DB_PATH, JSON.stringify(freshDb, null, 2));
console.log(`🌱 Reset db.json with ${defaultCars.length} cars and 0 bookings.`);