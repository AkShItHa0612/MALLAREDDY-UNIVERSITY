const db = require('../db');

const findUserByEmail = (email, callback) => {
  const query = 'SELECT * FROM users WHERE email = ?';
  db.query(query, [email], (err, results) => {
    if (err) return callback(err, null);
    return callback(null, results[0]); // just 1 user
  });
};

module.exports = {
  findUserByEmail
};
