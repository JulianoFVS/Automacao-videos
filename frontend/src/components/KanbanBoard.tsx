import { useMemo, useState } from 'react'
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import Column from './Column'
import Card from './Card'
import { Clip, ClipStatus } from '../types'
import { mockClips } from '../mock'

type BoardState = Record<ClipStatus, Clip[]>

function toBoard(clips: Clip[]): BoardState {
  return {
    discovered: clips.filter(c => c.status === 'discovered'),
    approved: clips.filter(c => c.status === 'approved'),
    scheduled: clips.filter(c => c.status === 'scheduled'),
  }
}

export default function KanbanBoard() {
  const sensors = useSensors(useSensor(PointerSensor))
  const initial = useMemo(() => toBoard(mockClips), [])
  const [board, setBoard] = useState<BoardState>(initial)

  function moveTo(status: ClipStatus, clip: Clip) {
    setBoard(prev => {
      const all = [...prev.discovered, ...prev.approved, ...prev.scheduled]
      const nextClip: Clip = { ...clip, status }
      const next = toBoard(all.filter(c => c.id !== clip.id).concat(nextClip))
      return next
    })
  }

  function onDragEnd(e: DragEndEvent) {
    const clip = e.active.data.current?.clip as Clip | undefined
    const overId = e.over?.id as ClipStatus | undefined
    if (!clip || !overId) return
    if (overId === clip.status) return
    moveTo(overId, clip)
  }

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Column id="discovered" title="Descobertos (Garimpo)">
          {board.discovered.map(c => <Card key={c.id} clip={c} />)}
        </Column>
        <Column id="approved" title="Aprovados (Lavanderia)">
          {board.approved.map(c => <Card key={c.id} clip={c} />)}
        </Column>
        <Column id="scheduled" title="Agendados">
          {board.scheduled.map(c => <Card key={c.id} clip={c} />)}
        </Column>
      </div>
    </DndContext>
  )
}
