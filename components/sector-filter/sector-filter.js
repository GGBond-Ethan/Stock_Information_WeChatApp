Component({
  properties: {
    items: {
      type: Array,
      value: []
    },
    active: {
      type: String,
      value: '全部'
    }
  },
  methods: {
    select(event) {
      this.triggerEvent('change', {
        value: event.currentTarget.dataset.value
      })
    }
  }
})
