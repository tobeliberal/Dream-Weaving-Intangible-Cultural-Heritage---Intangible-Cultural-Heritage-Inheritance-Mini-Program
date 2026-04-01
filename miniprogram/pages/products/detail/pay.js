Page({
  data: {
    productId: '',
    size: '',
    color: '',
    quantity: 0,
    totalPrice: 0,
    product: {}, // 商品信息
    payCodeUrl: '', // 收款码图片的 URL
    paymentMethod: 'wechat', // 默认支付方式为微信支付
    recipientName: '', // 收件人姓名
    recipientPhone: '', // 联系电话
    recipientAddress: '', // 收货地址
    isDetailsConfirmed: false // 是否确认了收件人信息
  },

  onLoad(options) {
    this.setData({
      productId: options.productId,
      size: options.size,
      color: options.color,
      quantity: Number(options.quantity),
      totalPrice: Number(options.totalPrice)
    });

    // 根据 productId 获取商品信息
    const product = this.getProductById(options.productId);
    this.setData({
      product,
      payCodeUrl: '/static/image/pay.jpg' // 默认显示微信支付的收款码
    });
  },

  getProductById(id) {
    const products = [
      {
        id: 1,
        title: "生肖泥塑",
        price: 288,
        cover: "/images/生肖泥塑.jpg",
        description: "精美的生肖泥塑，手工制作，栩栩如生，适合收藏或送礼，每一件作品都蕴含着传统工艺的精髓，展现了非遗文化的独特魅力，是传承与创新的完美结合，值得您拥有。",
        sizes: ["50 x 40cm", "30 x 20cm", "20 x 18cm", "12 x 10cm"], // 示例大小
        colors: ["经典颜色", "古风颜色", "纯色", "炫彩"], // 示例颜色
        stock: 100 // 库存
      },
      {
        id: 2,
        title: "龙凤纸鸢",
        price: 168,
        cover: "/images/龙凤纸鸢.jpg", // 确保路径正确
        description: "传统的龙凤纸鸢，采用优质材料制作，工艺精湛，适合户外放飞，传承中国传统文化，每一只纸鸢都承载着美好的寓意，是童年回忆与文化传承的象征。",
        sizes: ["50 x 40cm", "30 x 20cm", "20 x 18cm", "12 x 10cm"], // 示例大小
        colors: ["经典颜色", "古风颜色", "白色", "炫彩色"], // 示例颜色
        stock: 50 // 示例库存
      }
    ];

    return products.find(item => item.id == id) || {};
  },

  onRecipientNameInput(e) {
    this.setData({ recipientName: e.detail.value });
  },

  onRecipientPhoneInput(e) {
    this.setData({ recipientPhone: e.detail.value });
  },

  onRecipientAddressInput(e) {
    this.setData({ recipientAddress: e.detail.value });
  },

  confirmDetails() {
    const { recipientName, recipientPhone, recipientAddress } = this.data;
    if (!recipientName.trim() || !recipientPhone.trim() || !recipientAddress.trim()) {
      wx.showToast({ title: "请填写完整的收件人信息", icon: "none" });
      return;
    }
    this.setData({ isDetailsConfirmed: true });
    wx.showToast({ title: "信息确认成功，可以进行支付", icon: "success" });
  },

  onPaymentMethodChange(e) {
    const selectedMethod = e.detail.value;
    this.setData({
      paymentMethod: selectedMethod,
      payCodeUrl: selectedMethod === 'wechat' ? '/static/image/pay.jpg' : '/static/image/zfbpay.jpg'
    });
  }
});