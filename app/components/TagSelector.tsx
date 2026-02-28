'use client'

import { useEffect, useState } from 'react'
import type { Tag } from '@/types/article'

type Props = {
  selectedTagIds: number[]
  onChange: (tagIds: number[]) => void
}

export default function TagSelector({ selectedTagIds, onChange }: Props) {
  const [tags, setTags] = useState<Tag[]>([])

  useEffect(() => {
    fetch('/api/tags')
      .then((res) => res.json())
      .then((data) => setTags(data))
  }, [])

  const toggle = (id: number) => {
    if (selectedTagIds.includes(id)) {
      onChange(selectedTagIds.filter((t) => t !== id))
    } else {
      onChange([...selectedTagIds, id])
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <button
          key={tag.id}
          type="button"
          onClick={() => toggle(tag.id)}
          className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
            selectedTagIds.includes(tag.id)
              ? 'bg-blue-500 text-white border-blue-500'
              : 'bg-white text-zinc-600 border-zinc-300 hover:border-blue-400'
          }`}
        >
          {tag.name}
        </button>
      ))}
      {tags.length === 0 && (
        <p className="text-sm text-zinc-400">No tags available. Create tags first.</p>
      )}
    </div>
  )
}
