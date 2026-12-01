const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(express.json());

const userRouter = require('./Routes/userRouter');
const flowerRouter = require('./Routes/flowerRouter');

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Flower Shop API 🌸'
    });
});

app.use('/users', userRouter);
app.use('/flowers', flowerRouter);

const startServer = async () => {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is missing');
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log('MongoDB connected successfully');

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server error:', error.message);
        process.exit(1);
    }
};

startServer();