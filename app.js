App({
  onLaunch() {
    const favorites = wx.getStorageSync('favorites')
    if (!favorites) {
      wx.setStorageSync('favorites', [])
    }
  },
  globalData: {
    userInfo: null,
    dataMode: 'mock'
  }
})
