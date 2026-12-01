# 🌸 Flower Shop API

A RESTful API for managing an online flower shop.

## 📌 Project Overview

**Flower Shop API** is a Backend REST API developed as part of a Backend REST mini-project.

The application allows users to register and log in, and provides CRUD operations for managing flowers in an online flower shop.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- dotenv

## 📁 Project Structure

```text
flower-shop-api/
│
├── Controllers/
│   ├── flowerController.js
│   └── userController.js
│
├── Middleware/
│   └── authMiddleware.js
│
├── Models/
│   ├── flower.js
│   └── user.js
│
├── Routes/
│   ├── flowerRouter.js
│   └── userRouter.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/rjilirim67-cloud/flower-shop-api.git
```

### 2. Navigate to the project folder

```bash
cd flower-shop-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory of the project.

Copy the configuration from `.env.example` and update the values according to your environment.

### 5. Start the server

```bash
npm run dev
```

The server will run on the port configured in your environment variables.

## 🔐 Environment Variables

The application uses the following environment variables:

| Variable | Description |
|---|---|
| PORT | Server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret key used to sign JWT tokens |
| JWT_EXPIRES_IN | JWT expiration time |

**Important:** Never share or upload your real `.env` file to GitHub.

## ✨ Features

### User Management

- User registration
- User login
- Password hashing with bcrypt
- JWT token generation and verification
- Authentication middleware

### Flower Management

- Add a new flower
- Retrieve all flowers
- Retrieve a flower by ID
- Update a flower
- Delete a flower

## 🚀 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Log in |

### Flower Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/flowers` | Create a flower |
| GET | `/flowers` | Get all flowers |
| GET | `/flowers/:id` | Get a flower by ID |
| PUT | `/flowers/:id` | Update a flower |
| DELETE | `/flowers/:id` | Delete a flower |

## 🧪 API Testing

The API endpoints are tested using **Postman**.

For protected routes, include the JWT token in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## 👩‍💻 Author

**Name:** Rim Rjili  
**Project:** Flower Shop API  
**Theme:** Online Flower Shop

