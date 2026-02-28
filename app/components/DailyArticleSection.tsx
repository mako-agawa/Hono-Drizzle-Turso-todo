'use client'

import { useEffect, useState } from 'react'
import type { ArticleWithTags } from '@/types/article'
import ArticleCard from './ArticleCard'

type Props = {
  onToggleCompleted: (id: number) => void
  onToggleFavorited: (id: number) => void
}

export default function DailyArticleSection({ onToggleCompleted, onToggleFavorited }: Props) {
  const [articles, setArticles] = useState<ArticleWithTags[]>([])
  const [loading, setLoading] = useState(true)
  const [fetching, setFetching] = useState(false)

  const loadDailyArticles = () => {
    fetch('/api/ai/daily')
      .then((res) => res.json())
      .then((data) => {
        setArticles(data)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadDailyArticles()
  }, [])

  const handleFetchArticles = async () => {
    setFetching(true)
    try {
      await fetch('/api/ai/fetch-articles', { method: 'POST' })
      loadDailyArticles()
    } catch (error) {
      console.error('Failed to fetch AI articles:', error)
    }
    setFetching(false)
  }

  if (loading) return <p className="text-sm text-zinc-400">Loading daily articles...</p>

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-zinc-800">Today&apos;s AI Recommendations</h2>
        <button
          onClick={handleFetchArticles}
          disabled={fetching}
          className="bg-purple-600 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors"
        >
          {fetching ? 'Fetching...' : 'Fetch New Articles'}
        </button>
      </div>

      {articles.length === 0 ? (
        <p className="text-sm text-zinc-400">
          No AI articles today. Click &quot;Fetch New Articles&quot; to generate recommendations.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onToggleCompleted={onToggleCompleted}
              onToggleFavorited={onToggleFavorited}
            />
          ))}
        </div>
      )}
    </div>
  )
}
