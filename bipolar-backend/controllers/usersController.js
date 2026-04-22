const { pool } = require('../config/db');
const bcrypt = require('bcryptjs');

// GET /api/users  (admin only)
async function getAll(req, res) {
  try {
    const { role } = req.query;
    let query = 'SELECT id, fullname, email, role, phone, birthdate, gender, created_at FROM users';
    const params = [];
    if (role) { query += ' WHERE role = ?'; params.push(role); }
    query += ' ORDER BY created_at DESC';
    const [rows] = await pool.query(query, params);
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// GET /api/users/:id
async function getOne(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT id, fullname, email, role, phone, birthdate, gender, created_at FROM users WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0)
      return res.status(404).json({ message: 'Utilisateur introuvable.' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// PUT /api/users/:id  (own profile or admin)
async function update(req, res) {
  try {
    const { fullname, phone, birthdate, gender, password } = req.body;

    // Only allow users to update their own profile unless admin
    if (req.user.role !== 'admin' && req.user.id !== parseInt(req.params.id))
      return res.status(403).json({ message: 'Accès refusé.' });

    let query = 'UPDATE users SET fullname=?, phone=?, birthdate=?, gender=?';
    const params = [fullname, phone, birthdate, gender];

    if (password) {
      const hash = await bcrypt.hash(password, 10);
      query += ', password=?';
      params.push(hash);
    }

    query += ' WHERE id=?';
    params.push(req.params.id);

    await pool.query(query, params);
    return res.json({ message: 'Profil mis à jour.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// DELETE /api/users/:id (admin only)
async function remove(req, res) {
  try {
    await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    return res.json({ message: 'Utilisateur supprimé.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

module.exports = { getAll, getOne, update, remove };
