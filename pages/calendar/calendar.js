const eventService = require('../../services/eventService')
const { formatDate, getMonthMatrix } = require('../../utils/date')

const impactPriority = {
  高: 3,
  中: 2,
  低: 1
}

const sortCalendarEvents = events => events.slice().sort((a, b) => {
  const impactDiff = (impactPriority[b.impact_level] || 0) - (impactPriority[a.impact_level] || 0)
  if (impactDiff) return impactDiff
  return String(a.event_time || '').localeCompare(String(b.event_time || ''))
})

Page({
  data: {
    year: 2026,
    month: 5,
    selectedDate: '',
    monthLabel: '',
    monthSummary: '',
    days: [],
    events: [],
    selectedEvents: []
  },
  onLoad() {
    const now = new Date()
    this.setData({
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      selectedDate: formatDate(now)
    })
    this.loadMonth()
  },
  async loadMonth() {
    const events = await eventService.getMarketEvents({
      year: this.data.year,
      month: this.data.month
    })
    const selectedDate = this.ensureSelectedDate(events)
    const days = getMonthMatrix(this.data.year, this.data.month).map(day => {
      const dayEvents = day.date ? sortCalendarEvents(events.filter(event => event.event_date === day.date)) : []
      return {
        ...day,
        events: dayEvents,
        visible_events: dayEvents.slice(0, 2),
        hidden_event_count: Math.max(dayEvents.length - 2, 0)
      }
    })
    const selectedEvents = events.filter(event => event.event_date === selectedDate)
    const highCount = events.filter(event => event.impact_level === '高').length
    this.setData({
      events,
      days,
      selectedEvents,
      selectedDate,
      monthLabel: `${this.data.year}.${String(this.data.month).padStart(2, '0')}`,
      monthSummary: `本月 ${events.length} 个重点事件 · 高影响 ${highCount} 个`
    })
  },
  ensureSelectedDate(events) {
    const prefix = `${this.data.year}-${String(this.data.month).padStart(2, '0')}`
    if (this.data.selectedDate.indexOf(prefix) === 0) {
      return this.data.selectedDate
    }
    return events.length ? events[0].event_date : `${prefix}-01`
  },
  changeMonth(offset) {
    let year = this.data.year
    let month = this.data.month + offset
    if (month < 1) {
      year -= 1
      month = 12
    }
    if (month > 12) {
      year += 1
      month = 1
    }
    this.setData({
      year,
      month,
      selectedDate: ''
    })
    this.loadMonth()
  },
  prevMonth() {
    this.changeMonth(-1)
  },
  nextMonth() {
    this.changeMonth(1)
  },
  goToday() {
    const now = new Date()
    this.setData({
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      selectedDate: formatDate(now)
    })
    this.loadMonth()
  },
  selectDate(event) {
    const selectedDate = event.detail.date
    const selectedEvents = this.data.events.filter(item => item.event_date === selectedDate)
    this.setData({ selectedDate, selectedEvents })
  },
  openEvent(event) {
    wx.navigateTo({ url: `/pages/event-detail/event-detail?id=${event.currentTarget.dataset.id}` })
  }
})
