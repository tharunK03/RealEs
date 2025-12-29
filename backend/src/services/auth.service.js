import { pool } from '../config/db.js'
import { hashPassword } from '../utils/password.js'

export async function findUserByEmail(email) {
  const query = 'SELECT id, full_name, email, password_hash, role FROM users WHERE email = $1'
  const { rows } = await pool.query(query, [email])
  return rows[0]
}

export async function createUser({ fullName, email, password }) {
  const passwordHash = hashPassword(password)
  const query =
    'INSERT INTO users (full_name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id'
  const { rows } = await pool.query(query, [fullName, email, passwordHash, 'USER'])
  return rows[0]
}
