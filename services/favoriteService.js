const topicService = require('./topicService')
const eventService = require('./eventService')

const FAVORITE_KEY = 'favorites'

const getRawFavorites = () => wx.getStorageSync(FAVORITE_KEY) || []

const saveRawFavorites = favorites => {
  wx.setStorageSync(FAVORITE_KEY, favorites)
}

const isFavorite = ({ itemType, itemId }) => {
  return getRawFavorites().some(item => item.itemType === itemType && item.itemId === itemId)
}

const toggleFavorite = ({ itemType, itemId }) => {
  const favorites = getRawFavorites()
  const index = favorites.findIndex(item => item.itemType === itemType && item.itemId === itemId)

  if (index >= 0) {
    favorites.splice(index, 1)
    saveRawFavorites(favorites)
    return false
  }

  favorites.unshift({
    id: `${itemType}-${itemId}`,
    itemType,
    itemId,
    createdAt: Date.now()
  })
  saveRawFavorites(favorites)
  return true
}

const getFavorites = async () => {
  const favorites = getRawFavorites()
  const hydrated = []

  for (let i = 0; i < favorites.length; i += 1) {
    const favorite = favorites[i]
    const data = favorite.itemType === 'topic'
      ? await topicService.getHotTopicById(favorite.itemId)
      : await eventService.getMarketEventById(favorite.itemId)

    if (data) {
      hydrated.push({
        ...favorite,
        data
      })
    }
  }

  return hydrated
}

module.exports = {
  getRawFavorites,
  isFavorite,
  toggleFavorite,
  getFavorites
}
