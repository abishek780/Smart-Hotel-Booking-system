const fs = require('fs').promises;
const path = require('path');

class Hotel {
  constructor() {
    this.dataPath = path.join(__dirname, '../database/hotels.json');
  }

  async getAllHotels() {
    try {
      const data = await fs.readFile(this.dataPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading hotels data:', error);
      return [];
    }
  }

  async getHotelsByLocation(location) {
    try {
      const hotels = await this.getAllHotels();
      if (!location) return hotels;
      
      return hotels.filter(hotel => 
        hotel.location.toLowerCase().includes(location.toLowerCase())
      );
    } catch (error) {
      console.error('Error filtering hotels by location:', error);
      return [];
    }
  }

  async getHotelById(id) {
    try {
      const hotels = await this.getAllHotels();
      return hotels.find(hotel => hotel.id === parseInt(id));
    } catch (error) {
      console.error('Error getting hotel by ID:', error);
      return null;
    }
  }
}

module.exports = new Hotel(); 