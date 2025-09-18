const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    secret: 'your_secret_key', // Change this to a strong secret
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using HTTPS
}));

// Dummy user data for demonstration
const users = {
    user1: { password: 'password1' },
    user2: { password: 'password2' }
};

// Login route
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Check if user exists and password is correct
    if (users[username] && users[username].password === password) {
        req.session.userId = username; // Store user ID in session
        return res.send('Logged in successfully');
    }

    res.status(401).send('Invalid username or password');
});

// Protected route
app.get('/protected', (req, res) => {
    if (!req.session.userId) {
        return res.status(401).send('Unauthorized');
    }
    res.send(`Protected content for user: ${req.session.userId}`);
});

// Logout route
app.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).send('Could not log out');
        }
        res.send('Logged out successfully');
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});