// backend/routes/auth.js

const express = require('express');
const router = express.Router();
// 'register' not only, 'login'  import
const { register, login } = require('../controllers/authController'); 

// Register Route
router.post('/register', register);

// Login Route 
// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', login); // '/login' request will sent 'login' function is run

module.exports = router;