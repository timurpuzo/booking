const express = require('express');
const router = express.Router();

/**
 * POST /api/bookings
 * Create a new booking
 */
router.post('/', async (req, res) => {
  try {
    const bookingFacade = req.app.get('bookingFacade');
    const booking = await bookingFacade.createBooking(req.body);
    
    res.status(201).json({
      success: true,
      data: booking,
      message: 'Booking created successfully'
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to create booking'
    });
  }
});

/**
 * GET /api/bookings
 * Get all bookings
 */
router.get('/', async (req, res) => {
  try {
    const bookingFacade = req.app.get('bookingFacade');
    const bookings = await bookingFacade.getAllBookings();
    
    res.json({
      success: true,
      data: bookings,
      count: bookings.length
    });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch bookings'
    });
  }
});

/**
 * GET /api/bookings/:id
 * Get booking by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const bookingFacade = req.app.get('bookingFacade');
    const booking = await bookingFacade.getBookingById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }
    
    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch booking'
    });
  }
});

/**
 * POST /api/bookings/:id/cancel
 * Cancel a booking
 */
router.post('/:id/cancel', async (req, res) => {
  try {
    const bookingFacade = req.app.get('bookingFacade');
    const booking = await bookingFacade.cancelBooking(req.params.id);
    
    res.json({
      success: true,
      data: booking,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to cancel booking'
    });
  }
});

/**
 * POST /api/bookings/:id/confirm
 * Confirm a booking
 */
router.post('/:id/confirm', async (req, res) => {
  try {
    const bookingFacade = req.app.get('bookingFacade');
    const booking = await bookingFacade.confirmBooking(req.params.id);
    
    res.json({
      success: true,
      data: booking,
      message: 'Booking confirmed successfully'
    });
  } catch (error) {
    console.error('Error confirming booking:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to confirm booking'
    });
  }
});

/**
 * POST /api/bookings/:id/complete
 * Complete a booking
 */
router.post('/:id/complete', async (req, res) => {
  try {
    const bookingFacade = req.app.get('bookingFacade');
    const booking = await bookingFacade.completeBooking(req.params.id);
    
    res.json({
      success: true,
      data: booking,
      message: 'Booking completed successfully'
    });
  } catch (error) {
    console.error('Error completing booking:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to complete booking'
    });
  }
});

/**
 * GET /api/bookings/room/:roomId/availability
 * Check room availability for dates
 */
router.get('/room/:roomId/availability', async (req, res) => {
  try {
    const { roomId } = req.params;
    const { checkIn, checkOut } = req.query;
    
    if (!checkIn || !checkOut) {
      return res.status(400).json({
        success: false,
        error: 'checkIn and checkOut dates are required'
      });
    }
    
    const bookingFacade = req.app.get('bookingFacade');
    const isAvailable = await bookingFacade.checkAvailability(
      parseInt(roomId), 
      checkIn, 
      checkOut
    );
    
    res.json({
      success: true,
      data: {
        roomId: parseInt(roomId),
        checkIn,
        checkOut,
        isAvailable
      }
    });
  } catch (error) {
    console.error('Error checking availability:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to check availability'
    });
  }
});

/**
 * GET /api/bookings/stats
 * Get booking statistics
 */
router.get('/stats', async (req, res) => {
  try {
    const bookingRepository = req.app.get('bookingRepository');
    const stats = await bookingRepository.getStatistics();
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching booking statistics:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch booking statistics'
    });
  }
});

module.exports = router;
