const BookingState = require('./BookingState');

class ConfirmedState extends BookingState {
  getStatus() {
    return 'Confirmed';
  }

  canCancel() {
    return true;
  }

  canComplete() {
    return true;
  }

  cancel(booking) {
    booking.setState(new CancelledState());
    return booking.getState();
  }

  complete(booking) {
    booking.setState(new CompletedState());
    return booking.getState();
  }
}

// Import at the bottom to avoid circular dependency
const CancelledState = require('./CancelledState');
const CompletedState = require('./CompletedState');

module.exports = ConfirmedState;
