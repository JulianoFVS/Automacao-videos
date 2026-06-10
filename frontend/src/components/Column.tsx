import { PropsWithChildren } from 'react'
import { useDroppable } from '@dnd-kit/core'

type Props = PropsWithChildren<{
  id: string
  title: string
}>

export default function Column({ id, title, children }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div ref={setNodeRef} className={`rounded-lg border border-neutral-700 bg-neutral-900 p-3 ${isOver ? 'ring-2 ring-sky-500' : ''}`}>
      <div className="text-sm font-medium mb-3">{title}</div>
      <div className="space-y-3 min-h-[120px]">{children}</div>
    </div>
  )
}
