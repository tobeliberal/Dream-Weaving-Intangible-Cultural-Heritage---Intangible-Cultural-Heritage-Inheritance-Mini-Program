Component({
  data: {
    content: ''
  },
  methods: {
    setContent: function (e) {
      this.setData({ content: e.detail.value });
    },
    reply: function () {
      this.triggerEvent('reply', { content: this.data.content });
    }
  }
});