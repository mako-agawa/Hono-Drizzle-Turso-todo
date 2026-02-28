import { Hono } from 'hono'
import { handle } from 'hono/vercel'
import articlesRoute from '@/lib/api/articles'
import tagsRoute from '@/lib/api/tags'
import usersRoute from '@/lib/api/users'
import aiRoute from '@/lib/api/ai'

const app = new Hono().basePath('/api')

app.route('/articles', articlesRoute)
app.route('/tags', tagsRoute)
app.route('/users', usersRoute)
app.route('/ai', aiRoute)

export const GET = handle(app)
export const POST = handle(app)
export const PUT = handle(app)
export const DELETE = handle(app)
export const PATCH = handle(app)
