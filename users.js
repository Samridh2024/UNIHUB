const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const router = express.Router();

// USER REGISTRATION ROUTE
router.post('/register', async (req, res) => {
    // Step 3: Log incoming request body to check for missing fields
    console.log("Received data at /register:", req.body);

    // Rename 'class' to 'sclass' because 'class' is a reserved word
    const { name, email, password, mobile, enrollmentNo, class: sclass, branch } = req.body;

    // Validate inputs
    if (!name || !email || !password || !mobile || !enrollmentNo || !sclass || !branch) {
        return res.status(400).json({ error: "All fields are required" });
    }

    try {
        // Hash the password using bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create the user in the database
        User.create(
            { name, email, password: hashedPassword, mobile, enrollmentNo, sclass, branch },
            (err, result) => {
                if (err) {
                    return res.status(400).json({ error: err.message });
                }
                res.status(201).json({ message: 'User registered successfully' });
            }
        );
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
