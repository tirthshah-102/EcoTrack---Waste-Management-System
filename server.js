const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const session = require('express-session');
const bodyParser = require('body-parser');
const cors = require('cors');

dotenv.config();
const app = express();

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// --- Middleware ---
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session setup
app.use(session({
    secret: process.env.SESSION_SECRET || 'secret123',
    resave: false,
    saveUninitialized: true,
}));

// Serve frontend files
app.use(express.static(path.join(__dirname, 'public')));

// --- Routes ---
const authRoutes = require('./routes/auth');
const submitRoutes = require('./routes/submit');
const pickupRoutes = require('./routes/pickup');
const adminRoutes = require('./routes/admin');

app.use('/api/auth', authRoutes);
app.use('/api/submit', submitRoutes);
app.use('/api/pickup', pickupRoutes);
app.use('/api/admin', adminRoutes);

// --- Fallback route for frontend pages ---
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
