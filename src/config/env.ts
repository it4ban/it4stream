import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
	NODE_ENV: z.enum(['development', 'production']).default('development'),
	BACKEND_PORT: z.coerce.number().int().min(1).max(65535).default(4444),
	BACKEND_HOST: z.url().default('http://localhost'),
	ALLOWED_ORIGIN: z.url().default('http://localhost:3000'),
	GRAPHQL_PREFIX: z.string().min(1).startsWith('/'),
	COOKIE_SECRET: z.string().trim().min(32),
	SESSION_SECRET: z.string().trim().min(32),
	POSTGRES_URI: z
		.url()
		.refine(
			value =>
				value.startsWith('postgres://') ||
				value.startsWith('postgresql://'),
			'POSTGRES_URI must be a PostgreSQL connection string'
		),
	REDIS_URI: z
		.url()
		.refine(
			value => value.startsWith('redis://'),
			'REDIS_URI must be a REDIS connection string'
		)
})

export const env = envSchema.parse(process.env)
