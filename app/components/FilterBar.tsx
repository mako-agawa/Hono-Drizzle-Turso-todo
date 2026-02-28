'use client'

type FilterState = {
  completed?: string
  favorited?: string
  aiGenerated?: string
  tag?: string
}

type Props = {
  filters: FilterState
  onChange: (filters: FilterState) => void
  tags: { id: number; name: string }[]
}

export default function FilterBar({ filters, onChange, tags }: Props) {
  const setFilter = (key: keyof FilterState, value: string | undefined) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <div className="flex flex-wrap items-center gap-3 p-3 bg-zinc-50 rounded-lg border border-zinc-200">
      <select
        value={filters.completed ?? ''}
        onChange={(e) => setFilter('completed', e.target.value || undefined)}
        className="text-sm border border-zinc-300 rounded-md px-2 py-1"
      >
        <option value="">All Status</option>
        <option value="true">Read</option>
        <option value="false">Unread</option>
      </select>

      <select
        value={filters.favorited ?? ''}
        onChange={(e) => setFilter('favorited', e.target.value || undefined)}
        className="text-sm border border-zinc-300 rounded-md px-2 py-1"
      >
        <option value="">All</option>
        <option value="true">Favorited</option>
      </select>

      <select
        value={filters.aiGenerated ?? ''}
        onChange={(e) => setFilter('aiGenerated', e.target.value || undefined)}
        className="text-sm border border-zinc-300 rounded-md px-2 py-1"
      >
        <option value="">All Sources</option>
        <option value="true">AI Generated</option>
        <option value="false">Manual</option>
      </select>

      <select
        value={filters.tag ?? ''}
        onChange={(e) => setFilter('tag', e.target.value || undefined)}
        className="text-sm border border-zinc-300 rounded-md px-2 py-1"
      >
        <option value="">All Tags</option>
        {tags.map((tag) => (
          <option key={tag.id} value={tag.name}>
            {tag.name}
          </option>
        ))}
      </select>
    </div>
  )
}
