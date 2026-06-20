import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
	NODE_ENV: z.enum(['development', 'production']).default('development'),
	BACKEND_PORT: z.coerce.number().default(4444),
	POSTGRES_URI: z.url()
})

export const env = envSchema.parse(process.env)
