const db = require('../config/db');

// Create user
const createUser = (userData, callback) => {
  const { name, email, password, role } = userData;
  const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, password, role], callback);
};

// Get all users
const getUsers = (callback) => {
  db.query("SELECT * FROM users", callback);
};

module.exports = { createUser, getUsers };