import { getUserById } from '../services/user.service.js'

export async function getProfile(req, res, next) {
  try {
    const user = await getUserById(req.user.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found.' })
    }
    return res.json(user)
  } catch (error) {
    return next(error)
  }
}
