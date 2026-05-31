const eventService = require('../../services/eventService')
const favoriteService = require('../../services/favoriteService')

Page({
  data: {
    event: null,
    isFavorite: false
  },
  async onLoad(query) {
    const event = await eventService.getMarketEventById(query.id)
    this.setData({
      event,
      isFavorite: favoriteService.isFavorite({ itemType: 'event', itemId: query.id })
    })
  },
  toggleFavorite() {
    const isFavorite = favoriteService.toggleFavorite({
      itemType: 'event',
      itemId: this.data.event.id
    })
    this.setData({ isFavorite })
    wx.showToast({ title: isFavorite ? '已收藏' : '已取消', icon: 'none' })
  },
  setReminder() {
    wx.showToast({ title: 'MVP 已记录提醒意图', icon: 'none' })
  },
  copyLink() {
    wx.setClipboardData({ data: this.data.event.source_url })
  }
})
