const express = require('express');
const mysql = require('mysql2');
const app = express();
app.use(express.json());

const db = mysql.createPool({
    host: 'db', // Docker Service Discovery
    user: 'root',
    password: '12345',
    database: 'my_project_db',
});

app.post('/api/v1/process', (req, res) => {
    const name = req.body.input;
    // Insert into your MySQL table
    db.query("INSERT INTO user_inputs (content) VALUES (?)", [name], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ status: 'Success' });
    });
});

app.listen(3000, () => console.log('Backend listening on 3000'));
