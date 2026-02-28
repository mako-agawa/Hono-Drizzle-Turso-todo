import 'dotenv/config'
import { createClient } from '@libsql/client'

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
})

async function migrate() {
  console.log('Running migration...')

  // Drop old tables
  await client.execute('DROP TABLE IF EXISTS todos')
  await client.execute('DROP TABLE IF EXISTS article_tags')
  await client.execute('DROP TABLE IF EXISTS articles')
  await client.execute('DROP TABLE IF EXISTS tags')
  await client.execute('DROP TABLE IF EXISTS users')

  // Create users table
  await client.execute(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      interests TEXT DEFAULT '[]',
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    )
  `)

  // Create articles table
  await client.execute(`
    CREATE TABLE articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      title TEXT NOT NULL,
      content TEXT DEFAULT '',
      url TEXT DEFAULT '',
      is_completed INTEGER DEFAULT 0,
      is_favorited INTEGER DEFAULT 0,
      is_ai_generated INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    )
  `)

  // Create tags table
  await client.execute(`
    CREATE TABLE tags (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `)

  // Create article_tags table
  await client.execute(`
    CREATE TABLE article_tags (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      article_id INTEGER NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
      tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE
    )
  `)

  console.log('Migration completed.')
}

migrate().catch(console.error)
