export function allowRoles(roles = []) {
  return (req, res, next) => {
    if (!req.user?.role || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied.' })
    }
    return next()
  }
}
