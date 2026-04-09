-- Create Database
CREATE DATABASE IF NOT EXISTS templedb;
USE templedb;

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    pooja_type VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Donations Table
CREATE TABLE IF NOT EXISTS donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add sample temples table just in case they want to show temple info as per the previous request
CREATE TABLE IF NOT EXISTS temples (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    description TEXT
);

INSERT INTO temples (name, location, description) VALUES 
('Sri Lakshminarayana Temple', 'Hyderabad, Telangana', 'A serene and majestic temple dedicated to Lord Lakshminarayana.'),
('Meenakshi Amman Temple', 'Madurai, Tamil Nadu', 'An ancient temple with historic significance and stunning architecture.');
