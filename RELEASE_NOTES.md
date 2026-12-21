<!--
GitHub Release
Title: v1.5.3 · 液态玻璃与个性壁纸
Tag: v1.5.3
Target: main
Asset: light-tab-1.5.3.zip（发布后由 Release Actions 自动构建并附加）
-->

**轻页 1.5.3 来啦。**

这一次，新标签页换上了全新的设置面板，快捷方式图标升级为液态玻璃，主页背景也可以换成你喜欢的图片。

![轻页 1.5.3 · 壁纸与液态玻璃快捷方式](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.3/screenshots/wallpaper.png)

## ✨ 本次更新

### 01 · 全新设置面板

以小米澎湃 OS 的视觉语言为参考，重新制作整个设置栏：

- 圆角卡片分组，设置项一目了然
- 胶囊式分段选择，统一滑杆与开关
- 更柔和的色彩层次与更紧凑的间距，浅色和深色主题都更安静

### 02 · 液态玻璃快捷方式

- 快捷方式图标底座换上液态玻璃材质：半透明折射、边缘高光与柔和阴影
- 图标底色随网站 favicon 自动取色
- 纯 CSS 实现，不加载额外图片，不新增依赖

### 03 · 个性壁纸

- **本地图片**：选择一张喜欢的图片作为主页背景，自动压缩为 WebP（最长边不超过 2560 像素），只保存在本机浏览器 IndexedDB，不会上传
- **图片链接**：粘贴任意 `http(s)` 图片地址即可使用
- **必应每日一图**：一键获取当天的必应壁纸
- **模糊与遮罩**：实时调节模糊强度、遮罩强度和遮罩色调（自动 / 深色 / 浅色），让文字始终清晰可读
- 壁纸模式下，文字与控件会自动加上自适应玻璃底色与柔和阴影

## 🖼️ 界面预览

| 浅色主题 | 深色主题 |
| :---: | :---: |
| ![浅色主题](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.3/screenshots/light.png) | ![深色主题](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.3/screenshots/dark.png) |
| 全新设置面板 | 壁纸与液态玻璃 |
| ![设置面板](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.3/screenshots/settings.png) | ![壁纸效果](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.3/screenshots/wallpaper.png) |

## 📦 安装与升级

**首次安装**

1. 前往 [Releases](https://github.com/Shir0Ai/light-tab/releases) 下载 `light-tab-1.5.3.zip` 并解压到一个长期保留的目录
2. Edge 打开 `edge://extensions/`，Chrome 打开 `chrome://extensions/`
3. 开启「开发人员模式」，点击「加载解压缩的扩展程序」，选择刚才的目录
4. 新开一个标签页即可

**从旧版本升级**

用 1.5.3 的文件覆盖原目录，在扩展页点击「重新加载」。快捷方式与设置保存在扩展 ID 下，不会因覆盖文件而丢失。

> 同一时间只能有一个扩展接管新标签页。如果页面没有变化，请检查是否还有其他新标签页扩展处于启用状态。

## 🛡️ 权限与隐私

- 新增 `https://www.bing.com/*` 权限，仅用于获取并加载必应每日一图
- 没有账号、统计、广告或埋点
- 快捷方式与设置不会上传到开发者服务器
- 本地壁纸只在本机读取和保存

详见 [隐私说明](https://github.com/Shir0Ai/light-tab/blob/v1.5.3/PRIVACY.md)。

## ✅ 已验证

- 浅色 / 深色主题、本地壁纸、图片链接、必应每日一图及重载后的本地持久化
- 390 × 844 移动端布局
- 时钟对齐、秒、打开方式、每日一句、天气、搜索引擎等原有功能回归

**完整更新记录**：[CHANGELOG.md](https://github.com/Shir0Ai/light-tab/blob/v1.5.3/CHANGELOG.md)  
**使用说明**：[README.md](https://github.com/Shir0Ai/light-tab/blob/v1.5.3/README.md)

如果喜欢轻页，欢迎点个 Star ⭐
