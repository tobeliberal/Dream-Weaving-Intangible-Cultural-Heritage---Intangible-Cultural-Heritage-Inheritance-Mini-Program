Page({
  data: {
    leftColumnProducts: [], // 左边一列的商品数据
    rightColumnProducts: [] // 右边一列的商品数据
  },

  onLoad() {
    const products = [
      { id: 1, title: "皮影戏", price: 38, cover: "/static/image/皮影1.jpg", sold: 50 },
      { id: 2, title: "龙形刺绣", price: 20, cover: "/static/image/刺绣3.jpg", sold: 60 },
      { id: 3, title: "泥塑", price: 20, cover: "/static/image/泥塑.jpg", sold: 30 },
      { id: 4, title: "精美刺绣", price: 40, cover: "/static/image/刺绣.jpg", sold: 40 },
      { id: 5, title: "木雕", price: 110, cover: "/images/木雕.jpg", sold: 25 },
      { id: 6, title: "圆形刺绣", price: 80, cover: "/images/刺绣.jpg", sold: 70 },
      { id: 7, title: "布秀画", price: 140, cover: "/static/image/布秀画.jpg", sold: 55 },
      { id: 8, title: "中国龙剪纸", price: 80, cover: "/static/image/剪纸神龙翱翔.png", sold: 80 },
      { id: 9, title: "漆器", price: 80, cover: "/images/漆器.jpg", sold: 45 },
      { id: 10, title: "圆形刺绣", price: 80, cover: "/images/刺绣.jpg", sold: 65 },
      // 可以根据需要继续添加更多商品
    ];

    const leftColumnProducts = [];
    const rightColumnProducts = [];

    // 计算每列应该分配的商品数量
    const totalProducts = products.length;
    const half = Math.ceil(totalProducts / 2);

    // 将商品均匀分配到左右两列
    for (let i = 0; i < totalProducts; i++) {
      if (i < half) {
        leftColumnProducts.push(products[i]); // 前半部分分配到左边
      } else {
        rightColumnProducts.push(products[i]); // 后半部分分配到右边
      }
    }

    this.setData({
      leftColumnProducts,
      rightColumnProducts
    });
  }
});