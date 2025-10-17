# SQL Injection Vulnerability - Educational Project

## What is SQL Injection?

SQL Injection is a web security vulnerability where attackers can manipulate database queries by injecting malicious SQL code through user input fields.

## How This Application is Vulnerable

**Vulnerable Code (Line in app.js):**
```javascript
const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
```

The application uses string concatenation to build SQL queries, allowing attackers to inject SQL commands.

## How to Exploit

**Test Case 1: Bypass Authentication**
- Username: `admin' OR '1'='1`
- Password: `anything`

This bypasses login because `'1'='1'` is always true.

## How to Fix

**Use Parameterized Queries:**
```javascript
const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
db.get(query, [username, password], (err, row) => {
  // Safe code
});
```

## Running the Application
```bash
npm install
node app.js
```

Visit: http://localhost:3000

## Additional Security Measures
1. Use parameterized queries (ALWAYS)
2. Hash passwords (use bcrypt)
3. Validate and sanitize all user input
4. Use an ORM like Sequelize
5. Implement proper error handling