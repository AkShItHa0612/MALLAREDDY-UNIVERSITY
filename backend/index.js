const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const db = require('./db'); // importing DB

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Base route
app.get('/', (req, res) => {
  res.send("🎓 University Portal Backend is Running!");
});

// Future API routes will go here
// app.use('/api/auth', require('./routes/authRoutes'));

app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
// add near top
const authRoutes = require('./routes/authRoutes');

// after app.use(cors())
app.use('/api/auth', authRoutes);
