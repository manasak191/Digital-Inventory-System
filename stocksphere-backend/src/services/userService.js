const db = require("../config/db");

const getAllUsers = () => {
  return new Promise((resolve, reject) => {
    const sql = `SELECT user_id, name, role FROM users`;
    db.query(sql, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

module.exports = {
  getAllUsers
};