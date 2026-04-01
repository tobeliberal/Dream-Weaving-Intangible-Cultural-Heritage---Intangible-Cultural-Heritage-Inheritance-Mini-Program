// pages/courses/courses.js
Page({
  data: {
    courseList: [
      {
        id: 1,
        title: '非遗刺绣基础技法',
        cover: '/images/非遗刺绣基础技法.jpg',
        teacher: '张绣娘',
        students: 1280,
        tags: ['手工艺', '入门课程', '免费']
      },
      {
        id: 2,
        title: '传统木雕进阶教学',
        cover: '/images/传统木雕进阶教学.jpg',
        teacher: '陈木匠',
        students: 892,
        tags: ['雕刻艺术', '进阶课程','一对一指导']
      },
      {
        id: 3,
        cover: '/images/剪纸艺术.jpg',
        title: '北方剪纸技法',
        teacher: '剪纸李师',
        students: 678,
        tags: ['剪纸艺术', '对称美学', '节日纹样', '入门课程']
      },
      {
        id: 4,
        cover: '/images/青瓷制作.jpg', 
        title: '龙泉青瓷制作',
        teacher: '张全',
        students: 432,
        tags: ['青瓷秘法', '釉料配方', '窑变控制', '进阶课程']
      },
      {
        id: 5,
        cover: '/images/面塑技艺.jpg',
        title: '传统面塑十二生肖',
        teacher: '面人王',
        students: 895,
        tags: ['食用材料', '造型技巧', '亲子教学', '节日特供']
      }
    ]
  }
})