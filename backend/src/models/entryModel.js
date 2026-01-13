import pool from '../config/db.js';

export const getAllEntriesByUserId = async (userId) => {
  const result = await pool.query(
    'SELECT * FROM entries WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  return result.rows;
};

export const getEntryById = async (id, userId) => {
  const result = await pool.query(
    'SELECT * FROM entries WHERE id = $1 AND user_id = $2',
    [id, userId]
  );
  return result.rows[0];
};

export const createEntry = async (userId, title, content) => {
  const result = await pool.query(
    'INSERT INTO entries (user_id, title, content) VALUES ($1, $2, $3) RETURNING *',
    [userId, title, content]
  );
  return result.rows[0];
};

export const updateEntry = async (id, userId, title, content) => {
  const result = await pool.query(
    'UPDATE entries SET title = $1, content = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 AND user_id = $4 RETURNING *',
    [title, content, id, userId]
  );
  return result.rows[0];
};

export const deleteEntry = async (id, userId) => {
  const result = await pool.query(
    'DELETE FROM entries WHERE id = $1 AND user_id = $2 RETURNING *',
    [id, userId]
  );
  return result.rows[0];
};
