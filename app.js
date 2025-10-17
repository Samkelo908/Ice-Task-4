const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Initialize SQLite database
const db = new sqlite3.Database(':memory:');

// Create users table and insert sample data
db.serialize(() => {
  db.run(`CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    email TEXT,
    role TEXT
  )`);

  db.run(`INSERT INTO users (username, password, email, role) VALUES 
    ('admin', 'admin123', 'admin@example.com', 'administrator'),
    ('john_doe', 'password123', 'john@example.com', 'user'),
    ('jane_smith', 'secret456', 'jane@example.com', 'user')`);
});

// VULNERABLE LOGIN ENDPOINT - SQL Injection vulnerability
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // VULNERABLE CODE: Direct string concatenation in SQL query
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  console.log('Executing query:', query);

  db.get(query, (err, row) => {
    if (err) {
      res.status(500).json({ 
        success: false, 
        message: 'Database error',
        error: err.message 
      });
    } else if (row) {
      res.json({ 
        success: true, 
        message: 'Login successful!',
        user: {
          username: row.username,
          email: row.email,
          role: row.role
        }
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Vulnerable application running on http://localhost:${PORT}`);
  console.log('WARNING: This application contains intentional security vulnerabilities for educational purposes only!');
});