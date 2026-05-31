const mockService = require('./mockService')

const getHotTopics = filters => Promise.resolve(mockService.getTopics(filters))

const getHotTopicById = id => Promise.resolve(mockService.getTopicById(id))

const getCategories = () => Promise.resolve(mockService.categories)

module.exports = {
  getHotTopics,
  getHotTopicById,
  getCategories
}
