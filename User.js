const { db } = require('../config/db'); // Import the db object

const User = {
    create: (userData, callback) => {
        const { name, email, password, mobile, enrollmentNo, sclass, branch } = userData;
        const query = 'INSERT INTO users (name, email, password, mobile, enrollmentNo, sclass, branch) VALUES (?, ?, ?, ?, ?, ?, ?)';
        db.query(query, [name, email, password, mobile, enrollmentNo, sclass, branch], callback);
    },
    findByEmail: (email, callback) => {
        const query = 'SELECT * FROM users WHERE email = ?';
        db.query(query, [email], callback);
    },
};

module.exports = User;