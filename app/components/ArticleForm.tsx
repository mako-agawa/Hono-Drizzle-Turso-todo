'use client'

import { useState } from 'react'
import TagSelector from './TagSelector'

type Props = {
  defaultTitle?: string
  defaultContent?: string
  defaultUrl?: string
  defaultTagIds?: number[]
  onSubmit: (data: { title: string; content: string; url: string; tagIds: number[] }) => Promise<void>
  submitLabel: string
}

export default function ArticleForm({
  defaultTitle = '',
  defaultContent = '',
  defaultUrl = '',
  defaultTagIds = [],
  onSubmit,
  submitLabel,
}: Props) {
  const [title, setTitle] = useState(defaultTitle)
  const [content, setContent] = useState(defaultContent)
  const [url, setUrl] = useState(defaultUrl)
  const [tagIds, setTagIds] = useState<number[]>(defaultTagIds)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    await onSubmit({ title, content, url, tagIds })
    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-zinc-700 mb-1">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="url" className="block text-sm font-medium text-zinc-700 mb-1">
          URL
        </label>
        <input
          id="url"
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://..."
          className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-zinc-700 mb-1">
          Content (Markdown)
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 mb-1">Tags</label>
        <TagSelector selectedTagIds={tagIds} onChange={setTagIds} />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}
