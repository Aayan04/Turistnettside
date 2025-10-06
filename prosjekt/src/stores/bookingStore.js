import { writable, derived } from 'svelte/store';
import { generateInitialBookings, calculatePrice, checkAvailability, performBooking, expandStayDates } from '../services/bookingService.js';

// Separate calendars for each room type; start with realistic generated dates
const initialSuite = generateInitialBookings(60);
const initialDeluxe = generateInitialBookings(60);

export const suiteBookings = writable(initialSuite);
export const deluxeBookings = writable(initialDeluxe);

export const form = writable({
  roomType: 'suite',
  name: '',
  guests: 1,
  nights: 1,
  startDate: ''
});

export const price = derived([form], ([$form]) =>
  calculatePrice($form.roomType, $form.nights, $form.startDate, $form.guests)
);

export const availability = derived([form, suiteBookings, deluxeBookings], ([$form, $suite, $deluxe]) => {
  const current = $form.roomType === 'suite' ? $suite : $deluxe;
  return checkAvailability(current, $form.roomType, $form.startDate, $form.nights, $form.guests);
});

export function bookCurrentForm() {
  let currentForm;
  form.update(f => (currentForm = f, f));
  if (currentForm.roomType === 'suite') {
    let next;
    suiteBookings.update(b => (next = performBooking(b, 'suite', currentForm.startDate, currentForm.nights, currentForm.guests), next.bookedDates || b));
    // Persist to API
    if (next && next.ok !== false) {
      fetch('http://localhost:5175/api/book', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomType: 'suite', dates: expandStayDates(currentForm.startDate, currentForm.nights), requiredRooms: Math.ceil(Math.max(1, currentForm.guests) / 4) })
      }).catch(() => {});
    }
    return next;
  } else {
    let next;
    deluxeBookings.update(b => (next = performBooking(b, 'deluxe', currentForm.startDate, currentForm.nights, currentForm.guests), next.bookedDates || b));
    if (next && next.ok !== false) {
      fetch('http://localhost:5175/api/book', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomType: 'deluxe', dates: expandStayDates(currentForm.startDate, currentForm.nights), requiredRooms: Math.ceil(Math.max(1, currentForm.guests) / 3) })
      }).catch(() => {});
    }
    return next;
  }
}

// Book using an explicit roomType to avoid cross-component interference
export function bookCurrentFormWith(explicitRoomType) {
  let currentForm;
  form.update(f => (currentForm = f, f));
  const roomType = explicitRoomType === 'suite' ? 'suite' : 'deluxe';
  if (roomType === 'suite') {
    let next;
    suiteBookings.update(b => (next = performBooking(b, 'suite', currentForm.startDate, currentForm.nights, currentForm.guests), next.bookedDates || b));
    if (next && next.ok !== false) {
      fetch('http://localhost:5175/api/book', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomType: 'suite', dates: expandStayDates(currentForm.startDate, currentForm.nights), requiredRooms: Math.ceil(Math.max(1, currentForm.guests) / 4) })
      }).catch(() => {});
    }
    return next;
  } else {
    let next;
    deluxeBookings.update(b => (next = performBooking(b, 'deluxe', currentForm.startDate, currentForm.nights, currentForm.guests), next.bookedDates || b));
    if (next && next.ok !== false) {
      fetch('http://localhost:5175/api/book', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomType: 'deluxe', dates: expandStayDates(currentForm.startDate, currentForm.nights), requiredRooms: Math.ceil(Math.max(1, currentForm.guests) / 3) })
      }).catch(() => {});
    }
    return next;
  }
}

// Load initial from API once
fetch('http://localhost:5175/api/bookings').then(r => r.json()).then(data => {
  if (data?.suite) suiteBookings.set(Array.isArray(data.suite) ? data.suite : []);
  if (data?.deluxe) deluxeBookings.set(Array.isArray(data.deluxe) ? data.deluxe : []);
}).catch(() => {
  // Fallback to generated if API not running
});


