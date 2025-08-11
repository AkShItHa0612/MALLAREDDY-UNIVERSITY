const { findUserByEmail } = require('../models/userModel');

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: 'Email and password are required' });

  findUserByEmail(email, (err, user) => {
    if (err) return res.status(500).json({ message: 'DB Error', error: err });
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        role: user.role
      }
    });
  });
};

module.exports = { login };
