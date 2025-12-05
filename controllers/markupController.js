/**
 * Markup Controller
 * Handles CRUD operations for city-wise markup management
 */

const { pool } = require('../config/db');

/**
 * Create Markup
 * POST /api/markups
 */
const createMarkup = async (req, res) => {
    try {
        const { city, markup } = req.body;
        if (!city || markup === undefined) {
            return res.status(400).json({
                success: false,
                message: 'City and markup are required fields'
            });
        }

       
        if (typeof markup !== 'number' || markup < 0) {
            return res.status(400).json({
                success: false,
                message: 'Markup must be a positive number'
            });
        }

       
        const [existing] = await pool.execute(
            'SELECT id FROM markups WHERE LOWER(city) = LOWER(?)',
            [city]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                message: `Markup for ${city} already exists. Use PUT to update.`
            });
        }

        
        const [result] = await pool.execute(
            'INSERT INTO markups (city, markup) VALUES (?, ?)',
            [city, markup]
        );

        return res.status(201).json({
            success: true,
            message: 'Markup created successfully',
            data: {
                id: result.insertId,
                city: city,
                markup: markup
            }
        });

    } catch (error) {
        console.error('Error in createMarkup:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

/**
 * Get All Markups
 * GET /api/markups
 * 
 * Returns list of all markup entries
 */
const getAllMarkups = async (req, res) => {
    try {
        const [markups] = await pool.execute(
            'SELECT id, city, markup, created_at, updated_at FROM markups ORDER BY city ASC'
        );

        return res.status(200).json({
            success: true,
            message: 'Markups fetched successfully',
            data: {
                total: markups.length,
                markups: markups
            }
        });

    } catch (error) {
        console.error('Error in getAllMarkups:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

/**
 * Get Single Markup by ID
 * GET /api/markups/:id
 * 
 * Returns a single markup entry
 */
const getMarkupById = async (req, res) => {
    try {
        const { id } = req.params;

        const [markups] = await pool.execute(
            'SELECT id, city, markup, created_at, updated_at FROM markups WHERE id = ?',
            [id]
        );

        if (markups.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Markup not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Markup fetched successfully',
            data: markups[0]
        });

    } catch (error) {
        console.error('Error in getMarkupById:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

/**
 * Update Markup
 * PUT /api/markups/:id
 * 
 * Body: { city?: string, markup?: number }
 * Updates an existing markup entry
 */
const updateMarkup = async (req, res) => {
    try {
        const { id } = req.params;
        const { city, markup } = req.body;

      
        if (!city && markup === undefined) {
            return res.status(400).json({
                success: false,
                message: 'At least one field (city or markup) is required to update'
            });
        }

     
        if (markup !== undefined && (typeof markup !== 'number' || markup < 0)) {
            return res.status(400).json({
                success: false,
                message: 'Markup must be a positive number'
            });
        }

   
        const [existing] = await pool.execute(
            'SELECT id FROM markups WHERE id = ?',
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Markup not found'
            });
        }

        // Build update query dynamically
        let updateQuery = 'UPDATE markups SET ';
        const updateValues = [];

        if (city) {
            updateQuery += 'city = ?, ';
            updateValues.push(city);
        }
        if (markup !== undefined) {
            updateQuery += 'markup = ?, ';
            updateValues.push(markup);
        }

        // Remove trailing comma and add WHERE clause
        updateQuery = updateQuery.slice(0, -2) + ' WHERE id = ?';
        updateValues.push(id);

        // Execute update
        await pool.execute(updateQuery, updateValues);

        // Fetch updated record
        const [updated] = await pool.execute(
            'SELECT id, city, markup, created_at, updated_at FROM markups WHERE id = ?',
            [id]
        );

        return res.status(200).json({
            success: true,
            message: 'Markup updated successfully',
            data: updated[0]
        });

    } catch (error) {
        console.error('Error in updateMarkup:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

/**
 * Delete Markup
 * DELETE /api/markups/:id
 * 
 * Deletes a markup entry
 */
const deleteMarkup = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if markup exists
        const [existing] = await pool.execute(
            'SELECT id, city FROM markups WHERE id = ?',
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Markup not found'
            });
        }

        // Delete the markup
        await pool.execute('DELETE FROM markups WHERE id = ?', [id]);

        return res.status(200).json({
            success: true,
            message: `Markup for ${existing[0].city} deleted successfully`,
            data: {
                deleted_id: parseInt(id)
            }
        });

    } catch (error) {
        console.error('Error in deleteMarkup:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

module.exports = {
    createMarkup,
    getAllMarkups,
    getMarkupById,
    updateMarkup,
    deleteMarkup
};

