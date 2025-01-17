Component({
  data: {
    content: ''
  },
  methods: {
    setContent: function (e) {
      this.setData({ content: e.detail.value });
    },
    post: function () {
      this.triggerEvent('post', { content: this.data.content });
    }
  }
});