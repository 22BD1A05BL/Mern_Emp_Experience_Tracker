const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve uploaded photos

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/employeeTracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch((err) => console.error('❌ MongoDB connection failed:', err));

// API Routes
app.use('/api/employees', employeeRoutes);

// Optional: Welcome route
app.get('/', (req, res) => {
  res.send('✅ Welcome to the Employee Experience Tracker Backend');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
