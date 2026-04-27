const express = require('express');
const cors = require('cors');
const path = require('path');

// Import repositories
const BookingRepository = require('./models/BookingRepository');
const RoomRepository = require('./models/RoomRepository');

// Import facade
const BookingFacade = require('./patterns/facades/BookingFacade');

// Import routes
const roomsRouter = require('./routes/rooms');
const bookingsRouter = require('./routes/bookings');

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from React app (in production)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/build')));
}

// Initialize repositories
const bookingRepository = new BookingRepository();
const roomRepository = new RoomRepository();

// Initialize facade
const bookingFacade = new BookingFacade(bookingRepository, roomRepository);

// Make repositories and facade available to routes
app.set('bookingRepository', bookingRepository);
app.set('roomRepository', roomRepository);
app.set('bookingFacade', bookingFacade);

// API Routes
app.use('/api/rooms', roomsRouter);
app.use('/api/bookings', bookingsRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'LuxeStay Mini Booking API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Pricing strategies endpoint
app.get('/api/pricing-strategies', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: 'standard',
        name: 'Standard Pricing',
        description: 'Base room rate without any modifications',
        example: '$100/night stays $100/night'
      },
      {
        id: 'weekend',
        name: 'Weekend Surcharge',
        description: '20% surcharge on Friday and Saturday nights',
        example: '$100/night becomes $120/night on weekends'
      },
      {
        id: 'peak',
        name: 'Peak Season Pricing',
        description: '50% surcharge during peak season (June-August, December)',
        example: '$100/night becomes $150/night during summer holidays'
      },
      {
        id: 'early_bird',
        name: 'Early Bird Discount',
        description: '10% discount for bookings made 30+ days in advance',
        example: '$100/night becomes $90/night for early bookings'
      }
    ]
  });
});

// Catch-all handler for React app (in production)
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🏨 LuxeStay Mini Booking API running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🏠 Rooms API: http://localhost:${PORT}/api/rooms`);
  console.log(`📅 Bookings API: http://localhost:${PORT}/api/bookings`);
  console.log(`💰 Pricing strategies: http://localhost:${PORT}/api/pricing-strategies`);
});

module.exports = app;
