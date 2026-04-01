Page({
  data: {
    projectData: {
      works: [
        "/images/works/泥塑1.jpg",
        "/images/works/泥塑2.jpg",
        "/images/works/泥塑3.jpg"
      ]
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