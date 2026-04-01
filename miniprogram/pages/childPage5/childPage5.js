Page({
  data: {
    projectData: {
      works: ["/images/works/刺绣1.jpg", "/images/works/刺绣2.jpg","/images/works/刺绣3.jpg"]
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