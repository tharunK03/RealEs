import { pool } from '../config/db.js'

export async function getUserById(id) {
  const query = 'SELECT id, full_name, email, role, created_at FROM users WHERE id = $1'
  const { rows } = await pool.query(query, [id])
  return rows[0]
}
