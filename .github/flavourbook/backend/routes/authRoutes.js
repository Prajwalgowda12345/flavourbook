const express = require('express');
const router = express.Router();
const { signup, login, verifyToken, getAllUsers } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.get('/verifytoken/:token', verifyToken);
router.get('/users', getAllUsers); // New route to fetch all users

module.exports = router;
