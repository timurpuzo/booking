const { v4: uuidv4 } = require('uuid');
const PendingState = require('../states/PendingState');

class ReservationBuilder {
  constructor() {
    this.reset();
  }

  reset() {
    this._reservation = {
      id: uuidv4(),
      customerInfo: {
        name: null,
        email: null,
        phone: null
      },
      dates: {
        checkIn: null,
        checkOut: null
      },
      room: null,
      specialRequests: [],
      pricing: {
        basePrice: 0,
        totalPrice: 0,
        strategy: 'standard'
      },
      state: new PendingState(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    return this;
  }

  setCustomerName(name) {
    this._reservation.customerInfo.name = name;
    return this;
  }

  setCustomerEmail(email) {
    this._reservation.customerInfo.email = email;
    return this;
  }

  setCustomerPhone(phone) {
    this._reservation.customerInfo.phone = phone;
    return this;
  }

  setCustomerInfo(customerInfo) {
    this._reservation.customerInfo = { ...this._reservation.customerInfo, ...customerInfo };
    return this;
  }

  setDates(checkIn, checkOut) {
    this._reservation.dates.checkIn = new Date(checkIn);
    this._reservation.dates.checkOut = new Date(checkOut);
    return this;
  }

  setRoom(room) {
    this._reservation.room = room;
    return this;
  }

  setBasePrice(price) {
    this._reservation.pricing.basePrice = price;
    return this;
  }

  setTotalPrice(price) {
    this._reservation.pricing.totalPrice = price;
    return this;
  }

  setPricingStrategy(strategy) {
    this._reservation.pricing.strategy = strategy;
    return this;
  }

  addSpecialRequest(request) {
    this._reservation.specialRequests.push(request);
    return this;
  }

  setSpecialRequests(requests) {
    this._reservation.specialRequests = [...requests];
    return this;
  }

  setState(state) {
    this._reservation.state = state;
    return this;
  }

  build() {
    // Validation
    if (!this._reservation.customerInfo.name) {
      throw new Error('Customer name is required');
    }

    if (!this._reservation.dates.checkIn || !this._reservation.dates.checkOut) {
      throw new Error('Check-in and check-out dates are required');
    }

    if (!this._reservation.room) {
      throw new Error('Room selection is required');
    }

    if (this._reservation.dates.checkOut <= this._reservation.dates.checkIn) {
      throw new Error('Check-out date must be after check-in date');
    }

    // Update timestamp
    this._reservation.updatedAt = new Date();

    // Return a copy to prevent external modification
    return { ...this._reservation };
  }

  // Get current reservation for debugging
  getCurrentReservation() {
    return { ...this._reservation };
  }
}

module.exports = ReservationBuilder;
