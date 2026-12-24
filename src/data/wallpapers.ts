import doro from '../assets/images/【哲风壁纸】Doro-Q版.jpg'
import vocaloid from '../assets/images/【哲风壁纸】VOCALOID-二次元.jpg'
import jk from '../assets/images/【哲风壁纸】jk制服-wink.jpg'
import animeGirl from '../assets/images/【哲风壁纸】二次元-动漫女生.jpg'
import pinkGirl from '../assets/images/【哲风壁纸】亮粉色背景-动漫少女.jpg'
import summer from '../assets/images/【哲风壁纸】低角度-写真-夏日.jpg'
import ring from '../assets/images/【哲风壁纸】冷调-室内-戒指.jpg'
import seaside from '../assets/images/【哲风壁纸】壁纸-氛围感-海边.jpg'
import bathroom from '../assets/images/【哲风壁纸】室内-居家-浴室.jpg'
import fence from '../assets/images/【哲风壁纸】少女-木栅栏-海浪.jpg'

export interface Wallpaper {
  id: string
  title: string
  subtitle: string
  category: string
  tags: string[]
  src: string
}

export const categories = ['全部', '二次元', '人物', '氛围'] as const

export const wallpapers: Wallpaper[] = [
  {
    id: 'doro',
    title: 'Doro Q 版',
    subtitle: '圆滚滚的 Q 版小人，治愈感拉满',
    category: '二次元',
    tags: ['Q版', '萌系'],
    src: doro,
  },
  {
    id: 'vocaloid',
    title: 'VOCALOID 二次元',
    subtitle: '虚拟歌姬主题，色彩明快',
    category: '二次元',
    tags: ['VOCALOID', '插画'],
    src: vocaloid,
  },
  {
    id: 'jk',
    title: 'JK 制服 Wink',
    subtitle: '日系校园风，俏皮眨眼瞬间',
    category: '人物',
    tags: ['JK', '日系'],
    src: jk,
  },
  {
    id: 'anime-girl',
    title: '二次元动漫女生',
    subtitle: '细腻笔触与柔和光影',
    category: '二次元',
    tags: ['动漫', '少女'],
    src: animeGirl,
  },
  {
    id: 'pink-girl',
    title: '亮粉色动漫少女',
    subtitle: '高饱和亮粉色背景，元气满满',
    category: '二次元',
    tags: ['粉色', '元气'],
    src: pinkGirl,
  },
  {
    id: 'summer',
    title: '低角度夏日写真',
    subtitle: '盛夏阳光下的清爽一瞥',
    category: '人物',
    tags: ['夏日', '写真'],
    src: summer,
  },
  {
    id: 'ring',
    title: '冷调室内 · 戒指',
    subtitle: '清冷色调的室内特写',
    category: '氛围',
    tags: ['冷调', '室内'],
    src: ring,
  },
  {
    id: 'seaside',
    title: '氛围感海边',
    subtitle: '海风与远方的治愈系画面',
    category: '氛围',
    tags: ['海边', '氛围'],
    src: seaside,
  },
  {
    id: 'bathroom',
    title: '居家浴室',
    subtitle: '慵懒日常的居家气息',
    category: '氛围',
    tags: ['居家', '日常'],
    src: bathroom,
  },
  {
    id: 'fence',
    title: '木栅栏与海浪',
    subtitle: '少女、木栅栏、海浪三个关键词的夏日故事',
    category: '人物',
    tags: ['海边', '少女'],
    src: fence,
  },
]