// favorites.ts 收藏页
import { getFavorites, toggleFavorite, Product } from '../../utils/products'

Component({
  pageLifetimes: {
    // 每次进入页面刷新收藏列表与标签栏选中态
    show() {
      this.refresh()
      const tabbar = this.getTabBar && this.getTabBar()
      if (tabbar) {
        tabbar.setData({ selected: 1 })
      }
    },
  },
  data: {
    favorites: [] as Product[],
  },
  methods: {
    refresh() {
      this.setData({ favorites: getFavorites() })
    },
    // 点击商品
    onProductTap(e: WechatMiniprogram.TouchEvent) {
      const item = e.currentTarget.dataset.item as Product
      wx.showToast({
        title: `查看：${item.name}`,
        icon: 'none',
      })
    },
    // 取消收藏
    onRemove(e: WechatMiniprogram.TouchEvent) {
      const id = e.currentTarget.dataset.id as number
      toggleFavorite(id)
      this.refresh()
      wx.showToast({
        title: '已取消收藏',
        icon: 'none',
      })
    },
    // 留言咨询
    onConsult() {
      wx.showModal({
        title: '留言咨询',
        content: '请简述您的选材需求（空间、面积、偏好），我们的石材顾问将在 24 小时内与您联系。',
        confirmText: '好的',
        showCancel: false,
      })
    },
    // 联系我们
    onContact() {
      wx.showModal({
        title: '联系我们',
        content: '石材顾问专线：400-888-8888\n服务时间：每日 9:00 - 21:00',
        confirmText: '拨打电话',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            wx.makePhoneCall({
              phoneNumber: '4008888888',
              fail: () => {},
            })
          }
        },
      })
    },
  },
})
