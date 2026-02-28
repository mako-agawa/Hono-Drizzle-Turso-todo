'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import type { ArticleWithTags } from '@/types/article'
import ArticleForm from '@/app/components/ArticleForm'

export default function EditArticlePage() {
  const { id } = useParams()
  const router = useRouter()
  const [article, setArticle] = useState<ArticleWithTags | null>(null)

  useEffect(() => {
    fetch(`/api/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
  }, [id])

  const handleUpdate = async (data: { title: string; content: string; url: string; tagIds: number[] }) => {
    await fetch(`/api/articles/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    router.push(`/articles/${id}`)
  }

  if (!article) return <p className="text-sm text-zinc-400">Loading...</p>

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-zinc-800 mb-6">Edit Article</h1>
      <ArticleForm
        defaultTitle={article.title}
        defaultContent={article.content}
        defaultUrl={article.url}
        defaultTagIds={article.tags.map((t) => t.id)}
        onSubmit={handleUpdate}
        submitLabel="Update"
      />
    </div>
  )
}
