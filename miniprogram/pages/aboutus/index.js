// pages/aboutus/index.js
Page({
  data: {
    // 团队优势数据
    advantages: [
      {
        icon: '/icons/icon-innovation.png',
        title: '年轻思维 · 创意无限',
        desc: '00后团队带来最新潮的解决方案'
      },
      {
        icon: '/icons/icon-tech.png',
        title: '技术前沿 · 快速迭代',
        desc: '每周更新3次代码库，保持技术领先'
      }
    ],
    
    // 联系方式
    contactInfo: {
      email: 'team@campus.cn',
      wechat: 'CampusTechTeam',
      location: 'XX大学创新实验室203'
    }
  },

  // 复制联系方式
  copyContact(e) {
    const type = e.currentTarget.dataset.type
    const content = this.data.contactInfo[type]
    
    wx.setClipboardData({
      data: content,
      success: () => {
        wx.showToast({
          title: '已复制到剪贴板',
          icon: 'success'
        })
      }
    })
  },
})