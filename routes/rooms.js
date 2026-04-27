const express = require('express');
const router = express.Router();

/**
 * GET /api/rooms
 * Get all available rooms
 */
router.get('/', async (req, res) => {
  try {
    const roomRepository = req.app.get('roomRepository');
    const rooms = await roomRepository.findAll();
    
    res.json({
      success: true,
      data: rooms,
      count: rooms.length
    });
  } catch (error) {
    console.error('Error fetching rooms:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch rooms'
    });
  }
});

/**
 * GET /api/rooms/:id
 * Get room by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const roomRepository = req.app.get('roomRepository');
    const room = await roomRepository.findById(parseInt(req.params.id));
    
    if (!room) {
      return res.status(404).json({
        success: false,
        error: 'Room not found'
      });
    }
    
    res.json({
      success: true,
      data: room
    });
  } catch (error) {
    console.error('Error fetching room:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch room'
    });
  }
});

/**
 * GET /api/rooms/search
 * Search rooms by query
 */
router.get('/search', async (req, res) => {
  try {
    const { q: query, capacity, minPrice, maxPrice } = req.query;
    const roomRepository = req.app.get('roomRepository');
    
    let rooms = await roomRepository.findAll();
    
    // Apply filters
    if (query) {
      rooms = rooms.filter(room => 
        room.name.toLowerCase().includes(query.toLowerCase()) ||
        room.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    if (capacity) {
      rooms = rooms.filter(room => room.capacity >= parseInt(capacity));
    }
    
    if (minPrice) {
      rooms = rooms.filter(room => room.price >= parseFloat(minPrice));
    }
    
    if (maxPrice) {
      rooms = rooms.filter(room => room.price <= parseFloat(maxPrice));
    }
    
    res.json({
      success: true,
      data: rooms,
      count: rooms.length,
      filters: { query, capacity, minPrice, maxPrice }
    });
  } catch (error) {
    console.error('Error searching rooms:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to search rooms'
    });
  }
});

/**
 * GET /api/rooms/stats
 * Get room statistics
 */
router.get('/stats', async (req, res) => {
  try {
    const roomRepository = req.app.get('roomRepository');
    const stats = await roomRepository.getStatistics();
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching room statistics:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch room statistics'
    });
  }
});

module.exports = router;
