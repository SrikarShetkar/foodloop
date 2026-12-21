const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection with better error handling
const mongodbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/foodloop';

mongoose.connect(mongodbUri, {
  serverSelectionTimeoutMS: 10000
})
  .then(() => {
    console.log('✅ MongoDB connected successfully');
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// MongoDB connection events
mongoose.connection.on('disconnected', () => {
  console.log('⚠️  MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB error:', err);
});

// Routes
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/farmers/auth', require('./routes/farmerAuth'));
app.use('/api/farmers', require('./routes/farmer'));
app.use('/api/buyers', require('./routes/buyer'));
app.use('/api/buyers/auth', require('./routes/buyerAuth'));
app.use('/api/notifications', require('./routes/notifications'));

require('./health')(app, mongoose.connection);

const http = require('http');
const { initSocket } = require('./utils/socket');

const server = http.createServer(app);
const io = initSocket(server);

// Make io available in req for routes if needed (though we use utils/socket)
app.set('io', io);

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api`);
});
