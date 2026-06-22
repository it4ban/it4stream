import { loadFilesSync } from '@graphql-tools/load-files'
import { mergeTypeDefs } from '@graphql-tools/merge'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import fp from 'fastify-plugin'
import { print } from 'graphql'
import mercurius from 'mercurius'

import { env } from '@/config/env'
import { isDev } from '@/shared/utils/is-dev.util'

const typesArray = loadFilesSync('src/**/*.gql')
const schema = print(mergeTypeDefs(typesArray))

const graphqlPlugin: FastifyPluginAsync = async (app: FastifyInstance) => {
	await app.register(mercurius, {
		graphiql: isDev,
		schema,
		prefix: env.GRAPHQL_PREFIX,
		context: (req, res) => ({ req, res })
	})
}

export default fp(graphqlPlugin, {
	name: 'graphql',
	dependencies: ['prisma']
})
