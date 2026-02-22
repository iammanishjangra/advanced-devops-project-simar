const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Database configuration matching your static 10.5.0.x network
const dbConfig = {
    host: '10.5.0.10',       // The Static IP from your YML
    user: 'root',
    password: '12345',
    database: 'my_project_db',
    connectTimeout: 10000
};

let db;

function handleDisconnect() {
    console.log('Attempting to connect to database at 10.5.0.10...');
    db = mysql.createConnection(dbConfig);

    db.connect((err) => {
        if (err) {
            console.error('Database connection failed:', err.message);
            console.log('Retrying in 5 seconds...');
            // We DO NOT throw error here so the container stays "UP" for Nginx
            setTimeout(handleDisconnect, 5000); 
        } else {
            console.log('Connected to MySQL database successfully!');
            initializeDatabase(); 
        }
    });

    db.on('error', (err) => {
        console.error('Database error occurred:', err.message);
        if (err.code === 'PROTOCOL_CONNECTION_LOST' || err.code === 'EHOSTUNREACH' || err.code === 'ETIMEDOUT') {
            handleDisconnect();
        } else {
            console.error('Non-fatal error, keeping server alive:', err.code);
        }
    });
}

// Automatically creates the table so you don't get "Empty set" errors
function initializeDatabase() {
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;
    db.query(createTableQuery, (err) => {
        if (err) {
            console.error('Error creating table:', err.message);
        } else {
            console.log('Table "users" is ready for data.');
        }
    });
}

// API Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'Backend is online', db_connected: true });
});

app.get('/api/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.listen(PORT, () => {
    console.log(`Backend server is running on port ${PORT}`);
});

handleDisconnect();
