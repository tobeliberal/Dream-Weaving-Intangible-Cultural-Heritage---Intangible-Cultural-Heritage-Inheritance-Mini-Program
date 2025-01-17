Page({
  data: {
    markers: []
  },

  onLoad: function () {
    this.getData = this.getData.bind(this);
    this.getData();
    this.interval = setInterval(this.getData, 10000);
  },

  onUnload: function () {
    clearInterval(this.interval);
  },

  getData: function () {
    wx.cloud.callFunction({
      name: 'getEarthquakeData',
      success: res => {
        if (res.result.data) {
          this.updateMap(res.result.data);
        }
      },
      fail: console.error
    });
  },

  updateMap: function (data) {
    const markers = data.map((item, index) => ({
      iconPath: this.getIconPathByMagnitude(item.magnitude),
      // 使用 index 作为 id 或者确保 item.id 是数字
      id: index,
      latitude: item.latitude,
      longitude: item.longitude,
      width: 30,
      height: 30,
      callout: {
        content: `${item.location}\n震级:${item.magnitude}\n深度: ${item.depth}\n时间:${item.time}`,
        color: '#ffffff',
        fontSize: 12,
        borderRadius: 5,
        bgColor: '#000000',
        padding: 5,
        display: 'BYCLICK'
      }
    }));
    this.setData({ markers });
  },
  

  // 根据震级返回不同的图标路径
  getIconPathByMagnitude: function (magnitude) {
    if (magnitude < 5) {
      return '/static/icons/status2.png'; // 小于5级的图标
    } else if (magnitude >= 5 && magnitude < 7) {
      return '/static/icons/status1.png'; // 5级到7级之间的图标
    } else {
      return '/static/icons/status.png'; // 7级及以上的图标
    }
  }
});
