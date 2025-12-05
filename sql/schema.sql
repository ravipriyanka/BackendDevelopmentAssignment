-- =====================================================
-- GOODWEEKS TOURISM - Hotel Management Database Schema
-- =====================================================

-- Create the database (run this first if database doesn't exist)
CREATE DATABASE IF NOT EXISTS hotel_management;

-- Use the database
USE hotel_management;

-- =====================================================
-- Table: hotels
-- Stores hotel information with base prices
-- =====================================================
CREATE TABLE IF NOT EXISTS hotels (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    rating DECIMAL(2,1) NOT NULL CHECK (rating >= 0 AND rating <= 5),
    base_price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- Table: markups
-- Stores city-wise markup percentages
-- =====================================================
CREATE TABLE IF NOT EXISTS markups (
    id INT AUTO_INCREMENT PRIMARY KEY,
    city VARCHAR(100) NOT NULL UNIQUE,
    markup DECIMAL(5,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- Sample Data for Hotels Table
-- =====================================================
INSERT INTO hotels (name, city, rating, base_price) VALUES
('Grand Plaza Hotel', 'Mumbai', 4.5, 5000.00),
('Sea View Resort', 'Mumbai', 4.2, 4500.00),
('Taj Residency', 'Mumbai', 5.0, 8000.00),
('Royal Palace Inn', 'Delhi', 4.3, 4000.00),
('Metro Stay', 'Delhi', 3.8, 2500.00),
('Imperial Grand', 'Delhi', 4.8, 7000.00),
('Beach Paradise', 'Goa', 4.6, 6000.00),
('Sunset Villa', 'Goa', 4.4, 5500.00),
('Tropical Retreat', 'Goa', 4.0, 3500.00),
('Lake View Hotel', 'Bangalore', 4.1, 3800.00),
('Tech Park Inn', 'Bangalore', 3.9, 3000.00),
('Garden City Suites', 'Bangalore', 4.5, 5200.00),
('Heritage House', 'Jaipur', 4.7, 4800.00),
('Pink City Resort', 'Jaipur', 4.2, 4200.00),
('Backwater Retreat', 'Kochi', 4.4, 4000.00),
('Marina Bay Hotel', 'Chennai', 4.3, 3600.00),
('Hilltop Resort', 'Shimla', 4.5, 5500.00),
('Snow Peak Lodge', 'Manali', 4.6, 5000.00);

-- =====================================================
-- Sample Data for Markups Table
-- =====================================================
INSERT INTO markups (city, markup) VALUES
('Mumbai', 10.00),
('Delhi', 8.00),
('Goa', 15.00),
('Bangalore', 7.00),
('Jaipur', 12.00);

-- =====================================================
-- Note: Cities without markup entries will use default 5%
-- Example: Kochi, Chennai, Shimla, Manali
-- =====================================================

