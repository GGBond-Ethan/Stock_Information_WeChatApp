const { hotTopics, categories } = require('../data/mockTopics')
const { marketEvents } = require('../data/mockEvents')

const normalize = value => String(value || '').toLowerCase()

const includesText = (record, keyword) => {
  const text = [
    record.title,
    record.summary,
    record.description,
    record.source,
    record.category,
    record.sentiment,
    record.impact_level,
    ...(record.related_sectors || []),
    ...(record.related_stocks || []),
    ...(record.tags || [])
  ].join(' ')

  return normalize(text).indexOf(normalize(keyword)) !== -1
}

const enrichTopic = item => ({
  ...item,
  sector_text: (item.related_sectors || []).join(' / '),
  stock_text: (item.related_stocks || []).join(' / ')
})

const enrichEvent = item => ({
  ...item,
  impact_class: {
    高: 'high',
    中: 'medium',
    低: 'low'
  }[item.impact_level] || 'low',
  calendar_time: shortTime(item.event_time),
  calendar_title: shortTitle(item.calendar_title || item.title, 7),
  calendar_summary: [shortTime(item.event_time), shortTitle(item.calendar_title || item.title, 7)].filter(Boolean).join(' '),
  market_scope_text: (item.market_scope || []).join(' / '),
  sector_text: (item.related_sectors || []).join(' / '),
  stock_text: (item.related_stocks || []).join(' / ')
})

const shortTitle = (title, maxLength = 8) => {
  const text = String(title || '')
  return text.length > maxLength ? `${text.slice(0, maxLength)}…` : text
}

const shortTime = time => {
  const text = String(time || '')
  return text ? text.slice(0, 5) : ''
}

const getTopics = filters => {
  const query = filters || {}
  return hotTopics.filter(item => {
    const matchKeyword = !query.keyword || includesText(item, query.keyword)
    const matchCategory = !query.category || query.category === '全部' || item.related_sectors.indexOf(query.category) !== -1 || item.category === query.category
    const matchImpact = !query.impactLevel || query.impactLevel === '全部' || item.impact_level === query.impactLevel
    return matchKeyword && matchCategory && matchImpact
  }).map(enrichTopic)
}

const getTopicById = id => {
  const item = hotTopics.find(topic => topic.id === id)
  return item ? enrichTopic(item) : null
}

const getEvents = ({ year, month } = {}) => {
  if (!year || !month) return marketEvents.map(enrichEvent)
  const prefix = `${year}-${String(month).padStart(2, '0')}`
  return marketEvents.filter(item => item.event_date.indexOf(prefix) === 0).map(enrichEvent)
}

const getEventById = id => {
  const item = marketEvents.find(event => event.id === id)
  return item ? enrichEvent(item) : null
}

module.exports = {
  categories,
  getTopics,
  getTopicById,
  getEvents,
  getEventById
}
