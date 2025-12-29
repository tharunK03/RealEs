import { pool } from '../config/db.js'

export async function fetchProperties() {
  const { rows } = await pool.query(
    'SELECT id, title, city, price, status, created_at FROM properties ORDER BY created_at DESC',
  )
  return rows
}
