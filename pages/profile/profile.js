const favoriteService = require('../../services/favoriteService')

Page({
  data: {
    favorites: []
  },
  onShow() {
    this.loadFavorites()
  },
  onLoad() {
    this.loadFavorites()
  },
  async loadFavorites() {
    const favorites = await favoriteService.getFavorites()
    this.setData({ favorites })
  },
  openFavorite(event) {
    const item = this.data.favorites[event.currentTarget.dataset.index]
    if (!item) return
    const url = item.itemType === 'topic'
      ? `/pages/topic-detail/topic-detail?id=${item.itemId}`
      : `/pages/event-detail/event-detail?id=${item.itemId}`
    wx.navigateTo({ url })
  }
})
