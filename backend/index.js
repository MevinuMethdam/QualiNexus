// index.js

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Import auth routes
const authRoutes = require('./routes/auth'); 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(express.json()); 

// Database Connection
mongoose.connect(process.env.MONGO_URI, {})
.then(() => {
    console.log('Successfully connected to MongoDB Atlas!');
    app.listen(PORT, () => {
        console.log(`QualiNexus server is running on port ${PORT}`);
    });
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err.message);
});

// Use Routes
app.use('/api/auth', authRoutes); 

app.get('/', (req, res) => {
    res.send('Welcome to QualiNexus API! We are connected to the database.');
});