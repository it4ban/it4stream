import cors from '@fastify/cors'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'

import { env } from '@/config/env'

const corsPlugin: FastifyPluginAsync = async (app: FastifyInstance) => {
	await app.register(cors, {
		origin: env.ALLOWED_ORIGIN,
		credentials: true,
		exposedHeaders: ['set-cookie']
	})
}

export default corsPlugin
