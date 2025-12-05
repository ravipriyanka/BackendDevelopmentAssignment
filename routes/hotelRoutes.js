/**
 * Hotel Routes
 * Defines API endpoints for hotel-related operations
 */

const express = require('express');
const router = express.Router();
const { searchHotels } = require('../controllers/hotelController');

router.get('/search', searchHotels);

module.exports = router;

