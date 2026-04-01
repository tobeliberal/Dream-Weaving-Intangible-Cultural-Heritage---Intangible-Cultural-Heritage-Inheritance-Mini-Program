// pages/feedback/index.js
Page({
  data: {
    formData: {
      content: '',
      rating: 0,
      contact: '',
      images: []
    },
    isSubmitting: false
  },

  // 输入内容处理
  onContentInput(e) {
    this.setData({
      'formData.content': e.detail.value.slice(0, 500)
    })
  },

  // 设置评分
  setRating(e) {
    const rating = e.currentTarget.dataset.rating
    this.setData({
      'formData.rating': this.data.formData.rating === rating ? 0 : rating
    })
  },

  // 选择图片
  chooseImage() {
    wx.chooseMedia({
      count: 3 - this.data.formData.images.length,
      mediaType: ['image'],
      success: res => {
        const tempFiles = res.tempFiles.map(file => file.tempFilePath)
        this.setData({
          'formData.images': [...this.data.formData.images, ...tempFiles]
        })
      }
    })
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index
    const images = this.data.formData.images.filter((_, i) => i !== index)
    this.setData({
      'formData.images': images
    })
  },

  // 提交表单
  submitForm() {
    if (!this.validateForm()) return
    
    this.setData({ isSubmitting: true })
    
    // 模拟提交到服务器
    setTimeout(() => {
      this.setData({ isSubmitting: false })
      wx.showToast({
        title: '提交成功',
        icon: 'success',
        complete: () => {
          wx.navigateBack()
        }
      })
    }, 1500)
  },

  // 表单验证
  validateForm() {
    const { content, rating } = this.data.formData
    
    if (!content.trim()) {
      wx.showToast({ title: '请填写问题描述', icon: 'none' })
      return false
    }
    
    if (content.trim().length < 10) {
      wx.showToast({ title: '描述至少10个字', icon: 'none' })
      return false
    }
    
    if (rating === 0) {
      wx.showToast({ title: '请选择问题严重程度', icon: 'none' })
      return false
    }
    
    return true
  }
})