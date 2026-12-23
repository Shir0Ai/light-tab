<!--
GitHub Release
Title: v1.5.4 · ColorOS 风格高清图标、AI 主题色与隐私增强
Tag: v1.5.4
Target: main
Asset: light-tab-1.5.4.zip（发布后由 Release Actions 自动构建并附加）
-->

**轻页 1.5.4 发布。**

这一次，快捷方式换上了更干净利落的 ColorOS 风格高清图标，新增 4 套 AI 主题色实时晕染背景、二次元每日轮换壁纸，并移除了 IP 定位天气以进一步保护隐私。

![轻页 1.5.4 · 浅色主题与高清品牌图标](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.4/screenshots/light.png)

## ✨ 本次更新

### 01 · ColorOS 风格圆角矩形 + 第三方高清图标库

- 去掉原先浑浊的多层液态玻璃叠层，改用方正利落的圆角矩形与纯净水生底板
- 常见站点自动从 Simple Icons 下载纯矢量品牌标并配品牌色微渐变底板；其余站点优先通过高清图标库拉取 128px+ 图标
- 所有下载的高清图标缓存在本机 IndexedDB 中（30 天有效），后续打开零延迟、不重复请求

### 02 · 4 套 AI 主题色与实时颜色晕染

- 内置 **Gemini（默认）**、**DeepSeek**、**Claude**、**GPT** 四套主题色，均适配浅色与深色模式
- 未设置壁纸时，页面背景根据所选主题色实时生成柔和的多点晕染，无需存储实体壁纸

### 03 · 隐私增强与实用工具

- **天气去 IP 定位**：移除 `ipwho.is` IP 自动定位与对应权限，改为常用城市快捷芯片一键选择或手动输入城市
- **二次元每日轮换壁纸**：在壁纸设置中新增「二次元每日」，跨天自动换图，再次点击可随时手动换一张
- **清理缓存与检查更新**：在设置 →「关于与维护」中支持一键清理本机图标/天气/每日一句缓存（不影响快捷方式与设置），并可一键检查 GitHub Releases 新版本

## 🖼️ 界面预览

| 浅色主题（Gemini） | 深色主题（DeepSeek） |
| :---: | :---: |
| ![浅色主题](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.4/screenshots/light.png) | ![深色主题](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.4/screenshots/dark.png) |
| 设置面板与主题色 | 个性壁纸效果 |
| ![设置面板](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.4/screenshots/settings.png) | ![壁纸效果](https://raw.githubusercontent.com/Shir0Ai/light-tab/v1.5.4/screenshots/wallpaper.png) |

## 📦 安装与升级

**首次安装**

1. 前往 [Releases](https://github.com/Shir0Ai/light-tab/releases) 下载 `light-tab-1.5.4.zip` 并解压到一个长期保留的目录
2. Edge 打开 `edge://extensions/`，Chrome 打开 `chrome://extensions/`
3. 开启「开发人员模式」，点击「加载解压缩的扩展程序」，选择刚才的目录
4. 新开一个标签页即可

**从旧版本升级**

用 1.5.4 的文件覆盖原目录，在扩展页点击「重新加载」。快捷方式与设置保存在扩展 ID 下，不会因覆盖文件而丢失。

> 同一时间只能有一个扩展接管新标签页。如果页面没有变化，请检查是否还有其他新标签页扩展处于启用状态。

## 🛡️ 权限与隐私

- **移除** `https://ipwho.is/*` 权限，不再通过 IP 自动定位
- 新增第三方高清图标库与二次元每日壁纸源权限（`cdn.simpleicons.org`、`cdn.jsdelivr.net`、`icon.horse`、`www.google.com`、`t.alcy.cc`、`www.loliapi.com`）；图标下载后缓存在本机 IndexedDB
- 检查更新仅在主动点击时请求 GitHub Releases API
- 没有账号、统计、广告或埋点，快捷方式与设置不会上传到开发者服务器

详见 [隐私说明](https://github.com/Shir0Ai/light-tab/blob/v1.5.4/PRIVACY.md)。

**完整更新记录**：[CHANGELOG.md](https://github.com/Shir0Ai/light-tab/blob/v1.5.4/CHANGELOG.md)  
**使用说明**：[README.md](https://github.com/Shir0Ai/light-tab/blob/v1.5.4/README.md)

如果喜欢轻页，欢迎点个 Star ⭐
