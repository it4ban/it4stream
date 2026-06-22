import redis from '@fastify/redis'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import fp from 'fastify-plugin'

import { env } from '@/config/env'

const redisPlugin = async (app: FastifyInstance) => {
	await app.register(redis, {
		url: env.REDIS_URI
	})
}

export default fp(redisPlugin, {
	name: 'redis'
})
