const topicService = require('../../services/topicService')

Page({
  data: {
    keyword: '',
    categories: [],
    activeCategory: '全部',
    impactLevels: ['全部', '高', '中', '低'],
    activeImpact: '全部',
    topics: []
  },
  onLoad() {
    this.init()
  },
  async init() {
    const categories = await topicService.getCategories()
    this.setData({ categories })
    this.loadTopics()
  },
  async loadTopics() {
    const topics = await topicService.getHotTopics({
      keyword: this.data.keyword,
      category: this.data.activeCategory,
      impactLevel: this.data.activeImpact
    })
    this.setData({ topics })
  },
  onSearch(event) {
    this.setData({ keyword: event.detail.value })
    this.loadTopics()
  },
  onCategoryChange(event) {
    this.setData({ activeCategory: event.detail.value })
    this.loadTopics()
  },
  chooseImpact(event) {
    this.setData({ activeImpact: event.currentTarget.dataset.value })
    this.loadTopics()
  },
  openTopic(event) {
    wx.navigateTo({ url: `/pages/topic-detail/topic-detail?id=${event.detail.id}` })
  }
})
