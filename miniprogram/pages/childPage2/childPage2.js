Page({
  data: {
    projectData: {
      works: ["/images/works/木雕1.jpg", "/images/works/木雕2.jpg","/images/works/木雕3.jpg"]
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