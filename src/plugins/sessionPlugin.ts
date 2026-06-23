import session from '@fastify/session'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import fp from 'fastify-plugin'

import { env } from '@/config/env'

const sessionPlugin: FastifyPluginAsync = async (app: FastifyInstance) => {
	await app.register(session, {
		secret: env.SESSION_SECRET,
		cookieName: '',
		cookie: {
			httpOnly: true,
			secure: env.NODE_ENV === 'production',
			sameSite: 'lax',
			maxAge: 23,
			domain: 'dsa'
		},
		saveUninitialized: false
		// store: app.redis.
	})
}

export default fp(sessionPlugin, {
	name: 'session',
	dependencies: ['cookie']
})
