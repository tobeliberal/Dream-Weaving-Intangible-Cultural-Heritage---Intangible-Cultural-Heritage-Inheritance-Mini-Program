Page({
  data: {
    projectData: {
      works: ["/images/works/纸鸢1.jpg", "/images/works/纸鸢2.jpg","/images/works/纸鸢3.jpg"]
    }
  },

  previewImage(e) {
    const current = e.currentTarget.dataset.src
    wx.previewImage({
      current,
      urls: this.data.projectData.works
    })
  }
})