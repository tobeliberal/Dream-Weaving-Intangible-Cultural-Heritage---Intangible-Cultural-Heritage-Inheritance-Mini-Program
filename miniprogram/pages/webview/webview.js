// webview.js
Page({
  data: {
    url: '',
    loading: true
  },

  onLoad(options) {
    if (options.url) {
      this.setData({
        url: decodeURIComponent(options.url),
        loading: false
      });
    }
  }
});