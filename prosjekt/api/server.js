const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'bookings.json');

function ensureFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ suite: [], deluxe: [] }, null, 2));
  }
}

function readData() {
  ensureFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/bookings', (req, res) => {
  const data = readData();
  res.json(data);
});

app.post('/api/book', (req, res) => {
  const { roomType, dates, requiredRooms = 1 } = req.body || {};
  if (!roomType || !Array.isArray(dates) || dates.length === 0) {
    return res.status(400).json({ ok: false, reason: 'Ugyldig forespørsel' });
  }
  const data = readData();
  const key = roomType === 'suite' ? 'suite' : 'deluxe';
  for (let r = 0; r < requiredRooms; r++) {
    data[key].push(...dates);
  }
  writeData(data);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 5175;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});


