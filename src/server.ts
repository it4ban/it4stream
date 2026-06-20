import { buildApp, type ServerOptions } from './app.js'
import { env } from './config/env.js'

const options: ServerOptions = {
	logger: true
}

const start = async () => {
	const app = await buildApp(options)

	try {
		await app.listen({
			port: env.BACKEND_PORT
		})
	} catch (err) {
		app.log.error(err)
		app.prisma.$disconnect()
		process.exit(1)
	}
}

start()
