require('dotenv').config();

const mysql = require('mysql2');

// Create Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Connect DB
db.connect((err) => {
  if (err) {
    console.error('DB Connection Failed:', err.message);
  } else {
    console.log('MySQL Connected Successfully');
  }
});

module.exports = db;