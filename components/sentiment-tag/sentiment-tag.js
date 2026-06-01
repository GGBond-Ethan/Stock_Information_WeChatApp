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
        正面: 'positive',
        谨慎: 'negative',
        中性: 'neutral',
        不确定: 'uncertain'
      }
      this.setData({ sentimentClass: map[value] || 'neutral' })
    }
  }
})
