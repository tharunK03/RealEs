import { verifyToken } from '../utils/jwt.js'

export function authenticate(req, res, next) {
  const header = req.headers.authorization

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing auth token.' })
  }

  const token = header.replace('Bearer ', '')
  try {
    req.user = verifyToken(token)
    return next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token.' })
  }
}
