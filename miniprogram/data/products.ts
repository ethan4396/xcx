import { createProduct, Product } from '../models/product'

/** 分类列表 */
export const categories = ['全部', '白色系', '彩色系', '深色系']

/** 全量产品数据（Mock） */
export const allProducts: Product[] = [
  createProduct({
    id: 1,
    name: '卡拉卡塔金',
    enName: 'CALACATTA GOLD',
    image: '/images/1/1.jpg',
    category: '白色系',
    origin: '意大利 · 卡拉拉',
    material: '天然大理石',
    rarity: 5,
    styles: ['奢华', '现代', '欧式'],
    spaces: '背景墙 · 地面 · 台面',
    price: 2800,
    tags: ['意大利进口', '豪宅首选'],
    cases: [
      '/images/1/xaio/1-230221142T5957.jpg',
      '/images/1/xaio/1-230221142T5R7.jpg',
      '/images/1/xaio/1-230221142T6203.jpg',
      '/images/1/xaio/1-230221142T6359.jpg',
      '/images/1/xaio/1-230221142TB05.jpg',
      '/images/1/xaio/2.jpg',
      '/images/1/xaio/3.jpg',
      '/images/1/xaio/4.jpg',
    ],
  }),
  createProduct({
    id: 2,
    name: '鱼肚白',
    enName: 'STATUARIO WHITE',
    image: 'https://picsum.photos/seed/marble2/900/1200',
    category: '白色系',
    origin: '意大利 · 阿普安',
    material: '天然大理石',
    rarity: 5,
    styles: ['极简', '现代', '侘寂'],
    spaces: '背景墙 · 卫浴 · 岛台',
    price: 3200,
    tags: ['意大利进口', '设计师推荐'],
    cases: [],
  }),
  createProduct({
    id: 3,
    name: '紫罗兰',
    enName: 'CALACATTA VIOLA',
    image: 'https://picsum.photos/seed/marble3/900/1200',
    category: '彩色系',
    origin: '意大利 · 托斯卡纳',
    material: '天然奢石',
    rarity: 5,
    styles: ['艺术', '复古', '法式'],
    spaces: '玄关 · 背景墙 · 壁炉',
    price: 4600,
    tags: ['稀缺矿脉', '收藏级'],
    cases: [],
  }),
  createProduct({
    id: 4,
    name: '潘多拉',
    enName: 'PANDORA',
    image: 'https://picsum.photos/seed/marble4/900/1200',
    category: '彩色系',
    origin: '巴西 · 米纳斯吉拉斯',
    material: '天然奢石',
    rarity: 4,
    styles: ['轻奢', '现代', '艺术'],
    spaces: '背景墙 · 台面 · 吧台',
    price: 3800,
    tags: ['天然奢石', '限量供应'],
    cases: [],
  }),
  createProduct({
    id: 5,
    name: '冷翡翠',
    enName: 'ICE JADE',
    image: 'https://picsum.photos/seed/marble5/900/1200',
    category: '彩色系',
    origin: '巴西',
    material: '天然奢石',
    rarity: 4,
    styles: ['东方', '禅意', '现代'],
    spaces: '茶室 · 背景墙 · 卫浴',
    price: 3500,
    tags: ['天然奢石', '设计师推荐'],
    cases: [],
  }),
  createProduct({
    id: 6,
    name: '范思哲黑',
    enName: 'VERSACE BLACK',
    image: 'https://picsum.photos/seed/marble6/900/1200',
    category: '深色系',
    origin: '意大利',
    material: '天然大理石',
    rarity: 4,
    styles: ['奢华', '现代', '酒店风'],
    spaces: '地面 · 卫浴 · 台面',
    price: 2600,
    tags: ['豪宅首选', '限量供应'],
    cases: [],
  }),
  createProduct({
    id: 7,
    name: '雪花白',
    enName: 'ARABESCATO',
    image: 'https://picsum.photos/seed/marble7/900/1200',
    category: '白色系',
    origin: '意大利 · 卡拉拉',
    material: '天然大理石',
    rarity: 3,
    styles: ['古典', '欧式', '艺术'],
    spaces: '背景墙 · 柱式 · 雕刻',
    price: 2200,
    tags: ['意大利进口', '艺术孤品'],
    cases: [],
  }),
]

/** 按分类和关键词筛选产品，并标记收藏状态 */
export function filterProducts(
  all: Product[],
  activeCategory: string,
  keyword: string,
  favoredIds: number[],
): Product[] {
  const kw = keyword.trim().toLowerCase()
  return all
    .filter((p) => {
      const matchCategory = activeCategory === '全部' || p.category === activeCategory
      const matchKeyword =
        !kw ||
        p.name.includes(kw) ||
        p.enName.toLowerCase().includes(kw) ||
        p.origin.includes(kw) ||
        p.styles.some((s) => s.includes(kw))
      return matchCategory && matchKeyword
    })
    .map((p) => ({ ...p, favored: favoredIds.includes(p.id) }))
}
