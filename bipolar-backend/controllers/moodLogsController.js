const { pool } = require('../config/db');

// GET /api/mood-logs  — last 7 days for patient
async function getAll(req, res) {
  try {
    const patientId = req.query.patient_id || req.user.id;
    const [rows] = await pool.query(
      `SELECT * FROM mood_logs WHERE patient_id = ?
       ORDER BY logged_at DESC LIMIT 30`,
      [patientId]
    );
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// POST /api/mood-logs
async function create(req, res) {
  try {
    const { mood_score, sleep_hours, sleep_quality, notes } = req.body;
    if (mood_score === undefined)
      return res.status(400).json({ message: 'mood_score est obligatoire.' });

    const [result] = await pool.query(
      `INSERT INTO mood_logs (patient_id, mood_score, sleep_hours, sleep_quality, notes)
       VALUES (?,?,?,?,?)
       ON DUPLICATE KEY UPDATE
         mood_score=VALUES(mood_score),
         sleep_hours=VALUES(sleep_hours),
         sleep_quality=VALUES(sleep_quality),
         notes=VALUES(notes)`,
      [req.user.id, mood_score, sleep_hours || null, sleep_quality || null, notes || null]
    );
    return res.status(201).json({ message: 'Entrée enregistrée.', id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

module.exports = { getAll, create };
