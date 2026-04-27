const BookingState = require('./BookingState');

class CompletedState extends BookingState {
  getStatus() {
    return 'Completed';
  }

  // Once completed, no further transitions are allowed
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

module.exports = CompletedState;
