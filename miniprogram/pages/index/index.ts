// index.ts 商品展览页
interface Product {
  id: number
  name: string
  desc: string
  price: number
  originalPrice?: number
  image: string
  category: string
  tag?: string
  sales: number
}

const allProducts: Product[] = [
  { id: 1, name: '无线蓝牙耳机', desc: '主动降噪 · 30小时续航', price: 299, originalPrice: 399, image: 'https://picsum.photos/seed/p1/400/400', category: '数码', tag: '热卖', sales: 2300 },
  { id: 2, name: '智能手表', desc: '血氧监测 · 50米防水', price: 899, originalPrice: 1099, image: 'https://picsum.photos/seed/p2/400/400', category: '数码', tag: '新品', sales: 1200 },
  { id: 3, name: '机械键盘', desc: '青轴 · RGB背光', price: 349, image: 'https://picsum.photos/seed/p3/400/400', category: '数码', sales: 860 },
  { id: 4, name: '北欧风台灯', desc: '三档调光 · 护眼设计', price: 129, originalPrice: 169, image: 'https://picsum.photos/seed/p4/400/400', category: '家居', tag: '折扣', sales: 3100 },
  { id: 5, name: '香薰蜡烛礼盒', desc: '天然植物蜡 · 持久留香', price: 89, image: 'https://picsum.photos/seed/p5/400/400', category: '家居', sales: 540 },
  { id: 6, name: '懒人沙发', desc: '可拆洗 · 高回弹填充', price: 459, originalPrice: 599, image: 'https://picsum.photos/seed/p6/400/400', category: '家居', tag: '热卖', sales: 980 },
  { id: 7, name: '纯棉T恤', desc: '新疆长绒棉 · 多色可选', price: 79, originalPrice: 129, image: 'https://picsum.photos/seed/p7/400/400', category: '服饰', sales: 5600 },
  { id: 8, name: '轻便双肩包', desc: '防泼水 · 15.6寸电脑仓', price: 159, image: 'https://picsum.photos/seed/p8/400/400', category: '服饰', tag: '新品', sales: 730 },
  { id: 9, name: '手工曲奇饼干', desc: '黄油烘焙 · 独立包装', price: 45, originalPrice: 59, image: 'https://picsum.photos/seed/p9/400/400', category: '食品', sales: 4200 },
  { id: 10, name: '精品咖啡豆', desc: '中度烘焙 · 阿拉比卡', price: 68, image: 'https://picsum.photos/seed/p10/400/400', category: '食品', tag: '热卖', sales: 1500 },
]

const categories = ['全部', '数码', '家居', '服饰', '食品']

Component({
  data: {
    categories,
    activeCategory: '全部',
    keyword: '',
    products: allProducts as Product[],
    filteredProducts: allProducts as Product[],
  },
  methods: {
    // 切换分类
    onCategoryTap(e: WechatMiniprogram.TouchEvent) {
      const category = e.currentTarget.dataset.category as string
      this.setData({ activeCategory: category }, () => this.filterProducts())
    },
    // 搜索输入
    onSearchInput(e: WechatMiniprogram.Input) {
      this.setData({ keyword: e.detail.value }, () => this.filterProducts())
    },
    // 清空搜索
    onClearKeyword() {
      this.setData({ keyword: '' }, () => this.filterProducts())
    },
    // 筛选商品
    filterProducts() {
      const { activeCategory, keyword } = this.data
      const kw = keyword.trim()
      const filtered = allProducts.filter((p) => {
        const matchCategory = activeCategory === '全部' || p.category === activeCategory
        const matchKeyword = !kw || p.name.includes(kw) || p.desc.includes(kw)
        return matchCategory && matchKeyword
      })
      this.setData({ filteredProducts: filtered })
    },
    // 点击商品
    onProductTap(e: WechatMiniprogram.TouchEvent) {
      const item = e.currentTarget.dataset.item as Product
      wx.showToast({
        title: `查看：${item.name}`,
        icon: 'none',
      })
    },
    // 加入购物车
    onAddCart(e: WechatMiniprogram.TouchEvent) {
      const item = e.currentTarget.dataset.item as Product
      wx.showToast({
        title: `已加入购物车`,
        icon: 'success',
      })
      console.log('加入购物车:', item.name)
    },
  },
})
