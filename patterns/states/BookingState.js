class BookingState {
  constructor() {
    if (this.constructor === BookingState) {
      throw new Error("BookingState is an abstract class and cannot be instantiated.");
    }
  }

  /**
   * Get the status name of the booking
   * @returns {string}
   */
  getStatus() {
    throw new Error("getStatus() must be implemented by subclass");
  }

  /**
   * Check if booking can be cancelled from this state
   * @returns {boolean}
   */
  canCancel() {
    return false;
  }

  /**
   * Check if booking can be confirmed from this state
   * @returns {boolean}
   */
  canConfirm() {
    return false;
  }

  /**
   * Check if booking can be completed from this state
   * @returns {boolean}
   */
  canComplete() {
    return false;
  }

  /**
   * Transition to cancelled state
   * @param {Booking} booking - The booking instance
   * @returns {BookingState} - New state instance
   */
  cancel(booking) {
    throw new Error(`Cannot cancel from ${this.getStatus()} state`);
  }

  /**
   * Transition to confirmed state
   * @param {Booking} booking - The booking instance
   * @returns {BookingState} - New state instance
   */
  confirm(booking) {
    throw new Error(`Cannot confirm from ${this.getStatus()} state`);
  }

  /**
   * Transition to completed state
   * @param {Booking} booking - The booking instance
   * @returns {BookingState} - New state instance
   */
  complete(booking) {
    throw new Error(`Cannot complete from ${this.getStatus()} state`);
  }
}

module.exports = BookingState;
