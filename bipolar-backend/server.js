require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const { testConnection } = require('./config/db');

const app = express();

// ── Middleware ────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────────────────
app.use('/api/auth',          require('./routes/auth'));
app.use('/api/users',         require('./routes/users'));
app.use('/api/appointments',  require('./routes/appointments'));
app.use('/api/assessments',   require('./routes/assessments'));
app.use('/api/consultations', require('./routes/consultations'));
app.use('/api/messages',      require('./routes/messages'));
app.use('/api/reports',       require('./routes/reports'));
app.use('/api/mood-logs',     require('./routes/moodLogs'));

// ── Health check ─────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── 404 handler ───────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.path} introuvable.` });
});

// ── Global error handler ──────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Erreur interne du serveur.' });
});

// ── Start ─────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

async function start() {
  await testConnection();
  app.listen(PORT, () => {
    console.log(`🚀 Backend bipolar_app démarré sur http://localhost:${PORT}`);
    console.log(`📋 Endpoints disponibles :`);
    console.log(`   POST   /api/auth/register`);
    console.log(`   POST   /api/auth/login`);
    console.log(`   GET    /api/auth/me`);
    console.log(`   GET    /api/appointments`);
    console.log(`   GET    /api/assessments`);
    console.log(`   GET    /api/consultations`);
    console.log(`   GET    /api/messages`);
    console.log(`   GET    /api/reports`);
    console.log(`   GET    /api/mood-logs`);
    console.log(`   GET    /api/health`);
  });
}

start();
