const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotelController');

// GET /api/hotels - Get all hotels or filter by location
router.get('/', hotelController.getHotels);

// GET /api/hotels/locations - Get all available locations
router.get('/locations', hotelController.getLocations);

// GET /api/hotels/:id - Get hotel by ID
router.get('/:id', hotelController.getHotelById);

module.exports = router; 