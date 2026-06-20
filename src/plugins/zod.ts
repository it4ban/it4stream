import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import {
	serializerCompiler,
	validatorCompiler
} from 'fastify-type-provider-zod'

const zodPlugin: FastifyPluginAsync = async (app: FastifyInstance) => {
	app.setValidatorCompiler(validatorCompiler)
	app.setSerializerCompiler(serializerCompiler)
}

export default zodPlugin
