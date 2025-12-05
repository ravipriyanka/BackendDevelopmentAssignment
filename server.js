/**
 * GOODWEEKS TOURISM - Hotel Management Backend
 * Main Server Entry Point
 * 
 * This is the main file that starts the Express server
 * and connects all the routes together.
 */


require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { testConnection } = require('./config/db');

// Import routes
const hotelRoutes = require('./routes/hotelRoutes');
const markupRoutes = require('./routes/markupRoutes');

// Initialize Express app
const app = express();

// Set port from environment or default to 3000
const PORT = process.env.PORT || 3000;


app.use(cors());

app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// =====================================================
// API Routes
// =====================================================

// Hotel routes - /api/hotels
app.use('/api/hotels', hotelRoutes);

// Markup routes - /api/markups
app.use('/api/markups', markupRoutes);


// =====================================================
// 404 Handler - For undefined routes
// =====================================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        requested_url: req.originalUrl
    });
});

// =====================================================
// Global Error Handler
// =====================================================

app.use((err, req, res, next) => {
    console.error('Global Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// =====================================================
// Start Server
// =====================================================

const startServer = async () => {
    // Test database connection before starting server
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
        console.log('Server starting without database connection.');
        console.log('   Make sure MySQL is running and credentials are correct.');
    }

    // Start the server
    app.listen(PORT, () => {
        console.log(` Server is running on port ${PORT}`);

    });
};

// Start the server
startServer();

