import { createUser, findUserByEmail } from '../services/auth.service.js'
import { comparePassword } from '../utils/password.js'
import { signToken } from '../utils/jwt.js'

export async function register(req, res, next) {
  try {
    const { fullName, email, password } = req.body

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: 'Full name, email, and password are required.' })
    }

    const existing = await findUserByEmail(email)
    if (existing) {
      return res.status(409).json({ message: 'Email already registered.' })
    }

    await createUser({ fullName, email, password })
    return res.status(201).json({ message: 'User created.' })
  } catch (error) {
    return next(error)
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const user = await findUserByEmail(email)
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    const isValid = comparePassword(password, user.password_hash)
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    const token = signToken({ id: user.id, role: user.role })
    return res.json({ token, role: user.role })
  } catch (error) {
    return next(error)
  }
}
