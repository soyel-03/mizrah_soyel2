require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { ensureDb } = require('./storage/store');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve couple photos & audio directly from frontend/public
const photosDir = path.join(__dirname, '..', 'frontend', 'public', 'photos');
const audioDir = path.join(__dirname, '..', 'frontend', 'public', 'audio');
app.use('/photos', express.static(photosDir));
app.use('/audio', express.static(audioDir));

// API routes
app.use('/api', apiRoutes);

app.get('/', (_req, res) => {
  res.json({
    service: 'Soyel ❤️ Tamima Express Backend',
    status: 'running',
    frontendUrl: 'http://localhost:5173',
    endpoints: ['/api/health', '/api/memories', '/api/notes', '/api/songs', '/api/progress'],
  });
});

ensureDb();

app.listen(PORT, () => {
  console.log(`[Backend] Soyel ❤️ Tamima Express API running at http://localhost:${PORT}`);
});
