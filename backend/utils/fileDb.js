// utils/fileDb.js — reads and writes data/db.json so it acts like a tiny database.
// No MongoDB, no setup — just a JSON file on disk.

const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "data", "db.json");

function readDb() {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// Simple unique id generator (timestamp + random suffix) — good enough for a demo project
function generateId() {
  return Date.now().toString() + Math.random().toString(36).slice(2, 8);
}

module.exports = { readDb, writeDb, generateId };