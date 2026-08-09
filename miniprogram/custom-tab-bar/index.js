Component({
  data: {
    selected: 0,
  },
  methods: {
    onSwitch(e) {
      const { index, path } = e.currentTarget.dataset
      if (index === this.data.selected) return
      wx.switchTab({ url: path })
    },
  },
})
