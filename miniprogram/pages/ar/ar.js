// pages/ar/ar.js
// pages/nfti-ar/nfti-ar.js
let THREE = require('../../libs/three.js/miniprogram/three.min.js');
let OrbitControls = require('../../libs/three.js/miniprogram/OrbitControls.js');

Page({
  data: {
    mode: '3d', // 当前模式
    parts: [/* 部件数据 */],
    selectedPart: null,
    isDrawing: false,
    lastPoint: null
  },

  onReady() {
    this.initWebGL();
    this.initDrawing();
  },

  // 初始化3D场景
  initWebGL() {
    const canvas = wx.createSelectorQuery().select('#webgl-canvas');
    const systemInfo = wx.getSystemInfoSync();
    
    this.glContext = canvas.getContext('webgl');
    
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      75, 
      systemInfo.windowWidth / systemInfo.windowHeight,
      0.1,
      1000
    );
    
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      context: this.glContext
    });
    
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.animate();
  },

  // 动画循环
  animate() {
    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.animate.bind(this));
  },

  // 部件选择
  selectPart(e) {
    const partId = e.currentTarget.dataset.id;
    const part = this.data.parts.find(p => p.id === partId);
    this.loadPartModel(part.modelUrl);
  },

  // 加载3D部件
  async loadPartModel(url) {
    const loader = new THREE.GLTFLoader();
    const gltf = await loader.loadAsync(url);
    this.currentObject = gltf.scene;
    this.scene.add(this.currentObject);
  },

  // 手势交互处理
  handleTouch(e) {
    if (!this.currentObject) return;
    
    const touches = e.touches;
    if (touches.length === 1) {
      // 拖拽逻辑
      const deltaX = touches[0].clientX - this.lastX;
      const deltaY = touches[0].clientY - this.lastY;
      this.currentObject.rotation.x += deltaY * 0.01;
      this.currentObject.rotation.y += deltaX * 0.01;
    }
    
    this.lastX = touches[0].clientX;
    this.lastY = touches[0].clientY;
  },

  // 初始化绘画
  initDrawing() {
    this.ctx = wx.createCanvasContext('drawCanvas');
    this.setData({ canvasWidth: 300, canvasHeight: 300 });
  },

  // 开始绘画
  startDrawing(e) {
    this.setData({ isDrawing: true, lastPoint: e.touches[0] });
  },

  // 绘画过程
  draw(e) {
    if (!this.data.isDrawing) return;
    
    const currentPoint = e.touches[0];
    this.ctx.beginPath();
    this.ctx.moveTo(this.data.lastPoint.x, this.data.lastPoint.y);
    this.ctx.lineTo(currentPoint.x, currentPoint.y);
    this.ctx.stroke();
    this.ctx.draw();
    
    this.setData({ lastPoint: currentPoint });
  },

  // 结束绘画
  endDrawing() {
    this.setData({ isDrawing: false });
  },

  // 清空画布
  clearCanvas() {
    this.ctx.clearRect(0, 0, 300, 300);
    this.ctx.draw();
  },

  // 模式切换
  switchMode(e) {
    this.setData({ mode: e.currentTarget.dataset.mode });
  }
})