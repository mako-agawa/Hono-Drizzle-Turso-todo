'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { ArticleWithTags } from '@/types/article'
import ArticleCard from '@/app/components/ArticleCard'
import DailyArticleSection from '@/app/components/DailyArticleSection'

export default function Dashboard() {
  const [recentArticles, setRecentArticles] = useState<ArticleWithTags[]>([])

  const loadRecent = () => {
    fetch('/api/articles')
      .then((res) => res.json())
      .then((data) => setRecentArticles(data.slice(0, 6)))
  }

  useEffect(() => {
    loadRecent()
  }, [])

  const toggleCompleted = async (id: number) => {
    await fetch(`/api/articles/${id}/completed`, { method: 'PATCH' })
    loadRecent()
  }

  const toggleFavorited = async (id: number) => {
    await fetch(`/api/articles/${id}/favorited`, { method: 'PATCH' })
    loadRecent()
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-800">Dashboard</h1>
        <Link
          href="/articles/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          New Article
        </Link>
      </div>

      <DailyArticleSection
        onToggleCompleted={toggleCompleted}
        onToggleFavorited={toggleFavorited}
      />

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-zinc-800">Recent Articles</h2>
          <Link href="/articles" className="text-sm text-blue-600 hover:underline">
            View all
          </Link>
        </div>
        {recentArticles.length === 0 ? (
          <p className="text-sm text-zinc-400">No articles yet.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recentArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onToggleCompleted={toggleCompleted}
                onToggleFavorited={toggleFavorited}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
