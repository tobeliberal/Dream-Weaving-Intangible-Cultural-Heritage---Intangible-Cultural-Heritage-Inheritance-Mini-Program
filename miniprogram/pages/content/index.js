// pages/yijian/index.js
Page({
  data: {
    emergencyPhones: [
      { label: '电话', number: '13007087209' },
      // 可以根据需要添加更多紧急电话
    ]
  },
  makeCall: function(event) {
    const phoneNumber = event.currentTarget.dataset.number;
    wx.makePhoneCall({
      phoneNumber: phoneNumber, // 需要拨打的电话号码
      success: function() {
        console.log('拨打电话成功');
      },
      fail: function(err) {
        console.error('拨打电话失败', err);
      }
    });
  },
})