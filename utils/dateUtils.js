/**
 * Calculate the number of nights between two dates
 * @param {string} checkIn - Check-in date (YYYY-MM-DD)
 * @param {string} checkOut - Check-out date (YYYY-MM-DD)
 * @returns {number} - Number of nights
 */
function calculateNights(checkIn, checkOut) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const diffTime = Math.abs(checkOutDate - checkInDate);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Check if a date falls on a weekend (Saturday or Sunday)
 * @param {Date} date - Date to check
 * @returns {boolean} - True if weekend
 */
function isWeekend(date) {
  const day = date.getDay();
  return day === 0 || day === 6; // 0 = Sunday, 6 = Saturday
}

/**
 * Check if a date falls in peak season (June-August, December)
 * @param {Date} date - Date to check
 * @returns {boolean} - True if peak season
 */
function isPeakSeason(date) {
  const month = date.getMonth() + 1; // getMonth() returns 0-11
  return [6, 7, 8, 12].includes(month);
}

/**
 * Check if booking is made 30+ days in advance (early bird)
 * @param {Date} checkInDate - Check-in date
 * @returns {boolean} - True if early bird
 */
function isEarlyBird(checkInDate) {
  const today = new Date();
  const daysUntilCheckIn = Math.ceil((checkInDate - today) / (1000 * 60 * 60 * 24));
  return daysUntilCheckIn >= 30;
}

/**
 * Format date for display
 * @param {Date|string} date - Date to format
 * @returns {string} - Formatted date (YYYY-MM-DD)
 */
function formatDate(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format date for human-readable display
 * @param {Date|string} date - Date to format
 * @returns {string} - Formatted date (e.g., "Jan 15, 2024")
 */
function formatDateHuman(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

/**
 * Check if a date is in the past
 * @param {Date|string} date - Date to check
 * @returns {boolean} - True if date is in the past
 */
function isPastDate(date) {
  const d = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return d < today;
}

/**
 * Get today's date in YYYY-MM-DD format
 * @returns {string} - Today's date
 */
function getToday() {
  return formatDate(new Date());
}

/**
 * Get date X days from today
 * @param {number} days - Number of days to add
 * @returns {string} - Date in YYYY-MM-DD format
 */
function getDateFromToday(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatDate(date);
}

module.exports = {
  calculateNights,
  isWeekend,
  isPeakSeason,
  isEarlyBird,
  formatDate,
  formatDateHuman,
  isPastDate,
  getToday,
  getDateFromToday
};
