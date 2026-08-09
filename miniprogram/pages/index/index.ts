// index.ts 高端奢石选品展示
import { Product } from '../../models/product'
import { allProducts, categories, filterProducts } from '../../data/products'

const FAVORITE_KEY = 'favorites'

/** 从本地存储加载收藏 ID 列表 */
function loadFavorites(): number[] {
  try {
    const raw = wx.getStorageSync(FAVORITE_KEY)
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

/** 持久化收藏 ID 列表 */
function saveFavorites(ids: number[]): void {
  try {
    wx.setStorageSync(FAVORITE_KEY, ids)
  } catch {
    /* 静默 —— 不影响用户操作 */
  }
}

let searchTimer: ReturnType<typeof setTimeout> | null = null

Component({
  data: {
    categories,
    activeCategory: '全部',
    keyword: '',
    filteredProducts: [] as Product[],
    caseVisible: false,
    caseProduct: null as Product | null,
  },

  /** 收藏 ID 集合（不参与 setData 视图渲染） */
  _favoredIds: [] as number[],

  lifetimes: {
    attached() {
      this._favoredIds = loadFavorites()
      this.applyFilter()
    },
  },

  methods: {
    /** 根据当前分类 / 关键词 / 收藏态 → 刷新列表（单次 setData） */
    applyFilter(): void {
      this.setData({
        filteredProducts: filterProducts(
          allProducts,
          this.data.activeCategory,
          this.data.keyword,
          this._favoredIds,
        ),
      })
    },

    // ======== 分类 ========
    onCategoryTap(e: WechatMiniprogram.TouchEvent) {
      this.setData({ activeCategory: e.currentTarget.dataset.category as string })
      this.applyFilter()
    },

    // ======== 搜索（300ms 防抖） ========
    onSearchInput(e: WechatMiniprogram.Input) {
      this.setData({ keyword: e.detail.value })
      if (searchTimer) clearTimeout(searchTimer)
      searchTimer = setTimeout(() => this.applyFilter(), 300)
    },

    // ======== 清空搜索 ========
    onClearKeyword() {
      this.setData({ keyword: '' })
      this.applyFilter()
    },

    // ======== 点击商品 ========
    onProductTap(e: WechatMiniprogram.TouchEvent) {
      const item = e.currentTarget.dataset.item as Product
      wx.showToast({ title: `查看：${item.name}`, icon: 'none' })
    },

    // ======== 收藏 / 取消收藏 ========
    onFavorite(e: WechatMiniprogram.TouchEvent) {
      const id = e.currentTarget.dataset.id as number
      const idx = this._favoredIds.indexOf(id)

      if (idx > -1) {
        this._favoredIds.splice(idx, 1)
      } else {
        this._favoredIds.push(id)
      }

      saveFavorites(this._favoredIds)
      this.applyFilter()

      wx.showToast({
        title: idx > -1 ? '已取消收藏' : '已加入收藏',
        icon: 'none',
      })
    },

    // ======== 案例弹窗 ========
    onViewCases(e: WechatMiniprogram.TouchEvent) {
      const item = e.currentTarget.dataset.item as Product
      this.setData({ caseVisible: true, caseProduct: item })
    },

    onCloseCases() {
      this.setData({ caseVisible: false })
      // 等关闭动画完成后再释放引用，避免渐变期间文案闪烁
      setTimeout(() => {
        if (!this.data.caseVisible) {
          this.setData({ caseProduct: null })
        }
      }, 400)
    },

    /** 阻止背景穿透 */
    noop() {},
  },
})
