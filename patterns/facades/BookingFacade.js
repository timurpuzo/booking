const ReservationBuilder = require('../builders/ReservationBuilder');
const { calculateNights, isWeekend, isPeakSeason, isEarlyBird } = require('../../utils/dateUtils');

class BookingFacade {
  constructor(bookingRepository, roomRepository) {
    this.bookingRepository = bookingRepository;
    this.roomRepository = roomRepository;
  }

  /**
   * Create a new booking with simplified interface
   * @param {Object} bookingRequest - Booking request data
   * @returns {Object} - Created booking
   */
  async createBooking(bookingRequest) {
    const {
      roomId,
      customerInfo,
      checkIn,
      checkOut,
      specialRequests = [],
      pricingStrategy = 'standard'
    } = bookingRequest;

    // 1. Check room availability
    const room = await this.roomRepository.findById(roomId);
    if (!room) {
      throw new Error('Room not found');
    }

    const isAvailable = await this.checkAvailability(roomId, checkIn, checkOut);
    if (!isAvailable) {
      throw new Error('Room is not available for the selected dates');
    }

    // 2. Calculate pricing
    const pricing = await this.calculatePricing(room, checkIn, checkOut, pricingStrategy);

    // 3. Build booking using Builder pattern
    const booking = new ReservationBuilder()
      .setCustomerInfo(customerInfo)
      .setDates(checkIn, checkOut)
      .setRoom(room)
      .setBasePrice(room.price)
      .setTotalPrice(pricing.totalPrice)
      .setPricingStrategy(pricingStrategy)
      .setSpecialRequests(specialRequests)
      .build();

    // 4. Save booking
    const savedBooking = await this.bookingRepository.save(booking);

    // 5. Return result
    return savedBooking;
  }

  /**
   * Check room availability for given dates
   * @param {number} roomId - Room ID
   * @param {string} checkIn - Check-in date
   * @param {string} checkOut - Check-out date
   * @returns {boolean} - Availability status
   */
  async checkAvailability(roomId, checkIn, checkOut) {
    const bookings = await this.bookingRepository.findByRoomId(roomId);
    
    return bookings.every(booking => {
      // Skip cancelled bookings
      if (booking.state.getStatus() === 'Cancelled') {
        return true;
      }

      // Check for date overlap
      const existingCheckIn = new Date(booking.dates.checkIn);
      const existingCheckOut = new Date(booking.dates.checkOut);
      const newCheckIn = new Date(checkIn);
      const newCheckOut = new Date(checkOut);

      // No overlap if new booking ends before existing starts
      // or new booking starts after existing ends
      return newCheckOut <= existingCheckIn || newCheckIn >= existingCheckOut;
    });
  }

  /**
   * Calculate pricing based on strategy and dates
   * @param {Object} room - Room object
   * @param {string} checkIn - Check-in date
   * @param {string} checkOut - Check-out date
   * @param {string} strategy - Pricing strategy
   * @returns {Object} - Pricing details
   */
  async calculatePricing(room, checkIn, checkOut, strategy) {
    const nights = calculateNights(checkIn, checkOut);
    let totalPrice = room.price * nights;

    // Apply pricing strategy
    switch (strategy) {
      case 'weekend':
        totalPrice = this.applyWeekendPricing(totalPrice, checkIn, checkOut);
        break;
      case 'peak':
        totalPrice = this.applyPeakSeasonPricing(totalPrice, checkIn, checkOut);
        break;
      case 'early_bird':
        totalPrice = this.applyEarlyBirdPricing(totalPrice, checkIn);
        break;
      default:
        // Standard pricing - no modifications
        break;
    }

    return {
      basePrice: room.price,
      nights,
      totalPrice,
      strategy
    };
  }

  /**
   * Apply weekend pricing surcharge
   */
  applyWeekendPricing(basePrice, checkIn, checkOut) {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    let totalPrice = basePrice;

    // Add 20% surcharge for weekend nights
    const currentDate = new Date(checkInDate);
    while (currentDate < checkOutDate) {
      if (isWeekend(currentDate)) {
        totalPrice += (basePrice / calculateNights(checkIn, checkOut)) * 0.2;
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return totalPrice;
  }

  /**
   * Apply peak season pricing surcharge
   */
  applyPeakSeasonPricing(basePrice, checkIn, checkOut) {
    const checkInDate = new Date(checkIn);
    
    // 50% surcharge if any night falls in peak season
    if (isPeakSeason(checkInDate)) {
      return basePrice * 1.5;
    }
    
    return basePrice;
  }

  /**
   * Apply early bird discount
   */
  applyEarlyBirdPricing(basePrice, checkIn) {
    const checkInDate = new Date(checkIn);
    
    // 10% discount for bookings 30+ days in advance
    if (isEarlyBird(checkInDate)) {
      return basePrice * 0.9;
    }
    
    return basePrice;
  }

  /**
   * Cancel a booking
   * @param {string} bookingId - Booking ID
   * @returns {Object} - Updated booking
   */
  async cancelBooking(bookingId) {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    if (!booking.state.canCancel()) {
      throw new Error(`Cannot cancel booking in ${booking.state.getStatus()} state`);
    }

    booking.state.cancel(booking);
    booking.updatedAt = new Date();

    return await this.bookingRepository.update(bookingId, booking);
  }

  /**
   * Confirm a booking
   * @param {string} bookingId - Booking ID
   * @returns {Object} - Updated booking
   */
  async confirmBooking(bookingId) {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    if (!booking.state.canConfirm()) {
      throw new Error(`Cannot confirm booking in ${booking.state.getStatus()} state`);
    }

    booking.state.confirm(booking);
    booking.updatedAt = new Date();

    return await this.bookingRepository.update(bookingId, booking);
  }

  /**
   * Complete a booking
   * @param {string} bookingId - Booking ID
   * @returns {Object} - Updated booking
   */
  async completeBooking(bookingId) {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    if (!booking.state.canComplete()) {
      throw new Error(`Cannot complete booking in ${booking.state.getStatus()} state`);
    }

    booking.state.complete(booking);
    booking.updatedAt = new Date();

    return await this.bookingRepository.update(bookingId, booking);
  }

  /**
   * Get all bookings
   * @returns {Array} - All bookings
   */
  async getAllBookings() {
    return await this.bookingRepository.findAll();
  }

  /**
   * Get booking by ID
   * @param {string} bookingId - Booking ID
   * @returns {Object} - Booking
   */
  async getBookingById(bookingId) {
    return await this.bookingRepository.findById(bookingId);
  }
}

module.exports = BookingFacade;
