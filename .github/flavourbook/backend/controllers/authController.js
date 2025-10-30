const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Helper function to remove sensitive fields
const sanitizeUser = (user) => {
  const userData = user.toObject();
  delete userData.password;
  return userData;
};

exports.signup = async (req, res) => {
  const { email, name, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const token = jwt.sign({ email }, process.env.JWT_SECRET);

    user = new User({ email, name, password: hashedPassword, token });
    await user.save();

    const sanitizedUser = sanitizeUser(user);

    res.status(201).json({
      message: 'User created',
      token,
      user: sanitizedUser
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ email }, process.env.JWT_SECRET);
    user.token = token;
    await user.save();

    const sanitizedUser = sanitizeUser(user);

    res.json({
      message: 'Login successful',
      token,
      user: sanitizedUser
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.verifyToken = async (req, res) => {
  const { token } = req.params;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await User.findOne({ email: decoded.email });
    if (!user) return res.status(404).json({ valid: false, message: 'User not found' });

    const sanitizedUser = sanitizeUser(user);

    res.json({
      valid: true,
      decoded,
      user: sanitizedUser
    });
  } catch (err) {
    res.status(401).json({ valid: false, error: 'Invalid token' });
  }
};

// ✅ New: Get all users with _id, name, and email
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, '_id name email');
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
