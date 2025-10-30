const express = require('express');
const router = express.Router();
const { signup, login,usercount } = require('../controllers/adminController');
const User = require('../models/User'); // make sure this path is correct

// Admin login & signup
router.post('/signup', signup);
router.post('/login', login);

// 👇 Add this route to get total user count
router.get('/usercount', usercount);

module.exports = router;
