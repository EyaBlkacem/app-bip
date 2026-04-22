const { pool } = require('../config/db');

// GET /api/appointments  (patient sees own, doctor sees own, admin sees all)
async function getAll(req, res) {
  try {
    const { role, id } = req.user;
    let rows;

    if (role === 'patient') {
      [rows] = await pool.query(
        `SELECT a.*, 
          u.fullname AS doctor_name
         FROM appointments a
         JOIN users u ON u.id = a.doctor_id
         WHERE a.patient_id = ?
         ORDER BY a.appointment_date DESC`,
        [id]
      );
    } else if (role === 'doctor') {
      [rows] = await pool.query(
        `SELECT a.*, 
          u.fullname AS patient_name
         FROM appointments a
         JOIN users u ON u.id = a.patient_id
         WHERE a.doctor_id = ?
         ORDER BY a.appointment_date DESC`,
        [id]
      );
    } else {
      [rows] = await pool.query(
        `SELECT a.*,
          p.fullname AS patient_name,
          d.fullname AS doctor_name
         FROM appointments a
         JOIN users p ON p.id = a.patient_id
         JOIN users d ON d.id = a.doctor_id
         ORDER BY a.appointment_date DESC`
      );
    }

    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// GET /api/appointments/:id
async function getOne(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT a.*, p.fullname AS patient_name, d.fullname AS doctor_name
       FROM appointments a
       JOIN users p ON p.id = a.patient_id
       JOIN users d ON d.id = a.doctor_id
       WHERE a.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0)
      return res.status(404).json({ message: 'Rendez-vous introuvable.' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// POST /api/appointments
async function create(req, res) {
  try {
    const { patient_id, doctor_id, appointment_date, reason, session_type, status } = req.body;

    if (!patient_id || !doctor_id || !appointment_date)
      return res.status(400).json({ message: 'patient_id, doctor_id et appointment_date sont obligatoires.' });

    const [result] = await pool.query(
      'INSERT INTO appointments (patient_id, doctor_id, appointment_date, reason, session_type, status) VALUES (?,?,?,?,?,?)',
      [patient_id, doctor_id, appointment_date, reason || null, session_type || 'video', status || 'pending']
    );

    return res.status(201).json({ message: 'Rendez-vous créé.', id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// PUT /api/appointments/:id
async function update(req, res) {
  try {
    const { appointment_date, reason, session_type, status } = req.body;
    await pool.query(
      'UPDATE appointments SET appointment_date=?, reason=?, session_type=?, status=? WHERE id=?',
      [appointment_date, reason, session_type, status, req.params.id]
    );
    return res.json({ message: 'Rendez-vous mis à jour.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// DELETE /api/appointments/:id
async function remove(req, res) {
  try {
    await pool.query('DELETE FROM appointments WHERE id = ?', [req.params.id]);
    return res.json({ message: 'Rendez-vous supprimé.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

module.exports = { getAll, getOne, create, update, remove };
