import { buildApp, type ServerOptions } from './app.js'
import { env } from './config/env.js'

const options: ServerOptions = {
	logger: true
}

const start = async () => {
	const app = await buildApp(options)

	try {
		await app.listen({
			port: env.BACKEND_PORT,
			host: env.BACKEND_HOST
		})
	} catch (err) {
		app.log.error(err)
		await app.close()
		process.exit(1)
	}
}

start()
