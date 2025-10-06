// Lightweight booking service: date generation, availability and pricing rules, and booking updates

// Format a Date to YYYY-MM-DD
function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Generate a list of pseudo-random booked dates in the next N days.
// Ensures weekend coverage and some weekday coverage for realism.
export function generateInitialBookings(daysAhead = 60) {
  const today = new Date();
  const booked = new Set();

  for (let i = 1; i <= daysAhead; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const day = d.getDay(); // 0 Sun .. 6 Sat
    const isWeekend = day === 0 || day === 6;

    // Higher chance to book weekends; sprinkle some weekdays
    const weekendBooked = isWeekend && Math.random() < 0.6;
    const weekdayBooked = !isWeekend && Math.random() < 0.2;
    if (weekendBooked || weekdayBooked) {
      booked.add(formatDate(d));
    }
  }

  return Array.from(booked).sort();
}

// Return base price per room type
export function getBasePrice(roomType) {
  return roomType === 'suite' ? 20000 : 2000; // keep legacy numbers
}

// Return max guests per single room of a given type
export function getRoomCapacity(roomType) {
  return roomType === 'suite' ? 4 : 3; // suites comfortably fit 4, deluxe 3
}

// Calculate price with simple rules: weekend surcharge and per-night base
// Optionally add small per-guest adjustment for deluxe when > 2
export function calculatePrice(roomType, nights, startDate, guests) {
  if (!nights || nights <= 0) return 0;
  const base = getBasePrice(roomType);
  const start = startDate ? new Date(startDate) : null;
  let weekendMultiplier = 1.0;
  if (start) {
    const dow = start.getDay();
    const isWeekend = dow === 0 || dow === 6;
    weekendMultiplier = isWeekend ? 1.2 : 1.0;
  }

  let perGuestAdj = 1.0;
  if (roomType === 'deluxe' && guests > 2) {
    perGuestAdj = 1.05; // small bump if more than 2 guests in deluxe
  }

  return Math.round(nights * base * weekendMultiplier * perGuestAdj);
}

// Expand a stay into a list of nightly date strings
export function expandStayDates(startDate, nights) {
  const dates = [];
  if (!startDate || nights <= 0) return dates;
  const start = new Date(startDate);
  for (let i = 0; i < nights; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(formatDate(d));
  }
  return dates;
}

// Check availability given current booked set and a requested stay.
// Supports automatic multi-room requirement when guests exceed single-room capacity.
export function checkAvailability(currentBookedDates, roomType, startDate, nights, guests) {
  const capacity = getRoomCapacity(roomType);
  if (!startDate || nights <= 0) {
    return { ok: false, reason: 'Ugyldig dato eller antall netter' };
  }

  const today = new Date();
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  if (start < today) {
    return { ok: false, reason: 'Dato kan ikke være i fortiden' };
  }

  const requiredRooms = Math.ceil(Math.max(1, guests) / capacity);
  const stayDates = expandStayDates(startDate, nights);

  // Build an availability map counting bookings per date
  const countByDate = new Map();
  for (const date of currentBookedDates) {
    countByDate.set(date, (countByDate.get(date) || 0) + 1);
  }

  // Assume hotel has limited inventory per type
  const inventoryPerType = roomType === 'suite' ? 1 : 2; // tightened capacity

  // Verify that for each night there is enough remaining inventory
  for (const date of stayDates) {
    const already = countByDate.get(date) || 0;
    if (already + requiredRooms > inventoryPerType) {
      return { ok: false, reason: `Fullbooket ${date}` };
    }
  }

  return { ok: true, requiredRooms };
}

// Perform booking: return updated bookings including all room allocations for each night
export function performBooking(currentBookedDates, roomType, startDate, nights, guests) {
  const result = checkAvailability(currentBookedDates, roomType, startDate, nights, guests);
  if (!result.ok) return { ok: false, reason: result.reason, bookedDates: currentBookedDates };
  const requiredRooms = result.requiredRooms;
  const stayDates = expandStayDates(startDate, nights);

  const updated = currentBookedDates.slice();
  for (let r = 0; r < requiredRooms; r++) {
    for (const date of stayDates) {
      updated.push(date);
    }
  }
  return { ok: true, bookedDates: updated };
}

export const utils = { formatDate };


