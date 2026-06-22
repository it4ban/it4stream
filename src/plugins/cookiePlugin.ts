import cookie from '@fastify/cookie'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import fp from 'fastify-plugin'

import { env } from '@/config/env'

const cookiePlugin: FastifyPluginAsync = async (app: FastifyInstance) => {
	await app.register(cookie, {
		secret: env.COOKIE_SECRET
	})
}

export default fp(cookiePlugin, {
	name: 'cookie'
})
