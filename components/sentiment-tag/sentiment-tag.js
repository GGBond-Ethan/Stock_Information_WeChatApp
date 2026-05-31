Component({
  properties: {
    sentiment: {
      type: String,
      value: '中性'
    }
  },
  data: {
    sentimentClass: 'neutral'
  },
  observers: {
    sentiment(value) {
      const map = {
        利好: 'positive',
        利空: 'negative',
        中性: 'neutral',
        不确定: 'uncertain'
      }
      this.setData({ sentimentClass: map[value] || 'neutral' })
    }
  }
})
