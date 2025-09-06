require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');

// Route files
const studentRoutes = require('./routes/studentRoutes');
const courseRoutes = require('./routes/courseRoutes'); // ✅ new import

const app = express();
app.use(express.json());
app.use(cors());

// Health check
app.get('/api/health', (req, res) => {
  const dbStatus = db && db.threadId ? 'connected' : 'initialized';
  res.json({ status: 'ok', db: dbStatus, time: new Date().toISOString() });
});

// Mount routes
app.use('/api', studentRoutes);
app.use('/api', courseRoutes); // ✅ mount course routes

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
