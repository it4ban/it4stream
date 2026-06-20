import type { PrismaClient } from '@prisma/generated/client'

declare module 'fastify' {
	interface FastifyInstance {
		prisma: PrismaClient
	}
}

export {}
