// index.ts 高端奢石选品展示
import { allProducts, toggleFavorite, Product, initFavored } from '../../utils/products'

const categories = ['全部', '顶级奢石', '黑色贵族', '高级灰']

// 列表可视高度（展开态测量）与折叠释放的高度（px）
let listViewHeight = 0
const windowWidth = wx.getSystemInfoSync().windowWidth
const collapseExtraPx = (360 * windowWidth) / 750

// 搜索防抖定时器句柄
let searchTimer: ReturnType<typeof setTimeout> | null = null

Component({
  pageLifetimes: {
    // 每次回到选品页刷新列表，同步收藏状态与标签栏选中态
    show() {
      initFavored()
      this.filterProducts()
      const tabbar = this.getTabBar && this.getTabBar()
      if (tabbar) {
        tabbar.setData({ selected: 0 })
      }
    },
  },
  lifetimes: {
    ready() {
      this.createSelectorQuery()
        .select('.scrollarea')
        .boundingClientRect((rect) => {
          if (rect) listViewHeight = rect.height
        })
        .exec()
      // 首次进入也执行筛选，避免只依赖 show() 导致 lazyCodeLoading 下时序不可靠
      this.filterProducts()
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
    // 搜索输入（立即更新 keyword 显示，300ms 防抖后筛选）
    onSearchInput(e: WechatMiniprogram.Input) {
      const value = e.detail.value
      this.setData({ keyword: value })
      if (searchTimer) clearTimeout(searchTimer)
      searchTimer = setTimeout(() => {
        searchTimer = null
        this.filterProducts()
      }, 300)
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
    // 清空搜索（立即筛选，同时取消待执行防抖）
    onClearKeyword() {
      if (searchTimer) { clearTimeout(searchTimer); searchTimer = null }
      this.setData({ keyword: '' }, () => this.filterProducts())
    },
    // 筛选商品（spread 创建新对象引用，强制 Skyline 检测 faved 等子属性变更）
    filterProducts() {
      const { activeCategory, keyword } = this.data
      const kw = keyword.trim().toLowerCase()
      const filtered = allProducts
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
        .map((p) => ({ ...p }))
      this.setData({ filteredProducts: filtered })
    },
    // 收藏 / 取消收藏
    onFavorite(e: WechatMiniprogram.TouchEvent) {
      const id = e.currentTarget.dataset.id as number
      const favored = toggleFavorite(id)
      this.filterProducts()
      wx.showToast({
        title: favored ? '已加入收藏' : '已取消收藏',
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
