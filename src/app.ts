import Fastify from 'fastify'
import type { FastifyInstance, FastifyServerOptions } from 'fastify'

import prismaPlugin from '@/plugins/prisma'
import zodPlugin from '@/plugins/zod'

export type ServerOptions = Partial<FastifyServerOptions>

const buildApp = async (opts: ServerOptions): Promise<FastifyInstance> => {
	const app = Fastify(opts)

	await app.register(prismaPlugin)
	await app.register(zodPlugin)

	return app
}

export { buildApp }
