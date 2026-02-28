import type { Tag } from '@/types/article'

type Props = {
  tag: Tag
  onRemove?: (tagId: number) => void
}

export default function TagBadge({ tag, onRemove }: Props) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
      {tag.name}
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(tag.id)}
          className="text-blue-600 hover:text-blue-900"
        >
          x
        </button>
      )}
    </span>
  )
}
