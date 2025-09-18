// models/Club.js
const { db } = require('../config/db');

const Club = {
    getAll: (callback) => {
        const query = 'SELECT * FROM clubs';
        db.query(query, callback);
    },
    create: ({ name, description, imageUrl }, callback) => {
        const query = 'INSERT INTO clubs (name, description, imageUrl) VALUES (?, ?, ?)';
        db.query(query, [name, description, imageUrl], callback);
    }
};

module.exports = Club;
