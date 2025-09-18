// routes/clubs.js
const express = require('express');
const Club = require('../models/Club');
const router = express.Router();

// Get all clubs
router.get('/', (req, res) => {
    Club.getAll((err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(results);
    });
});

// Create a new club
router.post('/', (req, res) => {
    const { name, description, imageUrl } = req.body;
    Club.create({ name, description, imageUrl }, (err, result) => {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.status(201).json({ message: 'Club created successfully' });
    });
});

module.exports = router;