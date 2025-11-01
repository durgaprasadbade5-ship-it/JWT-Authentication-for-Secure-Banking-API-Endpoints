const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'your-secret-key-keep-this-safe';

// Middleware
app.use(bodyParser.json());

// In-memory account balance (for demo purposes)
let accountBalance = 5000;

// Hardcoded credentials
const validUser = {
  username: 'user',
  password: 'password123'
};

// JWT Verification Middleware
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  
  // Check if authorization header exists
  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided' });
  }

  // Extract token from "Bearer <token>" format
  const token = authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'Invalid token format' });
  }

  // Verify the token
  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Token expired' });
      }
      return res.status(401).json({ message: 'Invalid token' });
    }
    
    // Attach decoded token to request for use in next handler
    req.user = decoded;
    next();
  });
};

// Login Route - POST /login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Validate request body
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  // Check credentials
  if (username === validUser.username && password === validUser.password) {
    // Create JWT token
    const token = jwt.sign(
      { username: username, iat: Date.now() },
      SECRET_KEY,
      { expiresIn: '1h' } // Token expires in 1 hour
    );
    return res.status(200).json({ token: token });
  } else {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Balance Route - GET /balance
app.get('/balance', verifyToken, (req, res) => {
  res.status(200).json({ 
    message: 'Balance retrieved successfully',
    balance: accountBalance 
  });
});

// Deposit Route - POST /deposit
app.post('/deposit', verifyToken, (req, res) => {
  const { amount } = req.body;

  // Validate amount
  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Amount must be greater than 0' });
  }

  if (typeof amount !== 'number') {
    return res.status(400).json({ message: 'Amount must be a number' });
  }

  // Perform deposit
  accountBalance += amount;
  
  res.status(200).json({
    message: 'Deposit successful',
    depositAmount: amount,
    newBalance: accountBalance
  });
});

// Withdraw Route - POST /withdraw
app.post('/withdraw', verifyToken, (req, res) => {
  const { amount } = req.body;

  // Validate amount
  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Amount must be greater than 0' });
  }

  if (typeof amount !== 'number') {
    return res.status(400).json({ message: 'Amount must be a number' });
  }

  // Check if sufficient balance
  if (amount > accountBalance) {
    return res.status(400).json({ 
      message: 'Insufficient balance',
      currentBalance: accountBalance,
      attemptedWithdrawal: amount
    });
  }

  // Perform withdrawal
  accountBalance -= amount;
  
  res.status(200).json({
    message: 'Withdrawal successful',
    withdrawalAmount: amount,
    newBalance: accountBalance
  });
});

// Error handling for undefined routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Banking API Server is running on http://localhost:${PORT}`);
});
