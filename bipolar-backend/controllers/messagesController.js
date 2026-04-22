const { pool } = require('../config/db');

// GET /api/messages  — conversation inbox for current user
async function getInbox(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT m.*,
         s.fullname AS sender_name,
         r.fullname AS receiver_name
       FROM messages m
       JOIN users s ON s.id = m.sender_id
       JOIN users r ON r.id = m.receiver_id
       WHERE m.sender_id = ? OR m.receiver_id = ?
       ORDER BY m.sent_at DESC`,
      [req.user.id, req.user.id]
    );
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// GET /api/messages/conversation/:userId — messages with a specific user
async function getConversation(req, res) {
  try {
    const me = req.user.id;
    const other = req.params.userId;
    const [rows] = await pool.query(
      `SELECT m.*, s.fullname AS sender_name
       FROM messages m
       JOIN users s ON s.id = m.sender_id
       WHERE (m.sender_id = ? AND m.receiver_id = ?)
          OR (m.sender_id = ? AND m.receiver_id = ?)
       ORDER BY m.sent_at ASC`,
      [me, other, other, me]
    );
    // Mark received messages as read
    await pool.query(
      'UPDATE messages SET is_read = 1 WHERE receiver_id = ? AND sender_id = ?',
      [me, other]
    );
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// POST /api/messages
async function send(req, res) {
  try {
    const { receiver_id, content } = req.body;
    if (!receiver_id || !content)
      return res.status(400).json({ message: 'receiver_id et content sont obligatoires.' });

    const [result] = await pool.query(
      'INSERT INTO messages (sender_id, receiver_id, content) VALUES (?, ?, ?)',
      [req.user.id, receiver_id, content]
    );
    return res.status(201).json({ message: 'Message envoyé.', id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

// GET /api/messages/unread-count
async function unreadCount(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT COUNT(*) AS count FROM messages WHERE receiver_id = ? AND is_read = 0',
      [req.user.id]
    );
    return res.json({ count: rows[0].count });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

module.exports = { getInbox, getConversation, send, unreadCount };
