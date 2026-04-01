Page({
  data: {
    product: null, // 商品数据
    selectedSize: "", // 选中的大小
    selectedColor: "", // 选中的颜色
    quantity: 1, // 购买数量
    isSizeSelected: false, // 是否已选择大小
    isColorSelected: false, // 是否已选择颜色
    isStockEnough: true, // 库存是否充足
    totalPrice: 0, // 总价
    basePrice: 0, // 基础价格
    latestPrice: 0, // 最新价格
    sizeMultipliers: [1.2, 1.1, 1.0, 0.9], // 大小对应的价格倍数
    favoriteIcon: false,
    originalPrice: 0, 
    discountedPrice: 0 // 折扣价
  },

  onLoad(options) {
    const { id } = options;
    if (id) {
      this.getProductById(id);
    } else {
      wx.showToast({ title: "商品信息错误", icon: "none" });
      wx.navigateBack(); // 返回上一页
    }
  },

  getProductById(id) {
    // 模拟商品数据
    const products = [
      {
        id: 1,
        title: "生肖泥塑",
        price: 288,
        cover: "/images/生肖泥塑.jpg",
        description: "精美的生肖泥塑，手工制作，栩栩如生，适合收藏或送礼，每一件作品都蕴含着传统工艺的精髓，展现了非遗文化的独特魅力，是传承与创新的完美结合，值得您拥有。",
        sizes: ["50 x 40cm", "30 x 20cm", "20 x 18cm" ,"12 x 10cm"], // 示例大小
        colors: ["经典颜色", "古风颜色", "纯色", "炫彩"], // 示例颜色
        stock: 100 // 库存
      },
      {
        id: 2,
        title: "龙凤纸鸢",
        price: 168,
        cover: "/images/龙凤纸鸢.jpg", // 确保路径正确
        description: "传统的龙凤纸鸢，采用优质材料制作，工艺精湛，适合户外放飞，传承中国传统文化，每一只纸鸢都承载着美好的寓意，是童年回忆与文化传承的象征。",
        sizes: ["50 x 40cm", "30 x 20cm", "20 x 18cm" ,"12 x 10cm"], // 示例大小
        colors: ["经典颜色", "古风颜色", "白色", "炫彩色"], // 示例颜色
        stock: 50 // 示例库存
      }
    ];

    const product = products.find(item => item.id == id);
    if (product) {
      this.setData({
        product,
        basePrice: product.price,
        totalPrice: product.price,
        latestPrice: product.price,
        originalPrice: (product.price * 1.5).toFixed(2) // 计算原价
      });
    } else {
      wx.showToast({ title: "商品未找到", icon: "none" });
      wx.navigateBack(); // 返回上一页
    }
  },

  // 大小选择
  onSizeChange(e) {
    const selectedSize = this.data.product.sizes[e.detail.value];
    const sizeMultiplier = this.data.sizeMultipliers[e.detail.value];
    const adjustedPrice = this.data.basePrice * sizeMultiplier;
    this.setData({
      selectedSize,
      isSizeSelected: true, // 标记已选择大小
      latestPrice: adjustedPrice.toFixed(2),
      totalPrice: (adjustedPrice * this.data.quantity).toFixed(2),
      originalPrice: (this.data.basePrice * 1.5 * sizeMultiplier).toFixed(2) // 计算原价
    });
  },

  // 颜色选择
  onColorChange(e) {
    const selectedColor = this.data.product.colors[e.detail.value];
    this.setData({
      selectedColor,
      isColorSelected: true // 标记已选择颜色
    });
  },

  // 增加数量
  increaseQuantity() {
    const { quantity, product, basePrice, selectedSize } = this.data;
    if (quantity < product.stock) {
      const sizeIndex = product.sizes.indexOf(selectedSize);
      const sizeMultiplier = this.data.sizeMultipliers[sizeIndex];
      this.setData({ quantity: quantity + 1 }, () => {
        this.updateTotalPrice(sizeMultiplier);
      });
    } else {
      wx.showToast({ title: "库存不足", icon: "none" });
    }
  },

  // 减少数量
  decreaseQuantity() {
    const { quantity, product, basePrice, selectedSize } = this.data;
    if (quantity > 1) {
      const sizeIndex = product.sizes.indexOf(selectedSize);
      const sizeMultiplier = this.data.sizeMultipliers[sizeIndex];
      this.setData({ quantity: quantity - 1 }, () => {
        this.updateTotalPrice(sizeMultiplier);
      });
    }
  },

  // 更新总价
  updateTotalPrice(sizeMultiplier) {
    const { quantity, basePrice } = this.data;
    this.setData({
      totalPrice: (quantity * basePrice * sizeMultiplier).toFixed(2),
      originalPrice: (basePrice * 1.5 * sizeMultiplier).toFixed(2) // 更新原价
    });
  },

  // 检查库存
  checkStock() {
    const { quantity, product } = this.data;
    if (quantity > product.stock) {
      this.setData({ isStockEnough: false });
      wx.showToast({ title: "库存不足", icon: "none" });
      return false;
    }
    this.setData({ isStockEnough: true });
    return true;
  },

  // 加入购物车
  addToCart() {
    if (!this.data.isSizeSelected || !this.data.isColorSelected) {
      wx.showToast({ title: "请选择规格", icon: "none" });
      return;
    }
    if (!this.checkStock()) {
      return;
    }
    wx.showToast({
      title: `已加入购物车：${this.data.quantity}件${this.data.selectedSize} ${this.data.selectedColor}`,
      icon: "success"
    });
    //加入购物车的 API ( 暂时先不写）
  },

  // 立即购买
  buyNow() {
    if (!this.data.isSizeSelected || !this.data.isColorSelected) {
      wx.showToast({ title: "请选择规格", icon: "none" });
      return;
    }
    if (!this.checkStock()) {
      wx.showToast({ title: "库存不足", icon: "none" });
      return;
    }
  
    // 获取用户选择的商品信息
    const { product, selectedSize, selectedColor, quantity, totalPrice } = this.data;
  
    // 跳转到收款码页面，并传递订单信息
    wx.navigateTo({
      url: `/pages/products/detail/pay?productId=${product.id}&size=${selectedSize}&color=${selectedColor}&quantity=${quantity}&totalPrice=${totalPrice}`
    });
  },

  // 联系客服
  contactCustomerService() {
    wx.showToast({ title: "联系客服", icon: "none" });
    //联系客户服务的逻辑，暂时不写
  },

  // 切换收藏状态
  toggleFavorite() {
    this.setData({ favoriteIcon: !this.data.favoriteIcon });
  }
});