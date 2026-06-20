import dotenv from 'dotenv'

import { buildApp, type ServerOptions } from './app.js'

dotenv.config()

const options: ServerOptions = {
	logger: true
}

const start = async () => {
	const app = await buildApp(options)

	try {
		await app.listen({
			port: process.env.BACKEND_PORT
				? Number(process.env.BACKEND_PORT)
				: 8888
		})
	} catch (err) {
		app.log.error(err)
		process.exit(1)
	}
}

start()
