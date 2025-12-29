import { Router } from 'express'
import { listProperties } from '../controllers/property.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = Router()

router.get('/', authenticate, listProperties)

export default router
