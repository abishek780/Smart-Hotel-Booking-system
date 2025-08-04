const Hotel = require('../models/Hotel');

const hotelController = {
  // Get all hotels or filter by location
  async getHotels(req, res) {
    try {
      const { location } = req.query;
      const hotels = await Hotel.getHotelsByLocation(location);
      
      res.status(200).json({
        success: true,
        count: hotels.length,
        data: hotels
      });
    } catch (error) {
      console.error('Error in getHotels controller:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while fetching hotels'
      });
    }
  },

  // Get hotel by ID
  async getHotelById(req, res) {
    try {
      const { id } = req.params;
      const hotel = await Hotel.getHotelById(id);
      
      if (!hotel) {
        return res.status(404).json({
          success: false,
          message: 'Hotel not found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: hotel
      });
    } catch (error) {
      console.error('Error in getHotelById controller:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while fetching hotel'
      });
    }
  },

  // Get available locations
  async getLocations(req, res) {
    try {
      const hotels = await Hotel.getAllHotels();
      const locations = [...new Set(hotels.map(hotel => hotel.location))];
      
      res.status(200).json({
        success: true,
        data: locations
      });
    } catch (error) {
      console.error('Error in getLocations controller:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while fetching locations'
      });
    }
  }
};

module.exports = hotelController; 