import { Hono } from 'hono'
import { db } from '@/db'
import { users } from '@/db/schema'
import { eq, sql } from 'drizzle-orm'

const app = new Hono()

// GET /users/me — get default user
app.get('/me', async (c) => {
  const user = await db.select().from(users).where(eq(users.id, 1)).get()
  if (!user) return c.json({ error: 'User not found' }, 404)
  return c.json(user)
})

// PUT /users/me — update default user
app.put('/me', async (c) => {
  const body = await c.req.json()

  const updateData: Record<string, unknown> = { updatedAt: sql`datetime('now')` }
  if (body.name !== undefined) updateData.name = body.name
  if (body.email !== undefined) updateData.email = body.email
  if (body.interests !== undefined) {
    updateData.interests = typeof body.interests === 'string'
      ? body.interests
      : JSON.stringify(body.interests)
  }

  const result = await db.update(users).set(updateData).where(eq(users.id, 1)).returning()
  if (result.length === 0) return c.json({ error: 'User not found' }, 404)
  return c.json(result[0])
})

export default app
