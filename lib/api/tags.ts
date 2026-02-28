import { Hono } from 'hono'
import { db } from '@/db'
import { tags, articleTags } from '@/db/schema'
import { eq } from 'drizzle-orm'

const app = new Hono()

// GET /tags
app.get('/', async (c) => {
  const result = await db.select().from(tags).orderBy(tags.name)
  return c.json(result)
})

// POST /tags
app.post('/', async (c) => {
  const body = await c.req.json()
  const result = await db.insert(tags).values({ name: body.name }).returning()
  return c.json(result[0], 201)
})

// DELETE /tags/:id
app.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  await db.delete(articleTags).where(eq(articleTags.tagId, id))
  const result = await db.delete(tags).where(eq(tags.id, id)).returning()
  if (result.length === 0) return c.json({ error: 'Not found' }, 404)
  return c.json({ message: 'Deleted' })
})

export default app
