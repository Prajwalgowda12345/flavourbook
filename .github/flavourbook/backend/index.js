const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const recipeRoutes = require('./routes/recipeRoutes');
const adminRoutes = require('./routes/adminRoutes');
require('dotenv').config();

const app = express();

// ✅ Enable CORS
app.use(cors({
  origin: 'http://localhost:5173', // allow Vite dev server
  credentials: true // optional, if you're using cookies
}));

// Connect DB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/', authRoutes);
app.use('/recipie', recipeRoutes);
app.use('/admin', adminRoutes);  // ✅ Admin routes like /admin/login, /admin/usercount

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
