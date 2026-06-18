import Fastify from 'fastify'
import type { FastifyInstance, FastifyServerOptions } from 'fastify'

export const buildApp = async (
	opts: FastifyServerOptions
): Promise<FastifyInstance> => {
	const app = Fastify(opts)

	return app
}
