'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { ArticleWithTags, Tag } from '@/types/article'
import ArticleCard from '@/app/components/ArticleCard'
import FilterBar from '@/app/components/FilterBar'

type FilterState = {
  completed?: string
  favorited?: string
  aiGenerated?: string
  tag?: string
}

export default function ArticlesPage() {
  const [articles, setArticles] = useState<ArticleWithTags[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  const [filters, setFilters] = useState<FilterState>({})
  const [loading, setLoading] = useState(true)

  const loadArticles = (currentFilters: FilterState) => {
    const params = new URLSearchParams()
    if (currentFilters.completed) params.set('completed', currentFilters.completed)
    if (currentFilters.favorited) params.set('favorited', currentFilters.favorited)
    if (currentFilters.aiGenerated) params.set('aiGenerated', currentFilters.aiGenerated)
    if (currentFilters.tag) params.set('tag', currentFilters.tag)

    const query = params.toString()
    fetch(`/api/articles${query ? `?${query}` : ''}`)
      .then((res) => res.json())
      .then((data) => {
        setArticles(data)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetch('/api/tags')
      .then((res) => res.json())
      .then((data) => setTags(data))
    loadArticles(filters)
  }, [])

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters)
    setLoading(true)
    loadArticles(newFilters)
  }

  const toggleCompleted = async (id: number) => {
    await fetch(`/api/articles/${id}/completed`, { method: 'PATCH' })
    loadArticles(filters)
  }

  const toggleFavorited = async (id: number) => {
    await fetch(`/api/articles/${id}/favorited`, { method: 'PATCH' })
    loadArticles(filters)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-800">Articles</h1>
        <Link
          href="/articles/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          New Article
        </Link>
      </div>

      <FilterBar filters={filters} onChange={handleFilterChange} tags={tags} />

      {loading ? (
        <p className="text-sm text-zinc-400">Loading...</p>
      ) : articles.length === 0 ? (
        <p className="text-sm text-zinc-400">No articles found.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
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
  )
}
