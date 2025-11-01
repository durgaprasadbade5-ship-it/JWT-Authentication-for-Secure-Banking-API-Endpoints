# JWT Authentication for Secure Banking API Endpoints

## Objective

Learn how to implement secure authentication in an Express.js application using JSON Web Tokens (JWT). This project demonstrates how to generate tokens, verify them in middleware, and protect sensitive API routes to ensure only authorized users can access banking operations.

## Task Description

This is an Express.js banking API with the following features:

- **Login Endpoint** (`/login`): Accepts username and password (hardcoded for this exercise) and returns a signed JWT token upon successful login
- **JWT Middleware**: Verifies JWT token in the Authorization header before allowing access to protected banking routes
- **Banking Routes**: Protected endpoints for viewing account balance, depositing money, and withdrawing money
- **Error Handling**: Manages missing/invalid tokens and insufficient balance scenarios

## Banking API Endpoints

### 1. Login Route
- **Endpoint**: `POST /login`
- **Description**: Authenticate user with hardcoded credentials
- **Request Body**:
  ```json
  {
    "username": "user",
    "password": "password123"
  }
  ```
- **Response**: JWT token on successful authentication
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### 2. Balance Route
- **Endpoint**: `GET /balance`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: View current account balance
- **Response**:
  ```json
  {
    "balance": 5000
  }
  ```

### 3. Deposit Route
- **Endpoint**: `POST /deposit`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
  ```json
  {
    "amount": 1000
  }
  ```
- **Description**: Deposit money into the account
- **Response**:
  ```json
  {
    "message": "Deposit successful",
    "newBalance": 6000
  }
  ```

### 4. Withdraw Route
- **Endpoint**: `POST /withdraw`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
  ```json
  {
    "amount": 500
  }
  ```
- **Description**: Withdraw money from the account
- **Response**:
  ```json
  {
    "message": "Withdrawal successful",
    "newBalance": 5500
  }
  ```

## JWT Middleware Usage

The JWT middleware (`verifyToken`) is applied to all banking routes:

```javascript
app.use('/balance', verifyToken);
app.use('/deposit', verifyToken);
app.use('/withdraw', verifyToken);
```

This middleware:
1. Extracts the JWT token from the Authorization header
2. Verifies the token signature using the secret key
3. Decodes the token to extract user information
4. Passes the decoded token to the next middleware/route handler
5. Returns appropriate error messages if token is missing or invalid

## Setup and Usage

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/amanhazari10/express-jwt-banking-api.git
   cd express-jwt-banking-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   node server.js
   ```

The API will be running on `http://localhost:3000`

## Error Handling

The API handles the following error scenarios:

1. **Missing Token**: Returns 401 Unauthorized if no token is provided
   ```json
   {
     "message": "No token provided"
   }
   ```

2. **Invalid Token**: Returns 401 Unauthorized if token is malformed or invalid
   ```json
   {
     "message": "Invalid token"
   }
   ```

3. **Token Expired**: Returns 401 Unauthorized if token has expired
   ```json
   {
     "message": "Token expired"
   }
   ```

4. **Insufficient Balance**: Returns 400 Bad Request when withdrawal amount exceeds balance
   ```json
   {
     "message": "Insufficient balance"
   }
   ```

5. **Invalid Amount**: Returns 400 Bad Request for invalid deposit/withdraw amounts
   ```json
   {
     "message": "Amount must be greater than 0"
   }
   ```

## cURL Examples

### 1. Login
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username": "user", "password": "password123"}'
```

### 2. Get Balance
```bash
curl -X GET http://localhost:3000/balance \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 3. Deposit Money
```bash
curl -X POST http://localhost:3000/deposit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"amount": 1000}'
```

### 4. Withdraw Money
```bash
curl -X POST http://localhost:3000/withdraw \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"amount": 500}'
```

## Postman Examples

### Import Collection
You can import these requests into Postman for easy testing:

**Login Request:**
- Method: POST
- URL: `http://localhost:3000/login`
- Body (JSON):
  ```json
  {
    "username": "user",
    "password": "password123"
  }
  ```
- Copy the returned token for subsequent requests

**Balance Request:**
- Method: GET
- URL: `http://localhost:3000/balance`
- Headers:
  - Key: `Authorization`
  - Value: `Bearer <token>`

**Deposit Request:**
- Method: POST
- URL: `http://localhost:3000/deposit`
- Headers:
  - Key: `Authorization`
  - Value: `Bearer <token>`
- Body (JSON):
  ```json
  {
    "amount": 1000
  }
  ```

**Withdraw Request:**
- Method: POST
- URL: `http://localhost:3000/withdraw`
- Headers:
  - Key: `Authorization`
  - Value: `Bearer <token>`
- Body (JSON):
  ```json
  {
    "amount": 500
  }
  ```

## Documentation Images

![API Architecture](./1.png)
*Figure 1: Banking API Architecture*

![Request Flow](./2.png)
*Figure 2: JWT Authentication Flow*

![Error Handling](./2.png)
*Figure 3: Error Handling Scenarios*

![Implementation Details](./3.png)
*Figure 4: Implementation Details*

## Features

- ✅ Secure JWT-based authentication
- ✅ Protected banking endpoints
- ✅ Account balance management
- ✅ Deposit and withdrawal operations
- ✅ Comprehensive error handling
- ✅ Input validation
- ✅ Token expiration support

## Technologies Used

- **Express.js**: Web application framework
- **jsonwebtoken**: JWT creation and verification
- **body-parser**: Request body parsing
- **Node.js**: Runtime environment

## License

This project is open source and available under the MIT License.

## Author

Amanhazari10
