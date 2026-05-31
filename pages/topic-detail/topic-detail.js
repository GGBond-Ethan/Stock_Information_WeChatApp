const topicService = require('../../services/topicService')
const favoriteService = require('../../services/favoriteService')

Page({
  data: {
    topic: null,
    isFavorite: false
  },
  async onLoad(query) {
    const topic = await topicService.getHotTopicById(query.id)
    this.setData({
      topic,
      isFavorite: favoriteService.isFavorite({ itemType: 'topic', itemId: query.id })
    })
  },
  toggleFavorite() {
    const isFavorite = favoriteService.toggleFavorite({
      itemType: 'topic',
      itemId: this.data.topic.id
    })
    this.setData({ isFavorite })
    wx.showToast({ title: isFavorite ? '已收藏' : '已取消', icon: 'none' })
  },
  copyLink() {
    wx.setClipboardData({ data: this.data.topic.source_url })
  }
})
