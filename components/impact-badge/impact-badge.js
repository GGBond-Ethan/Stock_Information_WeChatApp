Component({
  properties: {
    level: {
      type: String,
      value: '低'
    }
  },
  data: {
    levelClass: 'low'
  },
  observers: {
    level(level) {
      const map = {
        高: 'high',
        中: 'medium',
        低: 'low'
      }
      this.setData({ levelClass: map[level] || 'low' })
    }
  }
})
