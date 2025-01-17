Page({
  /**
   * 页面的初始数据
   */
  data: {
    // 讨论模块的喜欢状态
    likes: {
      paperCutting: false,
      claySculpture: false,
      opera: false,
      otherHeritage: false
    },
    // 新讨论内容
    newDiscussionContent: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 可以在这里加载讨论数据，例如从服务器获取
    // this.fetchDiscussions();
  },

  /**
   * 导航到讨论模块
   */
  navigateToDiscussion(e) {
    const type = e.currentTarget.dataset.type;
    wx.navigateTo({
      url: `/pages/discussion/discussion?type=${type}`
    });
  },

  /**
   * 切换喜欢状态
   */
  toggleLike(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({
      [`likes.${type}`]: !this.data.likes[type]
    });
  },

  /**
   * 设置新讨论内容
   */
  setNewDiscussionContent(e) {
    this.setData({ newDiscussionContent: e.detail.value });
  },

  /**
   * 发布新讨论
   */
  postNewDiscussion() {
    const { newDiscussionContent } = this.data;
    if (newDiscussionContent.trim() === '') {
      wx.showToast({
        title: '讨论内容不能为空',
        icon: 'none'
      });
      return;
    }
    // 这里可以添加发布讨论的逻辑，例如发送到服务器
    wx.showToast({
      title: '讨论发布成功',
      icon: 'success'
    });
    this.setData({ newDiscussionContent: '' });
  }
});