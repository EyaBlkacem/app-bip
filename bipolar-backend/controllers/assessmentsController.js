const { pool } = require('../config/db');

// GET /api/assessments
async function getAll(req, res) {
  try {
    const { role, id } = req.user;
    let rows;

    if (role === 'patient') {
      [rows] = await pool.query(
        'SELECT * FROM assessments WHERE patient_id = ? ORDER BY submitted_at DESC', [id]
      );
    } else {
      [rows] = await pool.query(
        `SELECT a.*, u.fullname AS patient_name
         FROM assessments a JOIN users u ON u.id = a.patient_id
         ORDER BY a.submitted_at DESC`
      );
    }
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// GET /api/assessments/:id
async function getOne(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM assessments WHERE id = ?', [req.params.id]);
    if (rows.length === 0)
      return res.status(404).json({ message: 'Évaluation introuvable.' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// POST /api/assessments
async function create(req, res) {
  try {
    const { patient_id, questionnaire, score, risk_level, answers } = req.body;

    if (!patient_id || !questionnaire || score === undefined)
      return res.status(400).json({ message: 'patient_id, questionnaire et score sont obligatoires.' });

    const [result] = await pool.query(
      'INSERT INTO assessments (patient_id, questionnaire, score, risk_level, answers) VALUES (?,?,?,?,?)',
      [patient_id, questionnaire, score, risk_level || 'low', answers ? JSON.stringify(answers) : null]
    );

    return res.status(201).json({ message: 'Évaluation enregistrée.', id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// DELETE /api/assessments/:id
async function remove(req, res) {
  try {
    await pool.query('DELETE FROM assessments WHERE id = ?', [req.params.id]);
    return res.json({ message: 'Évaluation supprimée.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

module.exports = { getAll, getOne, create, remove };
