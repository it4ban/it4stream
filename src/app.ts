import Fastify from 'fastify'
import type { FastifyInstance, FastifyServerOptions } from 'fastify'

import cookiePlugin from '@/plugins/cookiePlugin'
import corsPlugin from '@/plugins/cors'
import graphql from '@/plugins/graphql'
import prismaPlugin from '@/plugins/prisma'
import redisPlugin from '@/plugins/redis'
import sessionPlugin from '@/plugins/sessionPlugin'
import zodPlugin from '@/plugins/zod'

export type ServerOptions = Partial<FastifyServerOptions>

const buildApp = async (opts: ServerOptions): Promise<FastifyInstance> => {
	const app = Fastify(opts)

	// PLUGINS
	await registerPlugins(app)

	// MODULES
	await registerModules(app)

	return app
}

const registerPlugins = async (app: FastifyInstance) => {
	await app.register(prismaPlugin)
	await app.register(redisPlugin)
	await app.register(corsPlugin)
	await app.register(cookiePlugin)
	await app.register(sessionPlugin)
	await app.register(zodPlugin)
	await app.register(graphql)
}

const registerModules = async (app: FastifyInstance) => {}

export { buildApp }
