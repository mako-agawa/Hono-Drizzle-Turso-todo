'use client'

import Link from 'next/link'
import type { ArticleWithTags } from '@/types/article'
import TagBadge from './TagBadge'
import ToggleButton from './ToggleButton'

type Props = {
  article: ArticleWithTags
  onToggleCompleted: (id: number) => void
  onToggleFavorited: (id: number) => void
}

export default function ArticleCard({ article, onToggleCompleted, onToggleFavorited }: Props) {
  const summary = article.content
    ? article.content.slice(0, 120) + (article.content.length > 120 ? '...' : '')
    : ''

  return (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <Link href={`/articles/${article.id}`} className="flex-1">
          <h3 className="font-semibold text-zinc-800 hover:text-blue-600 transition-colors">
            {article.title}
          </h3>
        </Link>
        {article.isAiGenerated && (
          <span className="shrink-0 px-2 py-0.5 rounded-full text-xs bg-purple-100 text-purple-700 font-medium">
            AI
          </span>
        )}
      </div>

      {summary && (
        <p className="mt-2 text-sm text-zinc-500 line-clamp-2">{summary}</p>
      )}

      {article.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {article.tags.map((tag) => (
            <TagBadge key={tag.id} tag={tag} />
          ))}
        </div>
      )}

      <div className="mt-3 flex items-center gap-2">
        <ToggleButton
          active={article.isCompleted}
          onClick={() => onToggleCompleted(article.id)}
          activeLabel="Read"
          inactiveLabel="Unread"
          activeClass="bg-green-500 text-white"
          inactiveClass="bg-zinc-200 text-zinc-600"
        />
        <ToggleButton
          active={article.isFavorited}
          onClick={() => onToggleFavorited(article.id)}
          activeLabel="Favorited"
          inactiveLabel="Favorite"
          activeClass="bg-amber-500 text-white"
          inactiveClass="bg-zinc-200 text-zinc-600"
        />
      </div>
    </div>
  )
}
