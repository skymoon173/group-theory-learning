# 群论学习（Group Theory Learning）

一个系统学习群论的安卓应用，从**历史发现问题、创造工具、解决问题**的角度展开，包含完整的数学推导和实际应用。

## 特性

- 离线可用：所有资源（KaTeX、Material Icons）均内嵌，无需网络
- 完整数学公式渲染（KaTeX）
- 12 个章节、4 大板块的系统性内容
- 深色主题 UI，适配移动端
- 支持侧边导航、搜索、章节跳转
- 可作为 PWA 安装，也可打包为 APK

## 内容结构

### 历史起源
1. 多项式方程的求解——从二次到五次
2. 拉格朗日的洞察——置换与预解式
3. 伽罗瓦的革命——群论的诞生

### 基础理论
4. 群的定义——四大公理
5. 子群与陪集——拉格朗日定理
6. 正规子群与商群——群的"除法"
7. 同态与同构——群之间的关系

### 进阶理论
8. 循环群与置换群——凯莱定理
9. 群的直积——中国剩余定理
10. 群作用——轨道-稳定子定理、Burnside引理
11. 西罗定理——有限群的强大工具
12. 可解群与伽罗瓦理论——回到方程求解

### 应用与拓展
- RSA 密码学、Diffie-Hellman 密钥交换
- 晶体学：水分子、甲烷的对称性
- 物理学：诺特定理、标准模型规范群
- 魔方群、15拼图
- 纠错码、音乐理论

## 文件结构

```
群论学习app/
├── index.html          # 应用入口
├── styles.css          # 样式（深色主题 + 响应式）
├── app.js              # 应用逻辑（导航、搜索、KaTeX 渲染）
├── content.js          # 完整学习内容（历史、定理、证明、应用）
├── manifest.json       # PWA 配置
├── sw.js               # Service Worker（离线支持）
├── icon.svg            # 应用图标
└── lib/
    ├── katex.min.css    # KaTeX 样式
    ├── katex.min.js     # KaTeX 核心
    ├── auto-render.min.js  # KaTeX 自动渲染
    └── fonts/           # KaTeX 字体
    ├── material-icons.css  # Material Icons 样式
    └── material-icons.ttf  # Material Icons 字体
```

## 在手机上安装

### 方式一：直接安装 APK

从 [Releases](../../releases) 页面下载最新的 `群论学习.apk`，传到手机后点击安装（需要允许"未知来源"安装）。

### 方式二：作为 PWA 安装

将整个项目部署到任意 HTTPS 静态服务器，用手机浏览器打开后选择"添加到主屏幕"。

## 本地开发与调试

```bash
# 启动本地服务器
cd 群论学习app
npx http-server -p 8080 -c-1

# 浏览器访问 http://127.0.0.1:8080
```

## 打包 APK

需要 Android Studio（含 JDK 21）和 Android SDK Platform 36：

```bash
# 安装 Cordova
npm install -g cordova

# 创建项目
cordova create GroupLearning com.grouplearning.app 群论学习
# 将 www/ 替换为本项目文件

# 添加 Android 平台
cd GroupLearning
cordova platform add android

# 构建 APK
cordova build android
```

## 技术栈

- HTML5 / CSS3 / 原生 JavaScript
- KaTeX 0.16.9（数学公式渲染）
- Material Icons（图标）
- PWA + Service Worker（离线支持）
- Apache Cordova（APK 打包）

## 许可证

MIT License - 任何人都可以自由使用、修改和分发。
