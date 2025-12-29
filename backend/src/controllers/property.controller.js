import { fetchProperties } from '../services/property.service.js'

export async function listProperties(req, res, next) {
  try {
    const properties = await fetchProperties()
    return res.json(properties)
  } catch (error) {
    return next(error)
  }
}
