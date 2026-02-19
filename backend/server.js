const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Database connection using the service name 'db'
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'db', 
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'your_password',
  database: process.env.DB_NAME || 'your_database'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL container.');
});

// Health check endpoint for DevOps monitoring
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', service: 'Backend' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
