Page({
  data: {
    searchKeyword: '',
    categories: [
      { icon: '/images/泥塑.jpg', name: '泥塑', pagePath: '/pages/childPage1/childPage1' },
      { icon: '/images/木雕.jpg', name: '木雕', pagePath: '/pages/childPage2/childPage2' },
      { icon: '/images/纸鸢.jpg', name: '纸鸢', pagePath: '/pages/childPage3/childPage3' },
      { icon: '/images/漆器.jpg', name: '漆器', pagePath: '/pages/childPage4/childPage4' },
      { icon: '/images/刺绣.jpg', name: '刺绣', pagePath: '/pages/childPage5/childPage5' }
    ],

    hotProducts: [
      { id: 1, cover: '/images/生肖泥塑.jpg', title: '生肖泥塑', author: '张师傅', price: 288, likes: 156 },
      { id: 2, cover: '/images/龙凤纸鸢.jpg', title: '龙凤纸鸢', author: '李阿姨', price: 168, likes: 89 },
      // 更多商品数据...
    ],

    courses: [
      { id: 1, cover: '/images/漆器基础工艺.jpg', title: '漆器基础工艺', teacher: '王传承人', students: 235 },
      { id: 2, cover: '/images/木雕技法入门.jpg', title: '木雕技法入门', teacher: '陈大师', students: 189 },
      // 更多课程数据...
    ]
  },
  // 输入监听
  onInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },

  // 执行搜索
  onSearch() {
    const keyword = this.data.searchKeyword.trim();
    if (!keyword) {
      wx.showToast({
        title: '请输入搜索内容',
        icon: 'none'
      });
      return;
    }

    // 编码关键词并跳转
    const encodedKeyword = encodeURIComponent(keyword);
    const baiduUrl = `https://www.baidu.com/s?wd=${encodedKeyword}`;
    
    wx.navigateTo({
      url: `/pages/webview/webview?url=${encodeURIComponent(baiduUrl)}`
    });
  }
});