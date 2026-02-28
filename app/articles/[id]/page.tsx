'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import type { ArticleWithTags } from '@/types/article'
import TagBadge from '@/app/components/TagBadge'
import ToggleButton from '@/app/components/ToggleButton'

export default function ArticleDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [article, setArticle] = useState<ArticleWithTags | null>(null)

  const loadArticle = () => {
    fetch(`/api/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
  }

  useEffect(() => {
    loadArticle()
  }, [id])

  const handleDelete = async () => {
    if (!confirm('Delete this article?')) return
    await fetch(`/api/articles/${id}`, { method: 'DELETE' })
    router.push('/articles')
  }

  const toggleCompleted = async () => {
    await fetch(`/api/articles/${id}/completed`, { method: 'PATCH' })
    loadArticle()
  }

  const toggleFavorited = async () => {
    await fetch(`/api/articles/${id}/favorited`, { method: 'PATCH' })
    loadArticle()
  }

  if (!article) return <p className="text-sm text-zinc-400">Loading...</p>

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/articles" className="text-sm text-zinc-500 hover:text-zinc-700">
          Articles
        </Link>
        <span className="text-zinc-300">/</span>
        <span className="text-sm text-zinc-700">{article.title}</span>
      </div>

      <div className="bg-white rounded-lg border border-zinc-200 p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold text-zinc-800">{article.title}</h1>
          {article.isAiGenerated && (
            <span className="shrink-0 px-2 py-0.5 rounded-full text-xs bg-purple-100 text-purple-700 font-medium">
              AI
            </span>
          )}
        </div>

        {article.url && article.url !== '#' && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:underline mb-4 block"
          >
            {article.url}
          </a>
        )}

        <div className="flex items-center gap-2 mb-4">
          <ToggleButton
            active={article.isCompleted}
            onClick={toggleCompleted}
            activeLabel="Read"
            inactiveLabel="Unread"
          />
          <ToggleButton
            active={article.isFavorited}
            onClick={toggleFavorited}
            activeLabel="Favorited"
            inactiveLabel="Favorite"
            activeClass="bg-amber-500 text-white"
            inactiveClass="bg-zinc-200 text-zinc-600"
          />
        </div>

        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {article.tags.map((tag) => (
              <TagBadge key={tag.id} tag={tag} />
            ))}
          </div>
        )}

        {article.content && (
          <div className="prose prose-zinc prose-sm max-w-none mt-6 whitespace-pre-wrap">
            {article.content}
          </div>
        )}

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-zinc-200">
          <Link
            href={`/articles/${article.id}/edit`}
            className="bg-zinc-100 text-zinc-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-zinc-200 transition-colors"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="bg-red-50 text-red-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-red-100 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      <p className="text-xs text-zinc-400 mt-4">
        Created: {article.createdAt} | Updated: {article.updatedAt}
      </p>
    </div>
  )
}
