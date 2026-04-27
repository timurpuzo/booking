class RoomRepository {
  constructor() {
    this.rooms = [
      {
        id: 1,
        name: 'Cozy Single',
        description: 'Perfect for solo travelers',
        price: 50,
        capacity: 1,
        amenities: ['WiFi', 'TV', 'Mini-fridge'],
        images: ['room1.jpg']
      },
      {
        id: 2,
        name: 'Comfortable Double',
        description: 'Ideal for couples',
        price: 80,
        capacity: 2,
        amenities: ['WiFi', 'TV', 'Mini-fridge', 'Coffee maker'],
        images: ['room2.jpg']
      },
      {
        id: 3,
        name: 'Spacious Suite',
        description: 'Luxury suite for families',
        price: 150,
        capacity: 4,
        amenities: ['WiFi', 'TV', 'Mini-fridge', 'Coffee maker', 'Balcony', 'Work desk'],
        images: ['room3.jpg']
      },
      {
        id: 4,
        name: 'Deluxe Suite',
        description: 'Premium experience with ocean view',
        price: 200,
        capacity: 6,
        amenities: ['WiFi', 'TV', 'Mini-fridge', 'Coffee maker', 'Balcony', 'Work desk', 'Kitchenette', 'Jacuzzi'],
        images: ['room4.jpg']
      },
      {
        id: 5,
        name: 'Economy Room',
        description: 'Budget-friendly option',
        price: 35,
        capacity: 1,
        amenities: ['WiFi', 'Shared bathroom'],
        images: ['room5.jpg']
      }
    ];
  }

  /**
   * Find room by ID
   * @param {number} id - Room ID
   * @returns {Object|null} - Room or null if not found
   */
  async findById(id) {
    return this.rooms.find(room => room.id === id) || null;
  }

  /**
   * Find all rooms
   * @returns {Array} - All rooms
   */
  async findAll() {
    return [...this.rooms];
  }

  /**
   * Find rooms by capacity
   * @param {number} minCapacity - Minimum capacity required
   * @returns {Array} - Rooms with sufficient capacity
   */
  async findByCapacity(minCapacity) {
    return this.rooms.filter(room => room.capacity >= minCapacity);
  }

  /**
   * Find rooms by price range
   * @param {number} minPrice - Minimum price
   * @param {number} maxPrice - Maximum price
   * @returns {Array} - Rooms within price range
   */
  async findByPriceRange(minPrice, maxPrice) {
    return this.rooms.filter(room => 
      room.price >= minPrice && room.price <= maxPrice
    );
  }

  /**
   * Search rooms by name or description
   * @param {string} query - Search query
   * @returns {Array} - Matching rooms
   */
  async search(query) {
    const searchTerm = query.toLowerCase();
    return this.rooms.filter(room => 
      room.name.toLowerCase().includes(searchTerm) ||
      room.description.toLowerCase().includes(searchTerm)
    );
  }

  /**
   * Get room statistics
   * @returns {Object} - Room statistics
   */
  async getStatistics() {
    const total = this.rooms.length;
    const averagePrice = this.rooms.reduce((sum, room) => sum + room.price, 0) / total;
    const maxCapacity = Math.max(...this.rooms.map(room => room.capacity));
    const minPrice = Math.min(...this.rooms.map(room => room.price));
    const maxPrice = Math.max(...this.rooms.map(room => room.price));

    return {
      total,
      averagePrice,
      maxCapacity,
      priceRange: { min: minPrice, max: maxPrice }
    };
  }

  /**
   * Add a new room
   * @param {Object} roomData - Room data
   * @returns {Object} - Created room
   */
  async create(roomData) {
    const newRoom = {
      id: Math.max(...this.rooms.map(room => room.id)) + 1,
      ...roomData,
      amenities: roomData.amenities || [],
      images: roomData.images || []
    };

    this.rooms.push(newRoom);
    return newRoom;
  }

  /**
   * Update a room
   * @param {number} id - Room ID
   * @param {Object} roomData - Updated room data
   * @returns {Object} - Updated room
   */
  async update(id, roomData) {
    const index = this.rooms.findIndex(room => room.id === id);
    
    if (index === -1) {
      throw new Error('Room not found');
    }

    this.rooms[index] = {
      ...this.rooms[index],
      ...roomData,
      id // Ensure ID doesn't change
    };

    return this.rooms[index];
  }

  /**
   * Delete a room
   * @param {number} id - Room ID
   * @returns {boolean} - True if deleted, false if not found
   */
  async delete(id) {
    const index = this.rooms.findIndex(room => room.id === id);
    
    if (index === -1) {
      return false;
    }

    this.rooms.splice(index, 1);
    return true;
  }
}

module.exports = RoomRepository;
