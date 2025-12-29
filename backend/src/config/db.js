import pg from 'pg'
import { env } from './env.js'

const { Pool } = pg

if (!env.databaseUrl) {
  throw new Error('DATABASE_URL is not set')
}

export const pool = new Pool({
  connectionString: env.databaseUrl,
})

export async function testConnection() {
  const { rows } = await pool.query('SELECT NOW() as now')
  return rows[0]?.now
}
