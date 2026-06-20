import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/generated/client'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import fp from 'fastify-plugin'

import { env } from '@/config/env'

const prismaPlugin: FastifyPluginAsync = async (app: FastifyInstance) => {
	const adapter = new PrismaPg({ connectionString: env.POSTGRES_URI })
	const prisma = new PrismaClient({ adapter })

	app.decorate('prisma', prisma)

	app.addHook('onClose', async () => {
		await prisma.$disconnect()
	})
}

export default fp(prismaPlugin, {
	name: 'prisma'
})
