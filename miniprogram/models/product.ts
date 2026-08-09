/** 产品数据模型 */
export interface Product {
  id: number
  name: string
  enName: string
  image: string
  category: string
  origin: string
  material: string
  rarity: number
  rarityText: string
  styles: string[]
  spaces: string
  price: number
  tags: string[]
  cases: string[]
  favored: boolean
}

/** 构建稀缺度文字展示 */
export function buildRarityText(level: number): string {
  return '◆'.repeat(level) + '◇'.repeat(5 - level)
}

/** 创建产品对象（自动填充 rarityText 与默认 favored） */
export function createProduct(p: Omit<Product, 'rarityText' | 'favored'>): Product {
  return { ...p, rarityText: buildRarityText(p.rarity), favored: false }
}
