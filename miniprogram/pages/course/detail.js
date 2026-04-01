// pages/course/detail.js
Page({
  data: {
    courseId: null,
    course: {}
  },

  onLoad(options) {
    const courseId = options.id
    this.setData({ courseId })
    this.loadCourseDetail(courseId)
  },

  loadCourseDetail(id) {
    // 模拟真实数据加载
    const mockData = {
      1: {
        title: '漆器基础工艺',
        cover: '/images/漆器基础工艺.jpg',
        teacher: '王传承人',
        students: 235,
        rating: 4.8,
        description: '系统讲解传统漆器制作工艺，涵盖材料选择、底胎制作、漆层处理等核心技艺，带您领略千年漆艺的魅力。',
        chapters: [
          { title: '漆器文化历史', duration: 12 },
          { title: '工具材料准备', duration: 18 },
          { title: '底胎制作实践', duration: 32 },
          { title: '上漆技法示范', duration: 28 }
        ]
      },
      2: {
        title: '木雕技法入门',
        cover: '/images/木雕技法入门.jpg',
        teacher: '陈大师',
        students: 189,
        rating: 4.7,
        description: '从基础刀法到造型设计，掌握传统木雕核心技艺，完成属于自己的木雕作品。',
        chapters: [
          { title: '木材特性解析', duration: 15 },
          { title: '雕刻工具使用', duration: 22 },
          { title: '浮雕技法实践', duration: 35 },
          { title: '作品打磨抛光', duration: 25 }
        ]
      }
    }

    this.setData({
      course: mockData[id] || {}
    })
  },

  startLearning() {
    wx.showToast({
      title: '开始学习',
      icon: 'success'
    })
    // 实际开发中跳转到第一章节视频页
  }
})