
const { pool } = require('../config/db');


const DEFAULT_MARKUP = 5;

/**
 * Search Hotels API
 * GET /api/hotels/search
 */
const searchHotels = async (req, res) => {
    try {

        const { city, check_in, check_out } = req.query;

 
        if (!city || !check_in || !check_out) {
            return res.status(400).json({
                success: false,
                message: 'Missing required parameters. Please provide city, check_in, and check_out dates.'
            });
        }

   
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(check_in) || !dateRegex.test(check_out)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid date format. Please use YYYY-MM-DD format.'
            });
        }


        if (new Date(check_out) <= new Date(check_in)) {
            return res.status(400).json({
                success: false,
                message: 'Check-out date must be after check-in date.'
            });
        }


        const [hotels] = await pool.execute(
            'SELECT id, name, city, rating, base_price FROM hotels WHERE LOWER(city) = LOWER(?)',
            [city]
        );

        if (hotels.length === 0) {
            return res.status(404).json({
                success: false,
                message: `No hotels found in ${city}`
            });
        }

        const [markupResult] = await pool.execute(
            'SELECT markup FROM markups WHERE LOWER(city) = LOWER(?)',
            [city]
        );

        const markup = markupResult.length > 0 ? markupResult[0].markup : DEFAULT_MARKUP;

        const hotelsWithPricing = hotels.map(hotel => {
            const basePrice = parseFloat(hotel.base_price);
            const markupAmount = (basePrice * markup) / 100;
            const finalPrice = basePrice + markupAmount;

            return {
                id: hotel.id,
                name: hotel.name,
                city: hotel.city,
                rating: parseFloat(hotel.rating),
                base_price: basePrice,
                markup_percentage: markup,
                markup_amount: Math.round(markupAmount * 100) / 100,  // Round to 2 decimals
                final_price: Math.round(finalPrice * 100) / 100       // Round to 2 decimals
            };
        });

   
        const checkInDate = new Date(check_in);
        const checkOutDate = new Date(check_out);
        const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));


        return res.status(200).json({
            success: true,
            message: 'Hotels fetched successfully',
            data: {
                city: city,
                check_in: check_in,
                check_out: check_out,
                nights: nights,
                markup_applied: `${markup}%`,
                total_hotels: hotelsWithPricing.length,
                hotels: hotelsWithPricing
            }
        });

    } catch (error) {
        console.error('Error in searchHotels:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

module.exports = {
    searchHotels
};

