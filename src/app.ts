import Fastify from 'fastify'
import type { FastifyInstance, FastifyServerOptions } from 'fastify'

export type ServerOptions = Partial<FastifyServerOptions>

const buildApp = async (opts: ServerOptions): Promise<FastifyInstance> => {
	const app = Fastify(opts)

	return app
}

export { buildApp }
