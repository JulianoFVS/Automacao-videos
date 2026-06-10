export type ClipStatus = 'discovered' | 'approved' | 'scheduled'

export type Clip = {
  id: string
  title: string
  originalUrl: string
  viewCount: number
  thumbnailUrl: string
  status: ClipStatus
}
