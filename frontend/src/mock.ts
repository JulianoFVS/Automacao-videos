import { Clip } from './types'

export const mockClips: Clip[] = [
  {
    id: '1',
    title: 'Jogada Incrível no FPS XYZ',
    originalUrl: 'https://twitch.tv/videos/1',
    viewCount: 120345,
    thumbnailUrl: 'https://picsum.photos/seed/1/320/180',
    status: 'discovered',
  },
  {
    id: '2',
    title: 'Momento Engraçado do Streamer ABC',
    originalUrl: 'https://youtube.com/watch?v=abc',
    viewCount: 80321,
    thumbnailUrl: 'https://picsum.photos/seed/2/320/180',
    status: 'discovered',
  },
  {
    id: '3',
    title: 'Clutch 1x4 absurdo',
    originalUrl: 'https://twitch.tv/videos/3',
    viewCount: 45210,
    thumbnailUrl: 'https://picsum.photos/seed/3/320/180',
    status: 'approved',
  },
  {
    id: '4',
    title: 'Compilado de Melhores Momentos',
    originalUrl: 'https://youtube.com/watch?v=def',
    viewCount: 130020,
    thumbnailUrl: 'https://picsum.photos/seed/4/320/180',
    status: 'scheduled',
  },
]
