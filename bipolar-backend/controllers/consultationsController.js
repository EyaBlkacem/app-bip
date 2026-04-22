const { pool } = require('../config/db');

// GET /api/consultations
async function getAll(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT c.*,
         a.appointment_date, a.session_type,
         p.fullname AS patient_name,
         d.fullname AS doctor_name
       FROM consultations c
       JOIN appointments a ON a.id = c.appointment_id
       JOIN users p ON p.id = a.patient_id
       JOIN users d ON d.id = a.doctor_id
       ORDER BY c.consultation_date DESC`
    );
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// GET /api/consultations/:id
async function getOne(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM consultations WHERE id = ?', [req.params.id]
    );
    if (rows.length === 0)
      return res.status(404).json({ message: 'Consultation introuvable.' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// POST /api/consultations
async function create(req, res) {
  try {
    const { appointment_id, meeting_link, status, notes, consultation_date } = req.body;
    if (!appointment_id || !consultation_date)
      return res.status(400).json({ message: 'appointment_id et consultation_date sont obligatoires.' });

    const [result] = await pool.query(
      'INSERT INTO consultations (appointment_id, meeting_link, status, notes, consultation_date) VALUES (?,?,?,?,?)',
      [appointment_id, meeting_link || null, status || 'scheduled', notes || null, consultation_date]
    );
    return res.status(201).json({ message: 'Consultation créée.', id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// PUT /api/consultations/:id
async function update(req, res) {
  try {
    const { meeting_link, status, notes } = req.body;
    await pool.query(
      'UPDATE consultations SET meeting_link=?, status=?, notes=? WHERE id=?',
      [meeting_link, status, notes, req.params.id]
    );
    return res.json({ message: 'Consultation mise à jour.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

module.exports = { getAll, getOne, create, update };
