// app/api/[[...route]]/route.ts
import { Context, Hono } from 'hono'
import { handle } from 'hono/vercel'
import { db } from '@/db'
import { todos } from '@/db/schema'
import { eq } from 'drizzle-orm'

const app = new Hono().basePath('/api')

// const todos = [
//   { id: 1, title: 'test1', description: 'テストしてます' },
//   { id: 2, title: 'test2', description: 'ご飯食べてます' },
//   { id: 3, title: 'test3', description: '寝てます' },
// ]


const findTodoIndex = (c: Context) => {
  return Number(c.req.param('id'))
}
app.get('/todos', async (c) => {
  const result = await db.select().from(todos)
  return c.json(result)
})

app.get('/todos/:id',  async(c) => {
  const id = findTodoIndex(c)
  const todo = await db.select().from(todos).where(eq(todos.id, id)).get()
  if(!todo) return c.json({error: 'Not found'},404)
  return c.json(todo)
})

app.post('/todos', async (c) => {
  const body = await c.req.json()
  const result = await db.insert(todos).values({
    title: body.title,
    description: body.description,
  }).returning()
  return c.json(result[0], 201)
})

app.put('/todos/:id', async (c) => {
  const id = findTodoIndex(c)
  const body = await c.req.json()
  const result = await db.update(todos)
    .set({ title: body.title, description: body.description })
    .where(eq(todos.id, id))
    .returning()
  if (result.length === 0) return c.json({ error: 'Not found' }, 404)
  return c.json(result[0])
})

app.delete('/todos/:id', async (c) => {
  const id = findTodoIndex(c)
  const result = await db.delete(todos)
    .where(eq(todos.id, id))
    .returning()
  if (result.length === 0) return c.json({ error: 'Not found' }, 404)
  return c.json({ message: 'Deleted' })
})

export const GET = handle(app)
export const POST = handle(app)
export const PUT = handle(app)
export const DELETE = handle(app)
