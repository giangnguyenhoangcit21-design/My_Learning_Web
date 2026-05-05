require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/FrontEnd', express.static(path.join(__dirname, '../FrontEnd')));

// Database Connection
require('./config/db');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const shopRoutes = require('./routes/shopRoutes');
const levelRoutes = require('./routes/levelRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/shop', shopRoutes);
app.use('/api/levels', levelRoutes);
app.use('/api/admin', adminRoutes);

// Move global routes to appropriate routers or keep here if not mapped
const userController = require('./controllers/userController');
const levelController = require('./controllers/levelController');

app.get('/api/leaderboard', userController.getLeaderboard);
app.get('/api/placement-test', userController.getPlacementTest);
app.get('/api/lessons/:levelId', levelController.getLevelLessons);

app.listen(PORT, () => {
    console.log(`Backend Server running on port ${PORT}`);
    console.log(`Open Login Page: http://localhost:${PORT}/FrontEnd/Login/Login.html`);
});