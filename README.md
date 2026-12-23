# 轻页 · 新标签页

一个无框架的 Chromium 新标签页扩展。目标是：**打开快、看得清、动得顺、占得少**。

[![版本](https://img.shields.io/badge/version-1.5.4-0f766e?style=flat-square)](https://github.com/Shir0Ai/light-tab/releases)
[![许可证](https://img.shields.io/badge/license-MIT-0f766e?style=flat-square)](LICENSE)
[![Chromium](https://img.shields.io/badge/Chromium-111%2B-0f766e?style=flat-square)](manifest.json)

## 界面预览

| 浅色主题 | 深色主题 |
| :---: | :---: |
| [![轻页浅色主题](screenshots/light.png)](screenshots/light.png) | [![轻页深色主题](screenshots/dark.png)](screenshots/dark.png) |
| **个性壁纸 · ColorOS 风格图标** | **全新设置面板** |
| [![壁纸效果](screenshots/wallpaper.png)](screenshots/wallpaper.png) | [![设置面板](screenshots/settings.png)](screenshots/settings.png) |

> 点击图片可查看大图。

## 特性

- **横排时钟**：小时使用主题色，分钟使用描边；数字按实际墨迹分配间距，可显示秒。
- **两种对齐方式**：时钟与快捷方式可靠左或居中；居中时只按「时 + 分」计算中轴。
- **搜索与快捷方式**：支持必应、百度、Google、知乎、哔哩哔哩和 GitHub；快捷方式可添加、编辑、拖动排序和分页。
- **高清网站图标**：常见站点自动从 Simple Icons 下载纯矢量品牌标并配品牌色底板；其余站点优先从高清图标库拉取并缓存到本机 IndexedDB，打开即用，不再被低分辨率 favicon 拖累。
- **主题与实时晕染**：支持浅色、深色或跟随系统，内置 **Gemini（默认）、DeepSeek、Claude、GPT** 四套主题色；默认背景按所选主题色实时生成柔和晕染，无需存储实体壁纸。
- **个性壁纸**：支持上传本地图片、粘贴图片链接、必应每日一图或**二次元每日轮换**；支持模糊、遮罩强度与遮罩色调调节。本地壁纸压缩后只保存在本机浏览器中。
- **全新设置面板**：分组卡片、分段选择与滑杆组成的新版设置栏；快捷方式图标采用 ColorOS 风格圆角矩形与纯净水生底板，壁纸模式下文字与控件自动适配，保持可读。
- **天气**：移除 IP 自动定位，改为手动输入或一键选取常用城市，支持中文天气图标与本地缓存。
- **每日一句**：内置 85 条诗词格言，可在线获取今日诗词。
- **收藏夹导入**：仅在主动点击导入时申请可选权限，支持勾选。
- **打开方式**：快捷方式与搜索可选择在当前页或新标签页打开。
- **缓存与更新**：设置面板支持一键清理本机图标、天气与每日一句缓存（不影响快捷方式与设置），并可一键向 GitHub Releases 检查新版本。

## 安装

### 从 Release 安装

1. 前往 [Releases](https://github.com/Shir0Ai/light-tab/releases) 下载最新版本中的 `light-tab-<version>.zip`，解压到一个准备长期保留的目录。
2. Edge 打开 `edge://extensions/`，Chrome 打开 `chrome://extensions/`。
3. 开启「开发人员模式」，选择「加载解压缩的扩展程序」，选中刚才的目录。
4. 新开一个标签页。

请保留该目录；删除或移动后，浏览器将无法加载扩展。

### 从源码安装

下载本仓库源码，然后按上面的步骤加载仓库根目录。根目录应直接包含 `manifest.json`。

同一时间只能有一个扩展接管新标签页。如果页面没有变化，请检查是否还有其他新标签页扩展处于启用状态。

## 使用

- **添加 / 编辑**：点击「添加」；点击「整理」后可拖动排序，点击图标编辑，点击 `×` 删除。
- **搜索**：`Enter` 按设置打开，`Ctrl + Enter` 始终在新标签页搜索。
- **翻页**：底部圆点、左右箭头、键盘 `←` / `→` 或触摸板横向滑动。
- **设置**：右上角设置按钮可调整外观、壁纸、时钟位置、秒、打开方式、每日一句与天气。
- **壁纸**：在「设置 → 壁纸」中上传本地图片、粘贴 `http(s)` 图片链接，或点击「必应每日」；拖动滑杆即可实时调整模糊、遮罩强度与色调（自动 / 深色 / 浅色）。上传的本地图片会压缩为 WebP（最长边不超过 2560 像素）并保存在浏览器 IndexedDB 中，不会上传；点击「移除」会同时清除已保存的本地图片。
- **升级解压版**：用新版本文件覆盖原目录，在扩展页点击「重新加载」。快捷方式和设置保存在扩展 ID 下，不会因覆盖文件而丢失。

## 权限与隐私

| 权限 | 用途 |
| --- | --- |
| `storage` | 保存快捷方式、设置和缓存 |
| `favicon` | 高清图标源不可用时回退读取浏览器本机网站图标缓存 |
| `bookmarks`（可选） | 仅在主动导入时读取收藏夹 |
| `https://api.open-meteo.com/*` | 天气数据 |
| `https://geocoding-api.open-meteo.com/*` | 城市名解析坐标 |
| `https://www.bing.com/*` | 获取并加载必应每日一图 |
| `https://t.alcy.cc/*` | 获取二次元每日轮换壁纸 |
| `https://www.loliapi.com/*` | 二次元每日壁纸备用源 |
| `https://cdn.simpleicons.org/*` | 下载常见网站矢量品牌图标 |
| `https://cdn.jsdelivr.net/*` | 矢量品牌图标备用源 |
| `https://icon.horse/*` | 下载其他网站高清图标 |
| `https://www.google.com/*` | 高清网站图标备用源 |

每日一句通过 CORS 请求今日诗词，不新增 host 权限。网站图标下载后保存在浏览器 IndexedDB 中，缓存 30 天，后续打开无需重复请求。选择必应每日一图后，扩展会请求必应接口获取当日图片地址并加载该图片；使用图片链接时，扩展直接加载你填写的地址。本地图片只在本机读取和保存。

没有账号、统计、广告或埋点。快捷方式与设置不会上传到开发者服务器。详见 [隐私说明](PRIVACY.md)。

## 开发

本项目不依赖 npm，也不需要编译。直接编辑 HTML、CSS 和 JavaScript，然后在浏览器扩展页重新加载即可。

仓库结构：

```text
light-tab/
├── .github/workflows/release.yml
├── icons/
├── screenshots/
├── scripts/
│   ├── build_release.py
│   ├── build_release.ps1
│   ├── make-icons.ps1
│   └── verify_project.ps1
├── manifest.json
├── newtab.html
├── newtab.css
├── newtab.js
├── theme-init.js
├── CLAUDE.md
├── CHANGELOG.md
├── PRIVACY.md
├── RELEASE_NOTES.md
└── LICENSE
```

`dist/` 为生成的发布包目录，已被 `.gitignore` 忽略。

发布前可先运行一致性检查（版本号、脚本引用的 DOM、发布包与源码是否一致）：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify_project.ps1
```

图标由 `scripts/make-icons.ps1` 生成到 `icons/`。

## 发布

同步 `manifest.json`、`newtab.html`（关于页版本）、`README.md` 徽章、`CHANGELOG.md` 与 `RELEASE_NOTES.md` 中的版本，然后运行：

```sh
python scripts/build_release.py
```

没有 Python 3 时，可使用文件清单相同的 PowerShell 版本：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/build_release.ps1
```

生成文件位于 `dist/light-tab-<version>.zip`，只包含扩展运行所需文件，不包含截图、CI 或开发脚本。

在 GitHub 发布名为 `v<version>` 的 Release 后，Actions 会自动校验版本、构建 zip 并附加到 Release。

当前版本的 GitHub Release 标题与正文见 [RELEASE_NOTES.md](RELEASE_NOTES.md)，可直接复制到 Release 编辑页。

## 许可

[MIT](LICENSE)
