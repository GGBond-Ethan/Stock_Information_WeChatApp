const topicService = require('../../services/topicService')
const eventService = require('../../services/eventService')
const { formatDate } = require('../../utils/date')

Page({
  data: {
    today: '',
    hotTopics: [],
    todayEvents: [],
    highImpactItems: []
  },
  onLoad() {
    this.loadDashboard()
  },
  async loadDashboard() {
    const today = formatDate(new Date())
    const topics = await topicService.getHotTopics({})
    const now = new Date()
    const events = await eventService.getMarketEvents({
      year: now.getFullYear(),
      month: now.getMonth() + 1
    })

    const todayEvents = events.filter(item => item.event_date === today)
    const highImpactItems = topics.filter(item => item.impact_level === '高').slice(0, 3)

    this.setData({
      today,
      hotTopics: topics.slice(0, 3),
      todayEvents,
      highImpactItems
    })
  },
  openTopic(event) {
    wx.navigateTo({ url: `/pages/topic-detail/topic-detail?id=${event.detail.id}` })
  },
  openEvent(event) {
    wx.navigateTo({ url: `/pages/event-detail/event-detail?id=${event.currentTarget.dataset.id || event.detail.id}` })
  },
  goTopics() {
    wx.switchTab({ url: '/pages/topics/topics' })
  },
  goCalendar() {
    wx.switchTab({ url: '/pages/calendar/calendar' })
  }
})
