import { Hono } from 'hono'
import { db } from '@/db'
import { articles, tags, articleTags, users } from '@/db/schema'
import { eq, and, sql } from 'drizzle-orm'

const app = new Hono()

// POST /ai/fetch-articles — trigger AI article generation
app.post('/fetch-articles', async (c) => {
  // Verify cron secret if provided
  const authHeader = c.req.header('Authorization')
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  try {
    const { default: Anthropic } = await import('@anthropic-ai/sdk')
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

    // Get user interests
    const user = await db.select().from(users).where(eq(users.id, 1)).get()
    const interests: string[] = user?.interests ? JSON.parse(user.interests) : ['Technology', 'Programming']

    const prompt = `You are a knowledgeable article curator. Based on the user's interests: ${interests.join(', ')}, recommend exactly 10 articles.

For each article, generate:
- A compelling title
- A brief content summary (2-3 paragraphs in Markdown format)
- A relevant URL (use "#" as placeholder)
- 1-3 relevant tags

Respond ONLY with valid JSON in this exact format:
{
  "articles": [
    {
      "title": "Article Title",
      "content": "Markdown content summary...",
      "url": "#",
      "tags": ["tag1", "tag2"]
    }
  ]
}`

    const message = await client.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    })

    const responseText = message.content[0].type === 'text' ? message.content[0].text : ''
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return c.json({ error: 'Failed to parse AI response' }, 500)
    }

    const data = JSON.parse(jsonMatch[0])
    const createdArticles = []

    for (const item of data.articles) {
      // Insert article
      const [article] = await db.insert(articles).values({
        userId: 1,
        title: item.title,
        content: item.content,
        url: item.url || '#',
        isAiGenerated: true,
      }).returning()

      // Ensure tags exist and link them
      for (const tagName of item.tags) {
        let tag = await db.select().from(tags).where(eq(tags.name, tagName)).get()
        if (!tag) {
          const [newTag] = await db.insert(tags).values({ name: tagName }).returning()
          tag = newTag
        }
        await db.insert(articleTags).values({
          articleId: article.id,
          tagId: tag.id,
        })
      }

      createdArticles.push(article)
    }

    return c.json({ message: `Created ${createdArticles.length} articles`, articles: createdArticles })
  } catch (error) {
    console.error('AI fetch error:', error)
    return c.json({ error: 'Failed to fetch AI articles' }, 500)
  }
})

// GET /ai/daily — get today's AI-generated articles
app.get('/daily', async (c) => {
  const today = new Date().toISOString().split('T')[0]

  const result = await db
    .select()
    .from(articles)
    .where(
      and(
        eq(articles.isAiGenerated, true),
        sql`date(${articles.createdAt}) = ${today}`
      )
    )
    .orderBy(sql`${articles.createdAt} DESC`)

  // Attach tags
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

export default app
