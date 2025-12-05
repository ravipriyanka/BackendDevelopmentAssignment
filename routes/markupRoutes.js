/**
 * Markup Routes
 * Defines API endpoints for markup CRUD operations
 */

const express = require('express');
const router = express.Router();
const {
    createMarkup,
    getAllMarkups,
    getMarkupById,
    updateMarkup,
    deleteMarkup
} = require('../controllers/markupController');


router.post('/', createMarkup);


router.get('/', getAllMarkups);


router.get('/:id', getMarkupById);

router.put('/:id', updateMarkup);

router.delete('/:id', deleteMarkup);

module.exports = router;

