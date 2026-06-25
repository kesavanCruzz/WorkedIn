require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const workerRoutes = require('./routes/worker');
const hrRoutes = require('./routes/hr');
const publicRoutes = require('./routes/public');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/worker', workerRoutes);
app.use('/api/hr', hrRoutes);
app.use('/api/public', publicRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('WORKED IN API is running');
});

// Database Connection & Server Startup
const seedDB = require('./seed');
const Worker = require('./models/Worker');

async function startServer() {
  let mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/workverify';

  try {
    // Attempt connection to the configured database
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2500 });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn('Local MongoDB connection failed. Starting in-memory MongoDB server as fallback...', err.message);
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
      await mongoose.connect(mongoUri);
      console.log('Connected to In-Memory MongoDB:', mongoUri);
    } catch (fallbackErr) {
      console.error('Failed to start in-memory MongoDB fallback:', fallbackErr);
      process.exit(1);
    }
  }

  // Auto-seed if database is empty
  try {
    const workerCount = await Worker.countDocuments();
    if (workerCount === 0) {
      console.log('Database is empty. Automatically seeding initial mock data...');
      await seedDB(false); // seed without closing the active connection
    }
  } catch (seedErr) {
    console.error('Auto-seeding check failed:', seedErr);
  }

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
