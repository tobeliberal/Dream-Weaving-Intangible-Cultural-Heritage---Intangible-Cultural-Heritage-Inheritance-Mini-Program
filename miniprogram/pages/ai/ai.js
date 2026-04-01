// chat.js
Page({
  data: {
    userInput: '',        // 用户输入的内容
    messages: [],         // 消息历史
    isLoading: false,     // 是否正在加载
  },

  handleInput(e) {
    this.setData({
      userInput: e.detail.value
    });
  },

  sendMessage() {
    const { userInput } = this.data;
    if (!userInput.trim()) return;  // 空白输入不处理
    this.setData({ isLoading: true });
    this.pushMessage(userInput, 'user','/static/image/用户.png');

    wx.request({
      url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions', 
      method: 'POST',
      data: {
        model: 'glm-4-flash',
        messages: [{ "role": "user", "content": userInput }]
      },
      header: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer cabac0ea3044f017d92d5091b11cdc92.73Edd04xlBaGnr5V'
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data && res.data.choices && res.data.choices.length > 0) {
          this.pushMessage(res.data.choices[0].message.content, 'ai', '/static/image/机器人.png');
        } else {
          this.pushMessage('请求成功但未返回有效数据。',  'ai', '/static/image/机器人.png');
        }
      },
      fail: () => {
        this.pushMessage('请求失败，请检查网络连接。',  'ai', '/static/image/机器人.png');
      },
      complete: () => {
        this.setData({ isLoading: false });
      }
    });

    this.setData({ userInput: '' });  // 清空输入框
  },

  pushMessage(content, who, avatar) {
    const messages = this.data.messages.concat({ content, who, avatar }); // 添加 avatar 属性
    this.setData({
      messages: messages,
      'scroll-into-view': `scroll-into-view-${messages.length - 1}`
    });
  },

  handleExit() {
    wx.navigateBack();  // 返回上一页
  }
});