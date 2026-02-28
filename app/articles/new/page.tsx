'use client'

import { useRouter } from 'next/navigation'
import ArticleForm from '@/app/components/ArticleForm'

export default function NewArticlePage() {
  const router = useRouter()

  const handleCreate = async (data: { title: string; content: string; url: string; tagIds: number[] }) => {
    await fetch('/api/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    router.push('/articles')
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-zinc-800 mb-6">New Article</h1>
      <ArticleForm onSubmit={handleCreate} submitLabel="Create" />
    </div>
  )
}
