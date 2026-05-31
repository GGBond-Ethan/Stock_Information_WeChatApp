Component({
  properties: {
    itemId: String,
    itemType: String,
    title: String,
    summary: String,
    source: String,
    time: String,
    impactLevel: String,
    sentiment: String,
    sectors: {
      type: Array,
      value: []
    }
  },
  methods: {
    handleTap() {
      this.triggerEvent('open', {
        id: this.data.itemId,
        type: this.data.itemType
      })
    }
  }
})
