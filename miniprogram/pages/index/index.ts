// index.ts 高端奢石选品展示
interface Product {
  id: number
  name: string
  enName: string
  image: string
  category: string
  origin: string
  material: string
  styles: string[]
  spaces: string
  price: number
  tags: string[]
  cases: string[]
  favored: boolean
}

function createProduct(p: Omit<Product, 'favored'>): Product {
  return { ...p, favored: false }
}

const allProducts: Product[] = [
  // 【顶级奢石系列】
  createProduct({
    id: 1,
    name: '卡拉卡塔金',
    enName: 'CALACATTA GOLD',
    image: '/images/1/1.jpg',
    category: '顶级奢石',
    origin: '意大利 · 卡拉拉',
    material: '天然大理石',
    styles: ['白底金纹', '奢华', '顶级豪宅'],
    spaces: '大面积背景墙 · 地面 · 台面',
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
    image: '/images/2/屏幕截图 2026-08-09 170253.png',
    category: '顶级奢石',
    origin: '意大利 · 阿普安',
    material: '天然大理石',
    styles: ['纯白细纹', '极简', '高级住宅'],
    spaces: '背景墙 · 卫浴 · 岛台',
    price: 3200,
    tags: ['意大利进口', '设计师首选'],
    cases: [
      '/images/2/新建文件夹/1-24053113521a56.jpg',
      '/images/2/新建文件夹/1-240531135222223.jpg',
      '/images/2/新建文件夹/1-240531135223V6.jpg',
    ],
  }),
  createProduct({
    id: 3,
    name: '紫罗兰',
    enName: 'CALACATTA VIOLA',
    image: 'https://picsum.photos/seed/marble3/900/1200',
    category: '顶级奢石',
    origin: '意大利 · 托斯卡纳',
    material: '天然奢石',
    styles: ['紫色纹理', '艺术感', '收藏级'],
    spaces: '玄关 · 背景墙 · 壁炉',
    price: 4600,
    tags: ['稀缺矿材', '收藏级'],
    cases: [],
  }),
  // 【黑色贵族系列】
  createProduct({
    id: 4,
    name: '黑金花',
    enName: 'NERO MARQUINA',
    image: 'https://picsum.photos/seed/marble4/900/1200',
    category: '黑色贵族',
    origin: '西班牙 · 巴斯克',
    material: '天然大理石',
    styles: ['黑底金纹', '沉稳贵族', '高端酒店'],
    spaces: '酒店大堂 · 地面 · 卫浴',
    price: 1800,
    tags: ['西班牙进口', '高端酒店'],
    cases: [],
  }),
  createProduct({
    id: 5,
    name: '黑檀木纹石',
    enName: 'EBONY WOOD VEIN',
    image: 'https://picsum.photos/seed/marble5/900/1200',
    category: '黑色贵族',
    origin: '中国 · 贵州',
    material: '天然大理石',
    styles: ['木质纹理', '东方美学', '新中式'],
    spaces: '私人会所 · 茶室 · 背景墙',
    price: 1500,
    tags: ['东方美学', '会所首选'],
    cases: [],
  }),
  // 【高级灰系列】
  createProduct({
    id: 6,
    name: '云多拉灰',
    enName: 'TUNDRA GREY',
    image: 'https://picsum.photos/seed/marble6/900/1200',
    category: '高级灰',
    origin: '土耳其',
    material: '天然大理石',
    styles: ['高级灰', '建筑美学', '现代极简'],
    spaces: '大面积铺装 · 地面 · 墙面',
    price: 1200,
    tags: ['高级灰', '工程优选'],
    cases: [],
  }),
  createProduct({
    id: 7,
    name: '奥特曼灰',
    enName: 'ULTRAMAN GREY',
    image: 'https://picsum.photos/seed/marble7/900/1200',
    category: '高级灰',
    origin: '土耳其',
    material: '天然大理石',
    styles: ['浅灰', '细腻纹理', '商业空间'],
    spaces: '豪宅地面 · 商业空间',
    price: 980,
    tags: ['细腻纹理', '豪宅地面'],
    cases: [],
  }),
]

const categories = ['全部', '顶级奢石', '黑色贵族', '高级灰']

// 列表可视高度（展开态测量）与折叠释放的高度（px）
let listViewHeight = 0
const windowWidth = wx.getSystemInfoSync().windowWidth
const collapseExtraPx = (460 * windowWidth) / 750

Component({
  lifetimes: {
    ready() {
      this.createSelectorQuery()
        .select('.scrollarea')
        .boundingClientRect((rect) => {
          if (rect) listViewHeight = rect.height
        })
        .exec()
    },
  },
  data: {
    categories,
    activeCategory: '全部',
    keyword: '',
    scrollTop: 0,
    bannerCollapsed: false,
    filteredProducts: allProducts as Product[],
    caseVisible: false,
    caseProduct: null as Product | null,
  },
  methods: {
    // 切换分类
    onCategoryTap(e: WechatMiniprogram.TouchEvent) {
      const category = e.currentTarget.dataset.category as string
      this.setData(
        // 附加微小随机偏移，确保重复点击同一分类时 scroll-top 变化能触发滚动
        { activeCategory: category, scrollTop: Math.random() * 0.01 },
        () => this.filterProducts()
      )
    },
    // 搜索输入
    onSearchInput(e: WechatMiniprogram.Input) {
      this.setData({ keyword: e.detail.value }, () => this.filterProducts())
    },
    // 商品列表滚动：上滑折叠横幅（内容足够长才折叠，防止短列表抖动），回顶恢复
    onListScroll(e: WechatMiniprogram.CustomEvent<{ scrollTop: number; scrollHeight: number }>) {
      const { scrollTop: top, scrollHeight } = e.detail
      const collapsed = this.data.bannerCollapsed
      if (!collapsed && top > 80) {
        // 折叠后剩余可滚动距离仍需大于 120px，否则保持展开，避免高度钳制引发抖动
        if (scrollHeight - listViewHeight - collapseExtraPx > 120) {
          this.setData({ bannerCollapsed: true })
        }
      } else if (collapsed && top < 30) {
        this.setData({ bannerCollapsed: false })
      }
    },
    // 清空搜索
    onClearKeyword() {
      this.setData({ keyword: '' }, () => this.filterProducts())
    },
    // 筛选商品
    filterProducts() {
      const { activeCategory, keyword } = this.data
      const kw = keyword.trim().toLowerCase()
      const filtered = allProducts.filter((p) => {
        const matchCategory = activeCategory === '全部' || p.category === activeCategory
        const matchKeyword =
          !kw ||
          p.name.includes(kw) ||
          p.enName.toLowerCase().includes(kw) ||
          p.origin.includes(kw) ||
          p.styles.some((s) => s.includes(kw))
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
    // 收藏 / 取消收藏
    onFavorite(e: WechatMiniprogram.TouchEvent) {
      const id = e.currentTarget.dataset.id as number
      const target = allProducts.find((p) => p.id === id)
      if (!target) return
      target.favored = !target.favored
      this.filterProducts()
      wx.showToast({
        title: target.favored ? '已加入收藏' : '已取消收藏',
        icon: 'none',
      })
    },
    // 查看案例
    onViewCases(e: WechatMiniprogram.TouchEvent) {
      const item = e.currentTarget.dataset.item as Product
      this.setData({ caseVisible: true, caseProduct: item })
    },
    // 关闭案例弹窗
    onCloseCases() {
      this.setData({ caseVisible: false })
    },
    // 阻止面板点击穿透
    noop() {},
  },
})
