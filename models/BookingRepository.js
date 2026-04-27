class BookingRepository {
  constructor() {
    this.bookings = [];
    this.nextId = 1;
  }

  /**
   * Save a new booking
   * @param {Object} booking - Booking object
   * @returns {Object} - Saved booking
   */
  async save(booking) {
    // Ensure booking has an ID
    if (!booking.id) {
      booking.id = this.generateId();
    }

    // Add timestamp
    booking.createdAt = new Date();
    booking.updatedAt = new Date();

    // Store booking
    this.bookings.push(booking);

    return booking;
  }

  /**
   * Update an existing booking
   * @param {string} id - Booking ID
   * @param {Object} bookingData - Updated booking data
   * @returns {Object} - Updated booking
   */
  async update(id, bookingData) {
    const index = this.bookings.findIndex(booking => booking.id === id);
    
    if (index === -1) {
      throw new Error('Booking not found');
    }

    // Update booking
    this.bookings[index] = {
      ...this.bookings[index],
      ...bookingData,
      id, // Ensure ID doesn't change
      updatedAt: new Date()
    };

    return this.bookings[index];
  }

  /**
   * Find booking by ID
   * @param {string} id - Booking ID
   * @returns {Object|null} - Booking or null if not found
   */
  async findById(id) {
    return this.bookings.find(booking => booking.id === id) || null;
  }

  /**
   * Find all bookings
   * @returns {Array} - All bookings
   */
  async findAll() {
    return [...this.bookings];
  }

  /**
   * Find bookings by room ID
   * @param {number} roomId - Room ID
   * @returns {Array} - Bookings for the room
   */
  async findByRoomId(roomId) {
    return this.bookings.filter(booking => booking.room.id === roomId);
  }

  /**
   * Find bookings by customer name
   * @param {string} customerName - Customer name
   * @returns {Array} - Bookings for the customer
   */
  async findByCustomerName(customerName) {
    return this.bookings.filter(booking => 
      booking.customerInfo.name.toLowerCase().includes(customerName.toLowerCase())
    );
  }

  /**
   * Find bookings by status
   * @param {string} status - Booking status
   * @returns {Array} - Bookings with the specified status
   */
  async findByStatus(status) {
    return this.bookings.filter(booking => booking.state.getStatus() === status);
  }

  /**
   * Delete a booking
   * @param {string} id - Booking ID
   * @returns {boolean} - True if deleted, false if not found
   */
  async delete(id) {
    const index = this.bookings.findIndex(booking => booking.id === id);
    
    if (index === -1) {
      return false;
    }

    this.bookings.splice(index, 1);
    return true;
  }

  /**
   * Get booking statistics
   * @returns {Object} - Booking statistics
   */
  async getStatistics() {
    const total = this.bookings.length;
    const statusCounts = {};
    
    // Count by status
    this.bookings.forEach(booking => {
      const status = booking.state.getStatus();
      statusCounts[status] = (statusCounts[status] || 0) + 1;
    });

    // Calculate revenue (only from confirmed and completed bookings)
    const revenue = this.bookings
      .filter(booking => ['Confirmed', 'Completed'].includes(booking.state.getStatus()))
      .reduce((total, booking) => total + booking.pricing.totalPrice, 0);

    return {
      total,
      statusCounts,
      revenue,
      averageBookingValue: total > 0 ? revenue / total : 0
    };
  }

  /**
   * Clear all bookings (for testing/reset)
   */
  async clear() {
    this.bookings = [];
    this.nextId = 1;
  }

  /**
   * Generate a unique ID
   * @returns {string} - Unique ID
   */
  generateId() {
    return `booking_${this.nextId++}_${Date.now()}`;
  }
}

module.exports = BookingRepository;
