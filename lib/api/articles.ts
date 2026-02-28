import { Hono } from 'hono'
import { db } from '@/db'
import { articles, articleTags, tags } from '@/db/schema'
import { eq, and, sql } from 'drizzle-orm'

const app = new Hono()

// GET /articles — list with optional filters
app.get('/', async (c) => {
  const tag = c.req.query('tag')
  const completed = c.req.query('completed')
  const favorited = c.req.query('favorited')
  const aiGenerated = c.req.query('aiGenerated')

  const conditions = []
  if (completed !== undefined) {
    conditions.push(eq(articles.isCompleted, completed === 'true'))
  }
  if (favorited !== undefined) {
    conditions.push(eq(articles.isFavorited, favorited === 'true'))
  }
  if (aiGenerated !== undefined) {
    conditions.push(eq(articles.isAiGenerated, aiGenerated === 'true'))
  }

  let result
  if (tag) {
    // Filter by tag name using subquery
    const taggedArticleIds = db
      .select({ articleId: articleTags.articleId })
      .from(articleTags)
      .innerJoin(tags, eq(articleTags.tagId, tags.id))
      .where(eq(tags.name, tag))

    const whereClause = conditions.length > 0
      ? and(...conditions, sql`${articles.id} IN (${taggedArticleIds})`)
      : sql`${articles.id} IN (${taggedArticleIds})`

    result = await db.select().from(articles).where(whereClause).orderBy(sql`${articles.createdAt} DESC`)
  } else {
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined
    result = await db.select().from(articles).where(whereClause).orderBy(sql`${articles.createdAt} DESC`)
  }

  // Attach tags to each article
  const articlesWithTags = await Promise.all(
    result.map(async (article) => {
      const articleTagRows = await db
        .select({ tag: tags })
        .from(articleTags)
        .innerJoin(tags, eq(articleTags.tagId, tags.id))
        .where(eq(articleTags.articleId, article.id))
      return { ...article, tags: articleTagRows.map((r) => r.tag) }
    })
  )

  return c.json(articlesWithTags)
})

// GET /articles/:id — detail with tags
app.get('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const article = await db.select().from(articles).where(eq(articles.id, id)).get()
  if (!article) return c.json({ error: 'Not found' }, 404)

  const articleTagRows = await db
    .select({ tag: tags })
    .from(articleTags)
    .innerJoin(tags, eq(articleTags.tagId, tags.id))
    .where(eq(articleTags.articleId, id))

  return c.json({ ...article, tags: articleTagRows.map((r) => r.tag) })
})

// POST /articles — create
app.post('/', async (c) => {
  const body = await c.req.json()
  const result = await db.insert(articles).values({
    userId: body.userId || 1,
    title: body.title,
    content: body.content || '',
    url: body.url || '',
    isAiGenerated: body.isAiGenerated || false,
  }).returning()

  const article = result[0]

  // Attach tags if provided
  if (body.tagIds && body.tagIds.length > 0) {
    await db.insert(articleTags).values(
      body.tagIds.map((tagId: number) => ({
        articleId: article.id,
        tagId,
      }))
    )
  }

  return c.json(article, 201)
})

// PUT /articles/:id — update
app.put('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json()

  const updateData: Record<string, unknown> = { updatedAt: sql`datetime('now')` }
  if (body.title !== undefined) updateData.title = body.title
  if (body.content !== undefined) updateData.content = body.content
  if (body.url !== undefined) updateData.url = body.url

  const result = await db.update(articles).set(updateData).where(eq(articles.id, id)).returning()
  if (result.length === 0) return c.json({ error: 'Not found' }, 404)

  // Update tags if provided
  if (body.tagIds !== undefined) {
    await db.delete(articleTags).where(eq(articleTags.articleId, id))
    if (body.tagIds.length > 0) {
      await db.insert(articleTags).values(
        body.tagIds.map((tagId: number) => ({
          articleId: id,
          tagId,
        }))
      )
    }
  }

  return c.json(result[0])
})

// DELETE /articles/:id
app.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const result = await db.delete(articles).where(eq(articles.id, id)).returning()
  if (result.length === 0) return c.json({ error: 'Not found' }, 404)
  return c.json({ message: 'Deleted' })
})

// PATCH /articles/:id/completed — toggle read status
app.patch('/:id/completed', async (c) => {
  const id = Number(c.req.param('id'))
  const article = await db.select().from(articles).where(eq(articles.id, id)).get()
  if (!article) return c.json({ error: 'Not found' }, 404)

  const result = await db
    .update(articles)
    .set({ isCompleted: !article.isCompleted, updatedAt: sql`datetime('now')` })
    .where(eq(articles.id, id))
    .returning()

  return c.json(result[0])
})

// PATCH /articles/:id/favorited — toggle favorite
app.patch('/:id/favorited', async (c) => {
  const id = Number(c.req.param('id'))
  const article = await db.select().from(articles).where(eq(articles.id, id)).get()
  if (!article) return c.json({ error: 'Not found' }, 404)

  const result = await db
    .update(articles)
    .set({ isFavorited: !article.isFavorited, updatedAt: sql`datetime('now')` })
    .where(eq(articles.id, id))
    .returning()

  return c.json(result[0])
})

export default app
