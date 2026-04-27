const BookingState = require('./BookingState');

class PendingState extends BookingState {
  getStatus() {
    return 'Pending';
  }

  canCancel() {
    return true;
  }

  canConfirm() {
    return true;
  }

  cancel(booking) {
    booking.setState(new CancelledState());
    return booking.getState();
  }

  confirm(booking) {
    booking.setState(new ConfirmedState());
    return booking.getState();
  }
}

// Import at the bottom to avoid circular dependency
const CancelledState = require('./CancelledState');
const ConfirmedState = require('./ConfirmedState');

module.exports = PendingState;
