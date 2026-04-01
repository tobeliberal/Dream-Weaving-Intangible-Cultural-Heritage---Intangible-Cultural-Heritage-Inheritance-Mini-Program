// index.js
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0';

Page({
  data: {
    motto: '欢迎使用',
    userInfo: {
      avatarUrl: defaultAvatarUrl,
      nickName: '',
    },
    hasUserInfo: false,
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    canIUseNicknameComp: wx.canIUse('input.type.nickname'),
  },

  bindViewTap() {
    wx.navigateTo({
      url: '../logs/logs'
    });
  },

ai: function(event) {
    // 跳转到tabBar页面，使用wx.switchTab
    wx.switchTab({
      url: '/pages/ai/ai',
      success: () => {
        console.log('跳转到ai界面成功');
      },
      fail: (error) => {
        console.error('跳转到ai界面失败', error);
      }
    });
  },

  onChooseAvatar(e) {
    const { avatarUrl } = e.detail;
    const { nickName } = this.data.userInfo;
    this.setData({
      "userInfo.avatarUrl": avatarUrl,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    });
  },

  onInputChange(e) {
    const nickName = e.detail.value;
    const { avatarUrl } = this.data.userInfo;
    this.setData({
      "userInfo.nickName": nickName,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    });
  },

  getUserProfile(e) {
    wx.getUserProfile({
      desc: '展示用户信息',
      success: (res) => {
        console.log(res);
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        });
      }
    });
  },
aboutus() {
    wx.navigateTo({
      url: '/pages/aboutus/index',
    });
  },
content() {
    wx.navigateTo({
      url: '/pages/content/index',
    });
  },
feedback() {
    wx.navigateTo({
      url: '/pages/feedback/index',
    });
  },
  onLoad() {
    // 图片加载测试
    wx.getImageInfo({
      src: '/images/backgroundpicture.jpg',
      success: (res) => {
        console.log('✅ 图片加载成功', res)
      },
      fail: (err) => {
        console.error('❌ 图片加载失败', err)
      }
    })
  }
});