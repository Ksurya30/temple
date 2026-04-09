const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const { query } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// API Endpoints

// Get temples
app.get('/api/temples', async (req, res) => {
    try {
        const [rows] = await query('SELECT * FROM temples');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Book a pooja
app.post('/api/bookings', async (req, res) => {
    const { name, date, pooja_type } = req.body;
    if (!name || !date || !pooja_type) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
        const [result] = await query(
            'INSERT INTO bookings (name, date, pooja_type) VALUES (?, ?, ?)',
            [name, date, pooja_type]
        );
        res.status(201).json({ message: 'Booking successful', id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Make a donation
app.post('/api/donations', async (req, res) => {
    const { name, amount } = req.body;
    if (!name || !amount) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
        const [result] = await query(
            'INSERT INTO donations (name, amount) VALUES (?, ?)',
            [name, amount]
        );
        res.status(201).json({ message: 'Donation successful', id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Root endpoint
app.get('/', (req, res) => {
    res.send('Temple API is Running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
