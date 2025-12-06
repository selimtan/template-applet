import express from 'express'

import versionRouter from './versions'
import { checkTenant } from './TenantCheck'

const router = express.Router()


router.use('/version', checkTenant(), versionRouter)

export default router
