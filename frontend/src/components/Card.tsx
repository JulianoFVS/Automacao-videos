import { CSSProperties } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { Clip } from '../types'

type Props = {
  clip: Clip
}

export default function Card({ clip }: Props) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: clip.id, data: { clip } })

  const style: CSSProperties = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.6 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes} className="rounded-lg overflow-hidden bg-neutral-800 border border-neutral-700 shadow-sm">
      <img src={clip.thumbnailUrl} alt={clip.title} className="w-full h-36 object-cover" />
      <div className="p-3 space-y-1">
        <div className="text-sm font-medium">{clip.title}</div>
        <div className="text-xs text-neutral-400">{clip.viewCount.toLocaleString()} views</div>
        <a href={clip.originalUrl} target="_blank" className="text-xs text-sky-400 hover:underline">Link original</a>
      </div>
    </div>
  )
}
