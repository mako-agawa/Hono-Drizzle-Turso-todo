import 'dotenv/config'
import { drizzle } from 'drizzle-orm/libsql'
import { createClient } from '@libsql/client'
import { users } from './schema'

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
})

const db = drizzle(client)

async function seed() {
  console.log('Seeding database...')

  await db.insert(users).values({
    id: 1,
    name: 'Default User',
    email: 'user@example.com',
    interests: JSON.stringify(['Technology', 'Programming', 'AI']),
  })

  console.log('Seed completed.')
}

seed().catch(console.error)
