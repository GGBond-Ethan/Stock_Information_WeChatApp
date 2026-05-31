Component({
  properties: {
    days: {
      type: Array,
      value: []
    },
    selectedDate: String
  },
  data: {
    weeks: ['日', '一', '二', '三', '四', '五', '六']
  },
  methods: {
    selectDate(event) {
      const date = event.currentTarget.dataset.date
      if (!date) return
      this.triggerEvent('select', { date })
    }
  }
})
