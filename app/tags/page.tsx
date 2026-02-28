'use client'

import { useEffect, useState } from 'react'
import type { Tag } from '@/types/article'

export default function TagsPage() {
  const [tags, setTags] = useState<Tag[]>([])
  const [newTagName, setNewTagName] = useState('')

  const loadTags = () => {
    fetch('/api/tags')
      .then((res) => res.json())
      .then((data) => setTags(data))
  }

  useEffect(() => {
    loadTags()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTagName.trim()) return
    await fetch('/api/tags', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newTagName.trim() }),
    })
    setNewTagName('')
    loadTags()
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this tag?')) return
    await fetch(`/api/tags/${id}`, { method: 'DELETE' })
    loadTags()
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-zinc-800 mb-6">Tags</h1>

      <form onSubmit={handleCreate} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTagName}
          onChange={(e) => setNewTagName(e.target.value)}
          placeholder="New tag name..."
          className="flex-1 border border-zinc-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Add
        </button>
      </form>

      {tags.length === 0 ? (
        <p className="text-sm text-zinc-400">No tags yet.</p>
      ) : (
        <ul className="space-y-2">
          {tags.map((tag) => (
            <li
              key={tag.id}
              className="flex items-center justify-between bg-white border border-zinc-200 rounded-md px-4 py-2"
            >
              <span className="text-sm font-medium text-zinc-700">{tag.name}</span>
              <button
                onClick={() => handleDelete(tag.id)}
                className="text-xs text-red-500 hover:text-red-700 transition-colors"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
