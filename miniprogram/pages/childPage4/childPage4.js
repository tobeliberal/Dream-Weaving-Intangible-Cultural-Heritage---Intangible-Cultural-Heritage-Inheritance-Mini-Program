Page({
  data: {
    projectData: {
      works: ["/images/works/漆器1.jpg", "/images/works/漆器2.jpg","/images/works/漆器3.jpg"]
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