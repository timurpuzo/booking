const BookingState = require('./BookingState');

class CancelledState extends BookingState {
  getStatus() {
    return 'Cancelled';
  }

  // Once cancelled, no further transitions are allowed
  canCancel() {
    return false;
  }

  canConfirm() {
    return false;
  }

  canComplete() {
    return false;
  }
}

module.exports = CancelledState;
