const mockService = require('./mockService')

const getMarketEvents = params => Promise.resolve(mockService.getEvents(params))

const getMarketEventById = id => Promise.resolve(mockService.getEventById(id))

module.exports = {
  getMarketEvents,
  getMarketEventById
}
