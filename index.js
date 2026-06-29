require('dotenv').config();

const multer = require("multer");
const upload = multer();

const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(upload.none());

// Test API
app.get('/', (req, res) => {
  res.send('Product Management System API is running');
});

// Routes
const routes = require('./routes');
app.use('/api', routes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});