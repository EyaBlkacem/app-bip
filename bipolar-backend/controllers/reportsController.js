const { pool } = require('../config/db');

// GET /api/reports
async function getAll(req, res) {
  try {
    const { role, id } = req.user;
    let rows;

    if (role === 'patient') {
      [rows] = await pool.query(
        `SELECT r.*, d.fullname AS doctor_name
         FROM reports r JOIN users d ON d.id = r.doctor_id
         WHERE r.patient_id = ? ORDER BY r.created_at DESC`, [id]
      );
    } else if (role === 'doctor') {
      [rows] = await pool.query(
        `SELECT r.*, p.fullname AS patient_name
         FROM reports r JOIN users p ON p.id = r.patient_id
         WHERE r.doctor_id = ? ORDER BY r.created_at DESC`, [id]
      );
    } else {
      [rows] = await pool.query(
        `SELECT r.*, p.fullname AS patient_name, d.fullname AS doctor_name
         FROM reports r
         JOIN users p ON p.id = r.patient_id
         JOIN users d ON d.id = r.doctor_id
         ORDER BY r.created_at DESC`
      );
    }
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// GET /api/reports/:id
async function getOne(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM reports WHERE id = ?', [req.params.id]);
    if (rows.length === 0)
      return res.status(404).json({ message: 'Rapport introuvable.' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// POST /api/reports  (doctor or admin only)
async function create(req, res) {
  try {
    const { patient_id, title, content, report_type } = req.body;
    const doctor_id = req.user.id;

    if (!patient_id || !title || !content)
      return res.status(400).json({ message: 'patient_id, title et content sont obligatoires.' });

    const [result] = await pool.query(
      'INSERT INTO reports (patient_id, doctor_id, title, content, report_type) VALUES (?,?,?,?,?)',
      [patient_id, doctor_id, title, content, report_type || 'monthly']
    );
    return res.status(201).json({ message: 'Rapport créé.', id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// DELETE /api/reports/:id  (admin only)
async function remove(req, res) {
  try {
    await pool.query('DELETE FROM reports WHERE id = ?', [req.params.id]);
    return res.json({ message: 'Rapport supprimé.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

module.exports = { getAll, getOne, create, remove };
